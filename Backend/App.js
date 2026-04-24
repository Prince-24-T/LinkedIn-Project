import dotenv from "dotenv";
dotenv.config();
import db from "./config/db.js";
import express from "express";
import sequelize from "sequelize";

const app = express();
app.use(express.json());

db.connect((err) => {
  if (err) {
    console.log("❌ DB Connection Failed:", err.message);
  } else {
    console.log("✅ MySQL Connected");
  }
});
app.get("/", (req, res) => {
  res.send("Server + DB working 🚀");
});

app.listen(process.env.PORT, () => {
  console.log(`backend start on ${process.env.PORT} server`);
});
