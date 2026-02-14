

```markdown
# 🗳️ Smart Voting System

A secure, biometric-enabled electronic voting platform designed for transparency and real-time counting. This system features a dual-interface architecture: a **Voting Kiosk** for voters and a **Real-Time Dashboard** for election agents.

![Smart Voting Interface](https://via.placeholder.com/800x400?text=Smart+Voting+System+Preview)

## 🌟 Key Features

* **Biometric Verification:** Integrates fingerprint scanning (simulated via C++ bridge) to ensure "One Person, One Vote".
* **Smart NID Scanning:** Uses OCR (Optical Character Recognition) via `Tesseract.js` to read National ID cards in real-time.
* **Real-Time Counting:** Uses WebSockets to update agent dashboards instantly as votes are cast.
* **Anonymity & Privacy:** Implements a "Blind Signature" model where the counting server does not know the identity of the voter.
* **Election Integrity:** Votes are secured using a **Merkle Tree**, allowing voters to mathematically prove their vote was counted without revealing their choice.

## 🛠️ Tech Stack

* **Frontend (Kiosk):** Electron.js, HTML5, CSS3 (Glassmorphism UI)
* **Backend (Server):** Node.js, Express.js
* **Real-Time Engine:** Socket.io
* **Hardware Bridge:** Koffi (C++ FFI for Node.js)
* **AI/OCR:** Tesseract.js
* **Security:** SHA-256 Hashing, HMAC Signatures

## 🚀 Installation & Setup

### Prerequisites
* Node.js (v18 or higher)
* Git

### 1. Clone the Repository
```bash
git clone [https://github.com/your-username/smart-voting.git](https://github.com/your-username/smart-voting.git)
cd smart-voting

```

### 2. Install Dependencies

This project requires dependencies for both the Electron app and the Node.js server.

```bash
# Install core dependencies
npm install express socket.io cors body-parser axios

# Install hardware & UI dependencies
npm install electron koffi tesseract.js

```

## 🖥️ Running the System

You must run the **Server** and the **Kiosk** in two separate terminals.

### Terminal 1: Start the Server (The Backend)

This handles the database, authentication, and vote counting.

```bash
node server/server.js

```

*Output: `🚀 Smart Voting Server running on http://localhost:3000*`

### Terminal 2: Start the Kiosk (The Frontend)

This launches the voting interface on the touchscreen/monitor.

```bash
npx electron kiosk-app/main.js

```

