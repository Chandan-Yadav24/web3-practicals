//Prac 5: Build a web app that uses Hyperledger Fabric to track and trace member rewards 
//https://stackblitz.com/

server.js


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


//Step 4: Create public folder and index.html

<!DOCTYPE html>
<html>

<head>
    <title>Fitness Club Rewards</title>

    <style>
        body {
            font-family: Arial;
            margin: 20px;
        }

        input,
        button {
            margin: 5px;
        }
    </style>
</head>

<body>

    <h2>Fitness Club Rewards Tracker</h2>

    <!-- Register Member -->
    <h3>Register Member</h3>

    <input id="regId" placeholder="Member ID" />
    <input id="regName" placeholder="Name" />

    <button onclick="register()">Register</button>

    <p id="regMsg"></p>

    <!-- Earn Points -->
    <h3>Earn Points</h3>

    <input id="earnId" placeholder="Member ID" />
    <input id="earnPoints" type="number" placeholder="Points" />

    <button onclick="earnPoints()">Earn</button>

    <!-- Redeem Points -->
    <h3>Redeem Points</h3>

    <input id="redeemId" placeholder="Member ID" />
    <input id="redeemPoints" type="number" placeholder="Points" />

    <button onclick="redeemPoints()">Redeem</button>

    <!-- View Ledger -->
    <h3>View Ledger</h3>

    <button onclick="viewLedger()">Show Ledger</button>

    <pre id="ledger"></pre>

    <script>

        // Register Member
        async function register() {

            const id = document.getElementById('regId').value;
            const name = document.getElementById('regName').value;

            const res = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    memberId: id,
                    name: name
                })
            });

            const data = await res.json();

            document.getElementById('regMsg').innerText =
                data.msg || JSON.stringify(data);
        }

        // Earn Points
        async function earnPoints() {

            const id = document.getElementById('earnId').value;
            const points = parseInt(
                document.getElementById('earnPoints').value
            );

            const res = await fetch('/api/earn', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    memberId: id,
                    points
                })
            });

            const data = await res.json();

            alert('Transaction: ' + JSON.stringify(data));
        }

        // Redeem Points
        async function redeemPoints() {

            const id = document.getElementById('redeemId').value;
            const points = parseInt(
                document.getElementById('redeemPoints').value
            );

            const res = await fetch('/api/redeem', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    memberId: id,
                    points
                })
            });

            const data = await res.json();

            alert('Transaction: ' + JSON.stringify(data));
        }

        // View Ledger
        async function viewLedger() {

            const res = await fetch('/api/ledger');
            const data = await res.json();

            document.getElementById('ledger').innerText =
                JSON.stringify(
                    data,
                    null,
                    2
                );
        }

    </script>

</body>

</html>

npm install express body-parser uuid
node server.js

