const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.json");

// Read data
function readData() {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

// Write data
function writeData(newData) {
  fs.writeFileSync(filePath, JSON.stringify(newData, null, 2), "utf-8");
  console.log("Data saved!");
}

// Example usage:
const data = readData();
console.log("Current data:", data);

// Add a new interest
data.push({ id: Date.now(), name: "Art", clubs: [] });
writeData(data);
