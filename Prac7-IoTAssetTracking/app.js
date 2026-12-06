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
