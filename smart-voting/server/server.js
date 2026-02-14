// /server/server.js
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import Modules
const registrar = require('./registrar');
const teller = require('./teller');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

app.use(cors());
app.use(bodyParser.json());

// Routes
app.post('/api/auth', registrar.authenticateUser);
app.post('/api/vote', (req, res) => teller.castVote(io, req, res));

// Start
server.listen(3000, () => {
    console.log('🚀 Smart Voting Server running on http://localhost:3000');
});