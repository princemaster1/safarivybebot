import { makeWASocket, useMultiFileAuthState, DisconnectReason, Browsers } from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import dotenv from 'dotenv';
import { generateResponse } from './gemini';
import { getSessionId, restoreSession, SESSION_DIR } from './utils';

dotenv.config();

// Global prefix
const PREFIX = ',';

async function connectToWhatsApp() {
    
    // 1. Restore session from ENV if available (Deployment mode)
    if (process.env.SESSION_ID) {
        console.log("Detected SESSION_ID in Environment. Restoring...");
        restoreSession(process.env.SESSION_ID);
    }

    // 2. Setup Auth
    const { state, saveCreds } = await useMultiFileAuthState(SESSION_DIR);

    // 3. Create Socket
    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: true, // Will print QR for Termux/Local
        logger: pino({ level: 'silent' }) as any,
        browser: Browsers.macOS('Desktop'),
        syncFullHistory: false,
    });

    // 4. Handle Connection Events
    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log("Scan the QR Code above.");
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('Connection closed due to ', lastDisconnect?.error, ', reconnecting ', shouldReconnect);
            if (shouldReconnect) {
                connectToWhatsApp();
            } else {
                console.log("Session logged out. Delete 'auth_info_baileys' and restart to scan again.");
            }
        } else if (connection === 'open') {
            console.log('Opened connection to WhatsApp!');

            // If this is a fresh login (no SESSION_ID env), generate one and send it to user
            if (!process.env.SESSION_ID) {
                const newSessionId = getSessionId();
                if (newSessionId) {
                    console.log("\n====================================");
                    console.log("SESSION ID GENERATED:");
                    console.log(newSessionId);
                    console.log("====================================\n");
                    
                    const userJid = sock.user?.id.split(':')[0] + '@s.whatsapp.net';
                    await sock.sendMessage(userJid, { 
                        text: `*Gemini Bot Connected!* 🚀\n\nHere is your SESSION_ID for deployment (Keep it safe!):\n\n${newSessionId}\n\nDeploy to Koyeb using this ID.` 
                    });
                }
            } else {
                 const userJid = sock.user?.id.split(':')[0] + '@s.whatsapp.net';
                 await sock.sendMessage(userJid, { text: "Successfully deployed and online! 🤖\n\nType *,menu* to see commands." });
            }
        }
    });

    sock.ev.on('creds.update', saveCreds);

    // 5. Handle Messages
    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        if (type !== 'notify') return;

        for (const msg of messages) {
            if (!msg.message) continue;
            
            // Auto Read Status (optional feature)
            if (msg.key.remoteJid === 'status@broadcast') {
                await sock.readMessages([msg.key]);
                return;
            }

            const isGroup = msg.key.remoteJid?.endsWith('@g.us');
            const sender = msg.key.remoteJid;
            
            // Extract text from various message types (conversation, extendedTextMessage, etc)
            const text = msg.message.conversation || msg.message.extendedTextMessage?.text || msg.message.imageMessage?.caption || '';

            if (!text.startsWith(PREFIX)) continue;

            const [cmd, ...args] = text.slice(PREFIX.length).trim().split(' ');
            const fullArgs = args.join(' ');

            console.log(`Command: ${cmd} From: ${sender}`);

            switch (cmd.toLowerCase()) {
                case 'menu':
                case 'help':
                    await sock.sendMessage(sender!, {
                        text: `🤖 *Gemini WA Bot*\n\nPrefix: ${PREFIX}\n\n*Commands:*\n• *,ai <query>*: Ask Gemini AI\n• *,menu*: Show this list\n• *,ping*: Check status\n\n_Powered by Google Gemini 2.5 Flash_`
                    }, { quoted: msg });
                    break;

                case 'ai':
                case 'gemini':
                    if (!fullArgs) {
                        await sock.sendMessage(sender!, { text: "Please provide a prompt. Example: ,ai tell me a joke" }, { quoted: msg });
                        break;
                    }
                    await sock.sendMessage(sender!, { react: { text: '🧠', key: msg.key } });
                    const response = await generateResponse(fullArgs);
                    await sock.sendMessage(sender!, { text: response }, { quoted: msg });
                    break;

                case 'ping':
                    await sock.sendMessage(sender!, { text: 'Pong! 🏓 Bot is active.' }, { quoted: msg });
                    break;
            }
        }
    });
}

connectToWhatsApp();