const fs = require("fs");
const path = require("path");

// Absolute path to the file
const filePath = path.join(__dirname, "ratings.json");

// Sample data to write
const data = {
  testItem: {
    color: 5,
    size: 4,
    fabric: 3,
    avg: "4.00"
  }
};

// Write data to file
try {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("✅ ratings.json created and data written successfully!");
  console.log("📄 File path:", filePath);
} catch (error) {
  console.error("❌ Error writing file:", error);
}
