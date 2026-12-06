//Practical No 9:. Voting application using Hyperledger and Ethereum

//https://stackblitz.com/

//app.js (Part 1: Hyperledger Voting)

import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

let elections = [];

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html>
<head>
    <title>Voting Application</title>
</head>
<body>
    <h2>Voting Application</h2>
    <h3>Create Election</h3>
    <input id="electionId" placeholder="Election ID">
    <input id="description" placeholder="Description">
    <input id="candidates" placeholder="Candidates (comma separated)">
    <button onclick="createElection()">Create</button>

    <h3>Vote</h3>
    <input id="voteId" placeholder="Election ID">
    <input id="candidateName" placeholder="Candidate Name">
    <button onclick="vote()">Vote</button>

    <h3>Results</h3>
    <button onclick="getElections()">Refresh</button>
    <pre id="results"></pre>

    <script>
        async function createElection() {
            const res = await fetch('/createElection', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    electionId: document.getElementById('electionId').value,
                    description: document.getElementById('description').value,
                    candidates: document.getElementById('candidates').value.split(',').map(c => c.trim()).filter(Boolean)
                })
            });
            alert(res.ok ? 'Election created!' : await res.text());
            getElections();
        }

        async function vote() {
            const res = await fetch('/vote', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    electionId: document.getElementById('voteId').value,
                    candidateName: document.getElementById('candidateName').value
                })
            });
            alert(res.ok ? 'Vote submitted!' : await res.text());
            getElections();
        }

        async function getElections() {
            const res = await fetch('/getElections');
            document.getElementById('results').textContent = JSON.stringify(await res.json(), null, 2);
        }
    </script>
</body>
</html>`);
});

app.post('/createElection', (req, res) => {
    const { electionId, description, candidates } = req.body;
    if (!electionId || !description || !Array.isArray(candidates) || !candidates.length)
        return res.status(400).send('Missing fields');

    if (elections.find(e => e.electionId === electionId))
        return res.status(400).send('Election already exists');

    const election = {
        electionId,
        description,
        candidates: candidates.map(c => ({ name: c, votes: 0 }))
    };

    elections.push(election);
    res.json(election);
});

app.post('/vote', (req, res) => {
    const { electionId, candidateName } = req.body;
    const election = elections.find(e => e.electionId === electionId);
    if (!election) return res.status(404).send('Election not found');

    const candidate = election.candidates.find(c => c.name === candidateName);
    if (!candidate) return res.status(404).send('Candidate not found');

    candidate.votes++;
    res.json(election);
});

app.get('/getElections', (req, res) => res.json(elections));

app.listen(port, () => console.log('Voting app running at http://localhost:' + port));

node app.js



//eth-voting.js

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


//node app.js
