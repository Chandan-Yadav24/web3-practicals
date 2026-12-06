//PRACTICAL 7 :Develop an IoT asset tracking app using Block chain. Use an IoT asset tracking device to improve a supply chain by using Block chain, IoT devices, and Node-RED. 
//https://stackblitz.com/
app.js

import express from "express";
import { IoTAssetContract } from "./iotContract.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const contract = new IoTAssetContract();

// Home Page
app.get("/", (req, res) => {
    res.sendFile("index.html", { root: "public" });
});

// Add IoT Asset
app.post("/track", async (req, res) => {

    try {
        const { assetId, location, temperature } = req.body;

        if (!assetId || !location || temperature === undefined) {
            return res.status(400).json({
                error: "Missing required fields"
            });
        }

        const result = await contract.addAsset(
            assetId,
            location,
            temperature
        );

        res.json(result);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// View All Assets
app.get("/assets", async (req, res) => {

    const result = await contract.getAllAssets();

    res.json(result);
});

// Start Server
app.listen(PORT, () => {
    console.log(`IoT Asset Tracking running at http://localhost:${PORT}`);
});



iotContract.js 

import fs from "fs";

const LEDGER_FILE = "./iot-ledger.json";

export class IoTAssetContract {

    constructor() {
        if (!fs.existsSync(LEDGER_FILE)) {
            fs.writeFileSync(LEDGER_FILE, "[]");
        }
    }

    // Add IoT Asset
    async addAsset(assetId, location, temperature) {

        const ledger = JSON.parse(fs.readFileSync(LEDGER_FILE));

        const entry = {
            assetId,
            location,
            temperature,
            timestamp: new Date().toISOString()
        };

        ledger.push(entry);

        fs.writeFileSync(
            LEDGER_FILE,
            JSON.stringify(ledger, null, 2)
        );

        return entry;
    }

    // Get All Assets
    async getAllAssets() {
        return JSON.parse(fs.readFileSync(LEDGER_FILE));
    }
}

iot-ledger.json  

[]

index.html

<!DOCTYPE html>
<html>

<head>
    <title>IoT Asset Tracking</title>
</head>

<body>

    <h1>IoT Asset Tracking Simulation</h1>

    <form id="trackForm">

        <label>Asset ID:</label>
        <input type="text" name="assetId" value="ASSET1" required>
        <br><br>

        <label>Location:</label>
        <input type="text" name="location" value="Warehouse A" required>
        <br><br>

        <label>Temperature:</label>
        <input type="number" name="temperature" step="0.1" value="23.5" required>
        <br><br>

        <button type="submit">Submit IoT Data</button>

    </form>

    <h2>Tracked Assets</h2>

    <pre id="assetsOutput">Loading...</pre>

    <script>

        const form = document.getElementById("trackForm");
        const output = document.getElementById("assetsOutput");

        // Submit IoT Data
        form.addEventListener("submit", async (e) => {

            e.preventDefault();

            const data = {
                assetId: form.assetId.value,
                location: form.location.value,
                temperature: parseFloat(form.temperature.value)
            };

            try {
                const response = await fetch("/track", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                alert("Data submitted:\n" + JSON.stringify(result, null, 2));

                loadAssets();

            } catch (err) {
                alert("Error: " + err);
            }
        });

        // Load All Assets
        async function loadAssets() {

            try {
                const response = await fetch("/assets");
                const assets = await response.json();

                output.textContent = JSON.stringify(assets, null, 2);

            } catch (err) {
                output.textContent = "Error loading assets: " + err;
            }
        }

        // Initial Load
        loadAssets();

    </script>

</body>
</html>


coomadns:
npm init -y
npm install express
package.json and add:
"type": "module"

node app.js

