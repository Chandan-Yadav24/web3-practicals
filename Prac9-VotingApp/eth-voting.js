import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

const HARDHAT_ACCOUNT = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';
let candidates = [];
let voters = {};

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html>
<head><title>Ethereum Voting DApp</title></head>
<body>
    <h2>Ethereum Voting DApp</h2>
    <button onclick="addCandidate()">Add Candidate</button>
    <button onclick="vote()">Vote</button>
    <button onclick="listCandidates()">List Candidates</button>
    <pre id="results"></pre>

    <script>
        const account = '${HARDHAT_ACCOUNT}';
        console.log('Connected to Hardhat account:\\n' + account);

        async function addCandidate() {
            const name = prompt('Candidate name?');
            if (!name) return;
            const res = await fetch('/addCandidate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
            alert(res.ok ? 'Candidate added!' : await res.text());
        }

        async function vote() {
            const candidateId = prompt('Candidate ID?');
            if (candidateId === null || candidateId === '') return;
            const res = await fetch('/vote', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ candidateId: Number(candidateId), voter: account })
            });
            alert(res.ok ? 'Vote cast!' : await res.text());
        }

        async function listCandidates() {
            const res = await fetch('/candidates');
            const data = await res.json();
            document.getElementById('results').textContent = data
                .map((c, i) => 'ID ' + i + ': ' + c.name + ' - Votes: ' + c.voteCount)
                .join('\\n') || 'No candidates yet.';
        }
    </script>
</body>
</html>`);
});

app.post('/addCandidate', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).send('Name required');
    candidates.push({ name, voteCount: 0 });
    res.send('Candidate added!');
});

app.post('/vote', (req, res) => {
    const { candidateId, voter } = req.body;
    if (voters[voter]) return res.status(400).send('Already voted');
    if (candidateId < 0 || candidateId >= candidates.length) {
        return res.status(400).send('Invalid candidate');
    }
    voters[voter] = true;
    candidates[candidateId].voteCount++;
    res.send('Vote cast!');
});

app.get('/candidates', (req, res) => {
    res.json(candidates);
});

app.listen(port, () => console.log('Ethereum Voting DApp running at http://localhost:' + port));


//node eth-voting.js