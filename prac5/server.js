console.log(`Hello Node.js v${process.versions.node}!`);

const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

let members = {};
let transactions = [];

// Register Member
app.post('/api/register', (req, res) => {

    const { memberId, name } = req.body;

    if (members[memberId]) {
        return res.status(400).send({ msg: "Member exists" });
    }

    members[memberId] = {
        memberId,
        name,
        points: 0
    };

    res.send({ msg: `Member ${name} registered!` });
});

// Earn Points
app.post('/api/earn', (req, res) => {

    const { memberId, points } = req.body;
    const member = members[memberId];

    if (!member) {
        return res.status(404).send({ msg: "Member not found" });
    }

    if (!Number.isInteger(points) || points <= 0) {
        return res.status(400).send({ msg: "Invalid points" });
    }

    member.points += points;

    const tx = {
        txId: uuidv4(),
        memberId,
        type: 'EARN',
        points,
        timestamp: new Date()
    };

    transactions.push(tx);

    res.send(tx);
});

// Redeem Points
app.post('/api/redeem', (req, res) => {

    const { memberId, points } = req.body;
    const member = members[memberId];

    if (!member) {
        return res.status(404).send({ msg: "Member not found" });
    }

    if (!Number.isInteger(points) || points <= 0) {
        return res.status(400).send({ msg: "Invalid points" });
    }

    if (member.points < points) {
        return res.status(400).send({ msg: "Not enough points" });
    }

    member.points -= points;

    const tx = {
        txId: uuidv4(),
        memberId,
        type: 'REDEEM',
        points,
        timestamp: new Date()
    };

    transactions.push(tx);

    res.send(tx);
});

// Get Member Details
app.get('/api/member/:id', (req, res) => {

    const member = members[req.params.id];

    if (!member) {
        return res.status(404).send({ msg: "Member not found" });
    }

    res.send(member);
});

// View Transaction Ledger
app.get('/api/ledger', (req, res) => {

    res.send(transactions);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
