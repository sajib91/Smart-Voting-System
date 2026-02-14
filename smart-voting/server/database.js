// /server/database.js

// 1. Voter Registry (Private - Registrar Access Only)
// Maps NID to status. "null" means not voted.
const voterRegistry = {
    "12345": { name: "John Doe", hasVoted: false, bioHash: "fingerprint_123" },
    "67890": { name: "Jane Smith", hasVoted: false, bioHash: "fingerprint_456" }
};

// 2. Used Tokens (Shared Cache)
// Prevents replay attacks (using the same token twice)
const usedTokens = new Set();

// 3. Ballot Box (Public - Teller Access)
// Stores anonymous votes
const ballotBox = [];

// 4. Candidate Counts (Real-time view)
const candidates = {
    "X": { name: "Agent X", votes: 0 },
    "Y": { name: "Agent Y", votes: 0 },
    "Z": { name: "Agent Z", votes: 0 }
};

module.exports = { voterRegistry, usedTokens, ballotBox, candidates };