import fs from 'fs';
import path from 'path';

export const SESSION_DIR = 'auth_info_baileys';

/**
 * Compresses the auth folder into a base64 string for ENV usage.
 */
export const getSessionId = (): string => {
  if (!fs.existsSync(SESSION_DIR)) return '';
  
  const files = fs.readdirSync(SESSION_DIR);
  const data: Record<string, string> = {};
  
  files.forEach(file => {
    const filePath = path.join(SESSION_DIR, file);
    const content = fs.readFileSync(filePath, 'base64');
    data[file] = content;
  });

  const jsonString = JSON.stringify(data);
  return Buffer.from(jsonString).toString('base64');
};

/**
 * Restores the auth folder from a base64 ENV string.
 */
export const restoreSession = (sessionId: string) => {
  if (!fs.existsSync(SESSION_DIR)) {
    fs.mkdirSync(SESSION_DIR, { recursive: true });
  }

  try {
    const jsonString = Buffer.from(sessionId, 'base64').toString('utf-8');
    const data: Record<string, string> = JSON.parse(jsonString);

    Object.entries(data).forEach(([fileName, content]) => {
      const filePath = path.join(SESSION_DIR, fileName);
      fs.writeFileSync(filePath, content, 'base64');
    });
    console.log("Session restored successfully from ENV.");
  } catch (error) {
    console.error("Failed to restore session:", error);
  }
};
