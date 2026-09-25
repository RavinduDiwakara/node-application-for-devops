const mongoose = require("mongoose");
const dns = require("dns");

// Fix for Node.js SRV record DNS resolution (ECONNREFUSED) on Windows/certain networks
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
  // Use default system DNS if setServers is not supported
}

mongoose.set("strictQuery", false);

require("dotenv").config();

const uri = process.env.MONGO_DB_URL;

const connectDB = async () => {
  if (!uri || uri.includes("YOUR_PASSWORD")) {
    console.warn("\n⚠️  [WARNING] MONGO_DB_URL in .env contains placeholder credentials ('YOUR_PASSWORD') or is not set.");
    console.warn("Please replace 'YOUR_PASSWORD' in your .env file with your actual MongoDB password.\n");
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connection established successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message || error);
  }
};

module.exports = connectDB;