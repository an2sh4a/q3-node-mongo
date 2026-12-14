const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Node.js application is running!");
});

app.get("/db", async (req, res) => {
    try {
        const client = new MongoClient("mongodb://mongo:27017");
        await client.connect();
        await client.db("q3database").command({ ping: 1 });
        await client.close();
        res.send("MongoDB connected successfully!");
    } catch (error) {
        res.status(500).send("MongoDB connection failed");
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});