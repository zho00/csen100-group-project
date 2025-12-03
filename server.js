const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const FILE = "./data.json";

// GET data
app.get("/data", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE, "utf-8"));
  res.json(data);
});

// POST updated data
app.post("/data", (req, res) => {
  fs.writeFileSync(FILE, JSON.stringify(req.body, null, 2));
  res.json({ status: "ok" });
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
