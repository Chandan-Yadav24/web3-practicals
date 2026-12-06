//PRACTICAL 8 :Create a global finance block chain application with IBM Block chain Platform Extension for VS Code. Develop a Node.js smart contract and web app for a Global Finance with block chain use case 
//https://stackblitz.com/
server.js
import express from 'express';

const app = express();
app.use(express.json());

// Temporary in-memory ledger (no .json file needed)
const ledger = {};

// Serve the HTML frontend directly from this file
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html>
<head>
    <title>Global Finance Blockchain</title>
</head>
<body>
    <h2>Global Finance Blockchain</h2>
    <h3>Create Asset</h3>
    <input id="assetId" placeholder="Asset ID">
    <input id="owner" placeholder="Owner">
    <input id="value" type="number" placeholder="Value">
    <input id="currency" placeholder="Currency">
    <button onclick="createAsset()">Create Asset</button>

    <h3>Transfer Asset</h3>
    <input id="transferId" placeholder="Asset ID">
    <input id="newOwner" placeholder="New Owner">
    <button onclick="transferAsset()">Transfer</button>

    <h3>All Assets</h3>
    <button onclick="getAssets()">Refresh</button>
    <table border="1" cellpadding="8">
        <thead>
            <tr>
                <th>Asset ID</th>
                <th>Owner</th>
                <th>Value</th>
                <th>Currency</th>
                <th>Timestamp</th>
            </tr>
        </thead>
        <tbody id="assets"></tbody>
    </table>

    <script>
        async function createAsset() {
            const res = await fetch('/createAsset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: document.getElementById('assetId').value,
                    owner: document.getElementById('owner').value,
                    value: Number(document.getElementById('value').value),
                    currency: document.getElementById('currency').value
                })
            });
            alert(res.ok ? 'Asset created!' : await res.text());
            getAssets();
        }

        async function transferAsset() {
            const res = await fetch('/transferAsset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: document.getElementById('transferId').value,
                    newOwner: document.getElementById('newOwner').value
                })
            });
            alert(res.ok ? 'Asset transferred!' : await res.text());
            getAssets();
        }

        async function getAssets() {
            const res = await fetch('/getAssets');
            const data = await res.json();
            document.getElementById('assets').innerHTML = data.map(a =>
                \`<tr><td>\${a.id}</td><td>\${a.owner}</td><td>\${a.value}</td><td>\${a.currency}</td><td>\${a.timestamp}</td></tr>\`
            ).join('');
        }
    </script>
</body>
</html>`);
});

// Create Asset
app.post('/createAsset', (req, res) => {
  const { id, owner, value, currency } = req.body;
  if (!id || !owner || !value || !currency) {
    return res.status(400).send('All fields are required');
  }
  if (ledger[id]) {
    return res.status(400).send(`Asset ${id} already exists`);
  }
  ledger[id] = {
    id,
    owner,
    value: parseFloat(value),
    currency,
    timestamp: new Date().toISOString(),
  };
  res.send('Asset created!');
});

// Transfer Asset
app.post('/transferAsset', (req, res) => {
  const { id, newOwner } = req.body;
  if (!id || !newOwner) {
    return res.status(400).send('Asset ID and New Owner are required');
  }
  if (!ledger[id]) {
    return res.status(400).send(`Asset ${id} does not exist`);
  }
  ledger[id].owner = newOwner;
  res.send('Asset transferred!');
});

// Get All Assets
app.get('/getAssets', (req, res) => {
  res.json(Object.values(ledger));
});

app.listen(3000, () => {
  console.log('Global Finance Blockchain running at http://localhost:3000');
});

