package com.example.nep.prac4;


import java.util.*;

class Member {

    String memberId, name;
    int rewardPoints = 0;

    Member(String id, String name) {
        this.memberId = id;
        this.name = name;
    }
}

class Transaction {

    String txId, memberId, type;
    int points;
    Date timestamp;

    Transaction(String txId, String id, String type, int points) {
        this.txId = txId;
        this.memberId = id;
        this.type = type;
        this.points = points;
        this.timestamp = new Date();
    }

    public String toString() {
        return txId + " | " + memberId + " | " + type +
                " | " + points + " pts | " + timestamp;
    }
}

class RewardLedger {

    Map<String, Member> members = new HashMap<>();
    List<Transaction> transactions = new ArrayList<>();

    public void registerMember(String id, String name) {

        if (members.containsKey(id)) {
            System.out.println("Member already exists!");
        } else {
            members.put(id, new Member(id, name));
            System.out.println("Registered new member: " + name);
        }
    }

    public void earnPoints(String id, int points) {

        Member m = members.get(id);

        if (m != null && points > 0) {
            m.rewardPoints += points;

            transactions.add(
                    new Transaction(UUID.randomUUID().toString(),
                            id, "EARN", points)
            );

            System.out.println(m.name + " earned " + points + " points!");
        } else {
            System.out.println("Member not found or invalid points!");
        }
    }

    public void redeemPoints(String id, int points) {

        Member m = members.get(id);

        if (m == null) {
            System.out.println("Member not found!");

        } else if (points <= 0) {
            System.out.println("Invalid points!");

        } else if (m.rewardPoints >= points) {
            m.rewardPoints -= points;

            transactions.add(
                    new Transaction(UUID.randomUUID().toString(),
                            id, "REDEEM", points)
            );

            System.out.println(m.name + " redeemed " + points + " points!");

        } else {
            System.out.println("Not enough points!");
        }
    }

    public void displayLedger() {

        System.out.println("\n=== Blockchain Ledger ===");

        for (Transaction t : transactions) {
            System.out.println(t);
        }
    }

    public void displayMembers() {

        System.out.println("\n=== Member Status ===");

        for (Member m : members.values()) {
            System.out.println(
                    m.memberId + " | " + m.name +
                            " | Points: " + m.rewardPoints
            );
        }
    }
}

public class FitnessClubRewards {

    public static void main(String[] args) {

        RewardLedger ledger = new RewardLedger();

        ledger.registerMember("M001", "Alice");
        ledger.registerMember("M002", "Bob");

        ledger.earnPoints("M001", 50);
        ledger.earnPoints("M002", 30);

        ledger.redeemPoints("M001", 20);

        ledger.earnPoints("M001", 15);

        ledger.displayMembers();
        ledger.displayLedger();
    }
}

