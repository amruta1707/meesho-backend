const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
const ratingsFilePath = path.join(__dirname, "ratings.json");

app.use(cors());
app.use(bodyParser.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

function readRatings() {
  if (!fs.existsSync(ratingsFilePath)) return {};
  try {
    const data = fs.readFileSync(ratingsFilePath, "utf8");
    return JSON.parse(data || "{}");
  } catch(err) {
    console.error("Error reading ratings.json:", err);
    return {};
  }
}

function writeRatings(data) {
  try {
    fs.writeFileSync(ratingsFilePath, JSON.stringify(data, null, 2));
    console.log("Ratings saved.");
  } catch(err) {
    console.error("Error writing ratings.json:", err);
    throw err;
  }
}

app.get("/ratings", (req, res) => {
  const ratings = readRatings();
  res.json(ratings);
});

app.post("/ratings", (req, res) => {
  const newRatings = req.body;
  if (!newRatings || typeof newRatings !== "object") {
    return res.status(400).json({ error: "No valid data provided" });
  }
  const currentRatings = readRatings();
  const updated = { ...currentRatings, ...newRatings };
  try {
    writeRatings(updated);
    res.json({ message: "Ratings saved successfully" });
  } catch(err) {
    res.status(500).json({ error: "Failed to save ratings" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
