import React, { useState } from 'react';
import { Terminal, Copy, Server, Smartphone, MessageSquare, Bot, Code } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState<'termux' | 'koyeb' | 'features'>('termux');

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="border-b border-gray-700 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <Bot className="w-8 h-8 text-green-500" />
            <h1 className="text-3xl font-bold text-white tracking-tight">Gemini WA Bot</h1>
          </div>
          <p className="text-gray-400">
            A lightweight, Dockerized WhatsApp bot powered by Google Gemini 2.5 Flash and Baileys MD. 
            Designed for Termux (generation) and Koyeb (deployment).
          </p>
        </header>

        {/* Navigation */}
        <div className="flex gap-4 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('termux')}
            className={`pb-3 px-2 flex items-center gap-2 transition-colors ${
              activeTab === 'termux' 
                ? 'text-green-500 border-b-2 border-green-500' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Smartphone size={18} />
            Termux Setup
          </button>
          <button
            onClick={() => setActiveTab('koyeb')}
            className={`pb-3 px-2 flex items-center gap-2 transition-colors ${
              activeTab === 'koyeb' 
                ? 'text-blue-500 border-b-2 border-blue-500' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Server size={18} />
            Koyeb Deploy
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`pb-3 px-2 flex items-center gap-2 transition-colors ${
              activeTab === 'features' 
                ? 'text-purple-500 border-b-2 border-purple-500' 
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <MessageSquare size={18} />
            Features & Commands
          </button>
        </div>

        {/* Content Area */}
        <div className="space-y-6 animate-fade-in">
          
          {activeTab === 'termux' && (
            <div className="space-y-6">
              <div className="bg-[#161b22] border border-gray-700 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Terminal className="text-green-500" />
                  Step 1: Generate Session
                </h2>
                <p className="mb-4">
                  Run these commands in Termux to clone the repo and generate your session ID. 
                  The bot will print a QR code in the terminal.
                </p>
                
                <div className="bg-black rounded-md p-4 font-mono text-sm border border-gray-800 relative group">
                  <button 
                    className="absolute top-2 right-2 p-2 bg-gray-800 rounded hover:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => navigator.clipboard.writeText("pkg update && pkg upgrade -y && pkg install git nodejs -y && git clone https://github.com/your-repo/gemini-wa-bot && cd gemini-wa-bot && npm install && npm start")}
                  >
                    <Copy size={16} />
                  </button>
                  <div className="text-green-400">$ pkg update && pkg upgrade -y</div>
                  <div className="text-green-400">$ pkg install git nodejs -y</div>
                  <div className="text-green-400">$ git clone https://github.com/your-username/gemini-wa-bot</div>
                  <div className="text-green-400">$ cd gemini-wa-bot</div>
                  <div className="text-green-400">$ npm install</div>
                  <div className="text-green-400">$ npm start</div>
                </div>

                <div className="mt-4 p-4 bg-yellow-900/20 border border-yellow-800 rounded text-yellow-200 text-sm">
                  <strong>Important:</strong> After scanning the QR code, the bot will send a long <code className="bg-yellow-900/50 px-1 rounded">SESSION_ID</code> to your own WhatsApp number (Saved Messages). Copy this ID.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'koyeb' && (
            <div className="space-y-6">
              <div className="bg-[#161b22] border border-gray-700 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Server className="text-blue-500" />
                  Step 2: Deploy to Cloud
                </h2>
                <ol className="list-decimal list-inside space-y-4 text-gray-300">
                  <li>Login to <a href="https://app.koyeb.com" className="text-blue-400 hover:underline">Koyeb</a>.</li>
                  <li>Click <strong>Create App</strong> and select <strong>GitHub</strong> as the source.</li>
                  <li>Select this repository.</li>
                  <li>In the <strong>Environment Variables</strong> section, add the following:</li>
                </ol>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-between bg-black/50 p-3 rounded border border-gray-800">
                    <span className="font-mono text-blue-400">SESSION_ID</span>
                    <span className="text-xs text-gray-500">The long string sent to your WhatsApp</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/50 p-3 rounded border border-gray-800">
                    <span className="font-mono text-blue-400">GEMINI_API_KEY</span>
                    <span className="text-xs text-gray-500">Your Google AI Studio API Key</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/50 p-3 rounded border border-gray-800">
                    <span className="font-mono text-blue-400">TZ</span>
                    <span className="text-xs text-gray-500">UTC (or your timezone)</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-900/20 border border-blue-800 rounded text-blue-200 text-sm">
                  Once deployed, check the logs. You should see "Successfully deployed!" and the bot will send a message to your WhatsApp.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-[#161b22] border border-gray-700 rounded-lg p-6">
                 <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                   <Bot size={20} className="text-purple-500"/> AI Chat
                 </h3>
                 <p className="text-sm text-gray-400 mb-2">Uses Google's Gemini 2.5 Flash model for fast responses.</p>
                 <code className="bg-black/50 p-1 rounded text-purple-300 block w-fit mb-2">,ai [your message]</code>
                 <p className="text-xs text-gray-500">Example: ,ai write a poem about code.</p>
               </div>

               <div className="bg-[#161b22] border border-gray-700 rounded-lg p-6">
                 <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                   <Code size={20} className="text-yellow-500"/> System
                 </h3>
                 <ul className="space-y-2 text-sm text-gray-400">
                   <li><span className="text-yellow-500 font-bold">,menu</span> - Show all commands</li>
                   <li><span className="text-yellow-500 font-bold">,ping</span> - Check latency</li>
                   <li><span className="text-green-500 font-bold">Auto Status</span> - Automatically views status updates</li>
                 </ul>
               </div>
            </div>
          )}
        </div>

        {/* Footer with file structure preview */}
        <footer className="pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
           <div className="text-left bg-black/30 p-4 rounded-lg font-mono text-xs overflow-x-auto">
             <div className="text-gray-400 mb-2">// Repository Structure</div>
             <div>├── bot/</div>
             <div>│   ├── index.ts      <span className="text-gray-600"># Main entry point</span></div>
             <div>│   ├── gemini.ts     <span className="text-gray-600"># AI Logic</span></div>
             <div>│   ├── utils.ts      <span className="text-gray-600"># Session handling</span></div>
             <div>│   └── Dockerfile    <span className="text-gray-600"># Container config</span></div>
             <div>└── README.md         <span className="text-gray-600"># Instructions</span></div>
           </div>
        </footer>

      </div>
    </div>
  );
};

export default App;