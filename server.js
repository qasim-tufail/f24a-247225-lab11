import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const ROLL = "F24-A-247225";
const PRICE = 155;

const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();
const meals = client.db("messhall").collection("meals");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/meals", async function (req, res) {
  const list = await meals.find().toArray();

  let plates = 0;
  for (let i = 0; i < list.length; i++) {
    plates = plates + list[i].plates;
  }

  res.json({ roll: ROLL, price: PRICE, plates: plates, money: plates * PRICE, meals: list });
});

app.post("/meals", async function (req, res) {
  await meals.insertOne({ name: req.body.name, plates: req.body.plates });
  res.status(201).json({ roll: ROLL, name: req.body.name, plates: req.body.plates });
});

app.listen(3000, function () {
  console.log("Server on http://localhost:3000");
});