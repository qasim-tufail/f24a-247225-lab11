import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();
const meals = client.db("messhall").collection("meals");

await meals.deleteMany({});
await meals.insertMany([
  { name: "Hina", plates: 1 },
  { name: "Omar", plates: 2 },
  { name: "Sana", plates: 1 }
]);

console.log("Seeded");
await client.close();