require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB (runs both locally and on Vercel serverless)
connectDB();

// Needed on hosts like Vercel/Render, so rate limiting sees the real visitor address
app.set("trust proxy", 1);

// CLIENT_URL can hold several addresses separated by commas
const allowedOrigins = (process.env.CLIENT_URL || "").split(",").map((u) => u.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/", (req, res) => res.send("Blood Link API is running"));

app.use("/api/donors", require("./routes/donorRoutes"));
app.use("/api/requests", require("./routes/requestRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Catches any error thrown inside routes
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.name === "ValidationError" ? 400 : 500;
  res.status(status).json({ message: err.message });
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;