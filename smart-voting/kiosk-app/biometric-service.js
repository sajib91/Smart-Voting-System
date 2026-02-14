// /kiosk-app/biometric-service.js
// We use 'koffi' now instead of 'ffi-napi' because it works on Node v24+
const koffi = require('koffi');

function scanFingerprint() {
    return new Promise((resolve, reject) => {
        console.log("👆 [Hardware] Activating Scanner...");

        /* --- REAL HARDWARE IMPLEMENTATION (COMMENTED OUT) ---
           
           // 1. Load the DLL/Shared Library
           // On macOS, drivers are usually .dylib. On Windows, .dll
           try {
               const lib = koffi.load('./libs/scanner_driver.dylib');

               // 2. Define the C functions from the SDK manual
               const Init = lib.func('int Init()');
               const CaptureFinger = lib.func('int CaptureFinger(char *buffer)');

               // 3. Call functions
               if (Init() !== 0) throw new Error("Scanner Init Failed");

               const buffer = Buffer.alloc(1024);
               if (CaptureFinger(buffer) === 0) {
                   resolve(buffer.toString('base64'));
               } else {
                   reject("Capture Failed");
               }
           } catch (e) {
               console.error("Driver not found (Simulation Mode Active)");
           }
        */

        // --- SIMULATION MODE (For Testing without Hardware) ---
        setTimeout(() => {
            const success = true; 
            
            if (success) {
                console.log("✅ [Hardware] Fingerprint Captured (Simulated).");
                resolve("valid_scan_sample");
            } else {
                reject("Scanner Timeout");
            }
        }, 2000);
    });
}

module.exports = { scanFingerprint };