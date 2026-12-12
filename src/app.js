const express = require("express");
const { calculateDiscount } = require("./utils/calculator");

const app = express();
app.use(express.json());

// Health check endpoint (Used in Phase 3 CD Verification)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", version: "1.0.0" });
});

// Business endpoint
app.post("/api/discount", (req, res) => {
  try {
    const { price, discount } = req.body;
    const finalPrice = calculateDiscount(price, discount);
    res.status(200).json({ originalPrice: price, finalPrice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;