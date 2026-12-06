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