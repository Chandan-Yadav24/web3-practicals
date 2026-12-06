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