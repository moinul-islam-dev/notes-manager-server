import express from "express";
import "dotenv/config";
import { MongoClient, ObjectId } from "mongodb";
import cors from "cors";
import { createRemoteJWKSet, jwtVerify } from "jose";

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;



app.get("/", (req, res) => {
  res.send("Hello World from PH..");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
