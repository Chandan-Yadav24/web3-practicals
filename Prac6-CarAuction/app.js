import express from "express";
import { CarAuctionContract } from "./carauction.js";

const app = express();
const contract = new CarAuctionContract();

app.use(express.json());
app.use(express.static("public"));

// Initialize Ledger
await contract.initLedger();

// Show All Cars
app.get("/cars", async (req, res) => {
    res.json(await contract.queryAllCars());
});

// Register Car
app.post("/register", async (req, res) => {
    try {
        const { carId, model, owner } = req.body;
        const result = await contract.registerCar(carId, model, owner);
        res.json({ message: result });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Place Bid
app.post("/bid", async (req, res) => {
    try {
        const { carId, bidder, amount } = req.body;
        const result = await contract.placeBid(carId, bidder, amount);
        res.json(result);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

// Show Highest Bid
app.get("/highest", async (req, res) => {
    res.json(await contract.getHighestBid());
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
