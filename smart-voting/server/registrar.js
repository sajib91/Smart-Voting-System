// /server/registrar.js
const crypto = require('crypto');
const db = require('./database');
const SECRET_KEY = "my_super_secret_signing_key"; // In prod, use ENV variables

function authenticateUser(req, res) {
    const { nid, biometricData } = req.body;

    console.log(`[Registrar] Verifying NID: ${nid}`);

    // 1. Validate User
    const voter = db.voterRegistry[nid];
    if (!voter) return res.status(404).json({ error: "NID not found" });
    if (voter.hasVoted) return res.status(403).json({ error: "ALREADY VOTED" });

    // 2. Verify Biometrics (Mock Check)
    // In real life, compare biometricData vs db.bioHash
    if (biometricData !== "valid_scan_sample") {
        return res.status(401).json({ error: "Biometric Mismatch" });
    }

    // 3. Mark as Voted (Lock the NID)
    voter.hasVoted = true;

    // 4. Issue Blind Token
    // We sign a random ID. We do NOT put the NID in the token.
    const randomId = crypto.randomBytes(16).toString('hex');
    const signature = crypto.createHmac('sha256', SECRET_KEY).update(randomId).digest('hex');
    const token = `${randomId}.${signature}`;

    console.log(`[Registrar] Authorized. Token issued.`);
    res.json({ success: true, token: token });
}

module.exports = { authenticateUser, SECRET_KEY };