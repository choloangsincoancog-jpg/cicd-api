const express = require("express");
const { calculateDiscount } = require("./utils/calculator");

const app = express();
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running",
    endpoints: ["/health", "/api/discount?price=200&discount=10"]
  });
});

// Health check endpoint (Used in Phase 3 CD Verification)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", version: "1.0.0" });
});

// Browser-friendly GET endpoint (e.g. /api/discount?price=200&discount=10)
app.get("/api/discount", (req, res) => {
  try {
    const price = Number(req.query.price ?? 200);
    const discount = Number(req.query.discountPercent ?? req.query.discount ?? 10);
    const finalPrice = calculateDiscount(price, discount);
    res.status(200).json({ price, discount, finalPrice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Business POST endpoint (Used by integration tests)
app.post("/api/discount", (req, res) => {
  try {
    const { price, discountPercent, discount } = req.body;
    const pct = discountPercent !== undefined ? discountPercent : discount;
    const finalPrice = calculateDiscount(price, pct);
    res.status(200).json({ finalPrice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = app;