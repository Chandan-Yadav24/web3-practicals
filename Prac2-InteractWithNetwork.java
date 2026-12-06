package com.example.nep.prac2;

//jdoodle.com/online-java-compiler
import java.util.*;

class Transaction {

    String txID, assetID, action, user, status;

    Transaction(String txID, String assetID, String action, String user) {
        this.txID = txID;
        this.assetID = assetID;
        this.action = action;
        this.user = user;
        this.status = "PENDING";
    }
}

class BlockchainNetwork {

    Map<String, String> ledger = new HashMap<>();
    List<Transaction> history = new ArrayList<>();

    boolean endorseTransaction(Transaction tx) {
        return !tx.assetID.isEmpty() && !tx.user.isEmpty();
    }

    void submitTransaction(Transaction tx) {

        if (!endorseTransaction(tx)) {
            tx.status = "REJECTED (Endorsement failed)";

        } else if (tx.action.equals("CREATE")) {
            ledger.put(tx.assetID, tx.user);
            tx.status = "COMMITTED";

        } else if (tx.action.equals("TRANSFER")) {

            if (ledger.containsKey(tx.assetID)) {
                ledger.put(tx.assetID, tx.user);
                tx.status = "COMMITTED";
            } else {
                tx.status = "REJECTED (Asset not found)";
            }

        } else if (tx.action.equals("DELETE")) {
            ledger.remove(tx.assetID);
            tx.status = "COMMITTED";
        }

        history.add(tx);
    }

    void queryLedger() {

        System.out.println("\n--- Current Ledger State ---");

        ledger.forEach((a, o) ->
                System.out.println("Asset: " + a + " | Owner: " + o)
        );
    }

    void viewHistory() {

        System.out.println("\n--- Transaction History ---");

        for (Transaction t : history) {
            System.out.println(
                    t.txID + " | " +
                            t.action + " | " +
                            t.assetID + " | " +
                            t.user + " | " +
                            t.status
            );
        }
    }
}

public class FabricTransactionApp {

    public static void main(String[] args) {

        System.out.println(
                "=== Hyperledger Fabric Java SDK Transaction Simulation ==="
        );

        BlockchainNetwork network = new BlockchainNetwork();

        network.submitTransaction(
                new Transaction("TX001", "Asset1", "CREATE", "Alice")
        );

        network.submitTransaction(
                new Transaction("TX002", "Asset1", "TRANSFER", "Bob")
        );

        network.submitTransaction(
                new Transaction("TX003", "Asset1", "DELETE", "Admin")
        );

        network.queryLedger();
        network.viewHistory();
    }
}
