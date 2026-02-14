// /kiosk-app/main.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const axios = require('axios'); // You might need to install axios: npm install axios
const bioService = require('./biometric-service');

// Server URL
const SERVER_URL = "http://localhost:3000";

function createWindow() {
    const win = new BrowserWindow({
        width: 1024,
        height: 768,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    win.loadFile('src/index.html');
}

// --- IPC HANDLERS (Communication) ---

// 1. Handle Fingerprint Scan
ipcMain.handle('scan-finger', async () => {
    try {
        const result = await bioService.scanFingerprint();
        return { success: true, data: result };
    } catch (err) {
        return { success: false, error: err.toString() };
    }
});

// 2. Handle Authentication
ipcMain.handle('auth-request', async (event, { nid, bioData }) => {
    try {
        const res = await axios.post(`${SERVER_URL}/api/auth`, { 
            nid, biometricData: bioData 
        });
        return res.data; // Returns { success: true, token: ... }
    } catch (err) {
        return { success: false, error: err.response ? err.response.data.error : "Network Error" };
    }
});

// 3. Handle Voting
ipcMain.handle('vote-request', async (event, { token, candidate }) => {
    try {
        const res = await axios.post(`${SERVER_URL}/api/vote`, { token, candidate });
        return res.data;
    } catch (err) {
        return { success: false, error: err.response ? err.response.data.error : "Vote Failed" };
    }
});

app.whenReady().then(createWindow);