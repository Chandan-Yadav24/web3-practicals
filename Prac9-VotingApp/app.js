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


