
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
    await client.connect();
    console.log("MongoDB Connected!");

    const db = client.db("studentDB");
    const students = db.collection("students");

    // Home route
    app.get("/", (req, res) => {
        res.send("MongoDB Server Running");
    });

    // 1. Insert 5 students
    app.get("/insert", async (req, res) => {
        const result = await students.insertMany([
            {name: "NIHARIKA", age: 19, course: "CSE"},
            {name: "NISHI", age: 21, course: "CSE"},
            {name: "RIYA", age: 22, course: "CSE DS"},
            {name: "LUV", age: 20, course: "AIML"},
            {name: "MONEY", age: 23, course: "BTech"}
        ]);
        res.json(result);
    });

    // 2. Find students older than 20
    app.get("/older", async (req, res) => {
        const result = await students.find({
            age: {$gt: 20}
        }).toArray();
        res.json(result);
    });

    // 3. Update age using $set
    app.get("/update", async (req, res) => {
        const result = await students.updateOne(
            {name: "NISHI"},
            {$set: {age: 22}}
        );
        res.json(result);
    });

    // 4. Delete one student
    app.get("/delete", async (req, res) => {
        const result = await students.deleteOne(
            {name: "MONEY"}
        );
        res.json(result);
    });

    // Display all students
    app.get("/students", async (req, res) => {
        const result = await students.find().toArray();
        res.json(result);
    });

    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}

main().catch(console.error);
