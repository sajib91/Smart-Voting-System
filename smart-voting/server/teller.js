// /server/teller.js
const crypto = require('crypto');
const db = require('./database');
const { MerkleTree } = require('./merkle-service');
const { SECRET_KEY } = require('./registrar'); // To verify signature

function castVote(io, req, res) {
    const { token, candidate } = req.body;

    // 1. Verify Token Signature
    const [payload, signature] = token.split('.');
    const expectedSig = crypto.createHmac('sha256', SECRET_KEY).update(payload).digest('hex');

    if (signature !== expectedSig) return res.status(401).json({ error: "Fake Token" });

    // 2. Prevent Double Spending
    if (db.usedTokens.has(payload)) return res.status(403).json({ error: "Token already used" });
    db.usedTokens.add(payload);

    // 3. Count Vote
    if (!db.candidates[candidate]) return res.status(400).json({ error: "Invalid Candidate" });
    
    db.candidates[candidate].votes += 1;
    
    // 4. Add to Ballot Box & Merkle Log
    const voteRecord = { 
        id: crypto.randomUUID(), 
        candidate: candidate, 
        timestamp: Date.now() 
    };
    db.ballotBox.push(voteRecord);

    // 5. Update Merkle Root
    const tree = new MerkleTree(db.ballotBox);
    const newRoot = tree.getRoot();

    console.log(`[Teller] Vote cast for ${candidate}. New Root: ${newRoot}`);

    // 6. Broadcast Real-Time Update
    io.emit('update', { 
        counts: db.candidates, 
        merkleRoot: newRoot 
    });

    res.json({ success: true, receipt: voteRecord.id });
}

module.exports = { castVote };