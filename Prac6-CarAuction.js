//Prac 6:Car auction network: A Hello World example with Hyperledger Fabric Node SDK and IBM Block chain Starter Plan. Use Hyperledger Fabric to invoke chaincode while storing results and data in the starter plan 
//https://stackblitz.com/
2. package.json
{
  "name": "car-auction",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node app.js"
  },
  "dependencies": {
    "express": "^4.19.2"
  }
}

app.js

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


ledger.json
[]


public/index.html


<!DOCTYPE html>
<html>
<head>
    <title>Car Auction System</title>
</head>

<body>

    <h2>Car Auction Blockchain Simulation</h2>

    <h3>View Cars</h3>
    <button onclick="getCars()">Show Cars</button>
    <pre id="cars"></pre>

    <h3>Register Car</h3>
    <input id="id" placeholder="Car ID">
    <input id="model" placeholder="Car Model">
    <input id="owner" placeholder="Owner">
    <button onclick="registerCar()">Register</button>
    <pre id="result"></pre>

    <h3>Place Bid</h3>
    <input id="carId" placeholder="Car ID">
    <input id="bidder" placeholder="Bidder Name">
    <input id="amount" type="number" placeholder="Bid Amount">
    <button onclick="placeBid()">Submit Bid</button>
    <pre id="bidResult"></pre>

    <h3>Highest Bid</h3>
    <button onclick="getHighest()">Show Highest Bid</button>
    <pre id="highest"></pre>

    <script>

        async function getCars() {
            const res = await fetch("/cars");
            const data = await res.json();

            document.getElementById("cars").textContent =
                JSON.stringify(data, null, 2);
        }

        async function registerCar() {
            const res = await fetch("/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    carId: document.getElementById("id").value,
                    model: document.getElementById("model").value,
                    owner: document.getElementById("owner").value
                })
            });

            const data = await res.json();

            document.getElementById("result").textContent =
                JSON.stringify(data, null, 2);
        }

        async function placeBid() {
            const res = await fetch("/bid", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    carId: document.getElementById("carId").value,
                    bidder: document.getElementById("bidder").value,
                    amount: document.getElementById("amount").value
                })
            });

            const data = await res.json();

            document.getElementById("bidResult").textContent =
                JSON.stringify(data, null, 2);
        }

        async function getHighest() {
            const res = await fetch("/highest");
            const data = await res.json();

            document.getElementById("highest").textContent =
                JSON.stringify(data, null, 2);
        }

    </script>

</body>
</html>

//Carauction .js  

// Prac6-CarAuction.js

import fs from "fs";

const LEDGER_FILE = "./ledger.json";

export class CarAuctionContract {
  constructor() {
    if (!fs.existsSync(LEDGER_FILE)) {
      fs.writeFileSync(LEDGER_FILE, JSON.stringify([]));
    }
  }

  async initLedger() {
    const cars = [
      { carId: "CAR1", model: "Tesla Model 3", owner: "Alice", bid: 0 },
      { carId: "CAR2", model: "BMW X5", owner: "Bob", bid: 0 }
    ];

    fs.writeFileSync(LEDGER_FILE, JSON.stringify(cars, null, 2));
    return "Ledger initialized";
  }

  async queryAllCars() {
    return JSON.parse(fs.readFileSync(LEDGER_FILE));
  }

  async queryCar(carId) {
    const cars = JSON.parse(fs.readFileSync(LEDGER_FILE));
    const car = cars.find(c => c.carId === carId);

    if (!car) throw new Error(`Car ${carId} not found`);
    return car;
  }

  async placeBid(carId, bidder, amount) {
    const cars = JSON.parse(fs.readFileSync(LEDGER_FILE));
    const car = cars.find(c => c.carId === carId);

    if (!car) throw new Error(`Car ${carId} not found`);
    if (parseInt(amount) <= car.bid)
      throw new Error(`Bid must be higher than ${car.bid}`);

    car.bid = parseInt(amount);
    car.owner = bidder;

    fs.writeFileSync(LEDGER_FILE, JSON.stringify(cars, null, 2));
    return car;
  }

  async registerCar(carId, model, owner) {
    const cars = JSON.parse(fs.readFileSync(LEDGER_FILE));
    const exists = cars.find(c => c.carId === carId);

    if (exists) throw new Error("Car ID already exists!");

    cars.push({ carId, model, owner, bid: 0 });
    fs.writeFileSync(LEDGER_FILE, JSON.stringify(cars, null, 2));

    return `Car ${carId} registered successfully.`;
  }

  async getHighestBid() {
    const cars = JSON.parse(fs.readFileSync(LEDGER_FILE));
    const topCar = cars.reduce((prev, curr) =>
      prev.bid > curr.bid ? prev : curr
    );

    return topCar;
  }
}



npm install
npm start
