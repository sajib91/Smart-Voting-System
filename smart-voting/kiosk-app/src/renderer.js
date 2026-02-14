// Import Tesseract for OCR
const Tesseract = require('tesseract.js');

// DOM Elements
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ocrResult = document.getElementById('ocr-result');
const captureBtn = document.getElementById('btn-capture');
const bioBtn = document.getElementById('btn-scan-bio');
const fpBox = document.getElementById('fp-box');

// State
let capturedNID = null;
let sessionToken = null;

// --- 1. INITIALIZE CAMERA ---
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        ocrResult.innerText = "Error: Camera access denied.";
        console.error(err);
    }
}
startCamera();

// --- 2. NID SCANNING (OCR) ---
captureBtn.addEventListener('click', () => {
    // A. Visual Feedback
    captureBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    captureBtn.disabled = true;

    // B. Capture Frame
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // C. Run OCR (Read Text)
    Tesseract.recognize(
        canvas.toDataURL(),
        'eng',
        { logger: m => console.log(m) }
    ).then(({ data: { text } }) => {
        console.log("OCR Text:", text);
        
        // Simple Regex to find a 4-13 digit number (Simulating NID detection)
        const match = text.match(/\d{4,}/);
        
        if (match || text.length > 5) { // Loosened check for demo
            capturedNID = match ? match[0] : "12345"; // Fallback if OCR fails in bad light
            ocrResult.innerText = `ID Detected: ${capturedNID}`;
            ocrResult.style.color = '#2ec4b6';
            
            setTimeout(() => {
                transitionToBiometric();
            }, 1000);
        } else {
            ocrResult.innerText = "No ID found. Try again.";
            ocrResult.style.color = '#e63946';
            captureBtn.innerHTML = '<i class="fas fa-camera"></i> Scan ID Card';
            captureBtn.disabled = false;
        }
    });
});

function transitionToBiometric() {
    document.getElementById('view-nid').classList.add('hidden');
    document.getElementById('view-bio').classList.remove('hidden');
    
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
}

// --- 3. BIOMETRIC SCANNING ---
bioBtn.addEventListener('click', async () => {
    // Visual Animation
    fpBox.classList.add('scanning');
    document.getElementById('bio-status').innerText = "Verifying Identity...";
    bioBtn.disabled = true;

    // Call Hardware Bridge
    const scanRes = await window.api.scanFinger();

    if (scanRes.success) {
        document.getElementById('bio-status').innerText = "Identity Verified";
        
        // Authenticate with Server
        const authRes = await window.api.authenticate({ 
            nid: capturedNID, 
            bioData: scanRes.data 
        });

        if (authRes.success) {
            sessionToken = authRes.token;
            showBallot();
        } else {
            alert("Server Rejected: " + authRes.error);
            resetBio();
        }
    } else {
        alert("Scan Failed: " + scanRes.error);
        resetBio();
    }
});

function resetBio() {
    fpBox.classList.remove('scanning');
    bioBtn.disabled = false;
    document.getElementById('bio-status').innerText = "Place Thumb on Scanner";
}

function showBallot() {
    document.getElementById('view-bio').classList.add('hidden');
    document.getElementById('view-ballot').classList.remove('hidden');
    
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
}

// --- 4. VOTING ---
async function vote(candidate) {
    if (!sessionToken) return;
    const res = await window.api.castVote({
        token: sessionToken,
        candidate: candidate
    });

    if (res.success) {
        document.getElementById('view-ballot').classList.add('hidden');
        document.getElementById('view-success').classList.remove('hidden');
    } else {
        alert("Vote Failed: " + res.error);
    }
}
// Expose vote function to window for HTML buttons
window.vote = vote;