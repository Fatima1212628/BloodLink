const mongoose = require("mongoose");
//Use public DNS for Atlas lookup
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
