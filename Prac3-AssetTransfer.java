package com.example.nep.prac3;


import java.util.*;

class Asset {

    String assetId, owner;
    int value;

    Asset(String assetId, String owner, int value) {
        this.assetId = assetId;
        this.owner = owner;
        this.value = value;
    }
}

class Ledger {

    private Map<String, Asset> assets = new HashMap<>();

    public void createAsset(String id, String owner, int value) {

        if (assets.containsKey(id)) {
            System.out.println("Asset already exists!");
        } else {
            assets.put(id, new Asset(id, owner, value));
            System.out.println("Asset created: " + id);
        }
    }

    public void readAsset(String id) {

        Asset a = assets.get(id);

        if (a != null) {
            System.out.println(
                    "Asset ID: " + a.assetId +
                            ", Owner: " + a.owner +
                            ", Value: " + a.value
            );
        } else {
            System.out.println("Asset not found!");
        }
    }

    public void transferAsset(String id, String newOwner) {

        Asset a = assets.get(id);

        if (a != null) {
            a.owner = newOwner;
            System.out.println("Asset transferred to: " + newOwner);
        } else {
            System.out.println("Asset not found!");
        }
    }

    public void displayLedger() {

        System.out.println("\n=== Blockchain Ledger ===");

        for (Asset a : assets.values()) {
            System.out.println(
                    a.assetId + " | " + a.owner + " | " + a.value
            );
        }
    }
}

public class AssetTransferApp {

    public static void main(String[] args) {

        Ledger ledger = new Ledger();

        ledger.createAsset("asset1", "Alice", 1000);
        ledger.createAsset("asset2", "Bob", 500);

        ledger.readAsset("asset1");

        ledger.transferAsset("asset1", "Charlie");

        ledger.displayLedger();
    }
}
