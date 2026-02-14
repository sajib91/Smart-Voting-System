// /kiosk-app/preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    // Trigger the hardware scan
    scanFinger: () => ipcRenderer.invoke('scan-finger'),
    
    // Send data to server
    authenticate: (data) => ipcRenderer.invoke('auth-request', data),
    castVote: (data) => ipcRenderer.invoke('vote-request', data)
});