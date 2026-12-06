package com.example.nep.prac1;

//jdoodle.com/online-java-compiler
import java.util.*;

class Block {
    int index;
    String data;
    String prevHash;
    String hash;
    String timestamp;

    Block(int index, String data, String prevHash) {
        this.index = index;
        this.data = data;
        this.prevHash = prevHash;
        this.timestamp = new Date().toString();

        this.hash = Integer.toString(
                (data + prevHash + index + timestamp).hashCode()
        );
    }
}

class Ledger {
    List<Block> chain = new ArrayList<>();

    public void addBlock(String data) {
        String prevHash = chain.isEmpty()
                ? "0"
                : chain.get(chain.size() - 1).hash;

        Block block = new Block(chain.size(), data, prevHash);
        chain.add(block);
    }

    public void printChain() {
        for (Block b : chain) {
            System.out.println(
                    "Block " + b.index +
                            " [Data: " + b.data +
                            ", Hash: " + b.hash +
                            ", Time: " + b.timestamp + "]"
            );
        }
    }
}

public class FabricJavaSimulation {

    public static void main(String[] args) {

        System.out.println(
                "=== Hyperledger Fabric Java SDK Simulation ==="
        );

        Ledger ledger = new Ledger();

        ledger.addBlock("Genesis Block: Network Initialized");
        ledger.addBlock("Peer1 endorses transaction: Add asset A");
        ledger.addBlock("Peer2 endorses transaction: Transfer asset A");
        ledger.addBlock("Peer3 commits transaction: Ledger Updated");

        System.out.println("\nBlockchain Ledger State:");

        ledger.printChain();
    }
}
