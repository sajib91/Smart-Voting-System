// /server/merkle-service.js
const crypto = require('crypto');

function sha256(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

class MerkleTree {
    constructor(transactions) {
        this.leaves = transactions.map(t => sha256(JSON.stringify(t)));
        this.levels = [this.leaves];
        this.build();
    }

    build() {
        let current = this.leaves;
        while (current.length > 1) {
            let next = [];
            for (let i = 0; i < current.length; i += 2) {
                const left = current[i];
                const right = (i + 1 < current.length) ? current[i + 1] : left;
                next.push(sha256(left + right));
            }
            this.levels.push(next);
            current = next;
        }
    }

    getRoot() {
        return this.levels.length > 0 ? this.levels[this.levels.length - 1][0] : null;
    }
}

module.exports = { MerkleTree };