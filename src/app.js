const express = require("express");
const { calculateDiscount } = require("./utils/calculator");

const app = express();
app.use(express.json());

function parsePositiveNumber(value) {
  if (value === undefined || value === null || value === "") {
    return NaN;
  }
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : NaN;
}

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running",
    endpoints: [
      "/health",
      "/api/discount?price=200&discount=10",
      "/api/calculate"
    ]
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

// Calculate total endpoint (POST /api/calculate with { price, quantity })
app.post("/api/calculate", (req, res) => {
  const price = parsePositiveNumber(req.body.price);
  const quantity = parsePositiveNumber(req.body.quantity);

  if (Number.isNaN(price) || Number.isNaN(quantity)) {
    return res.status(400).json({ error: "Price and quantity must be valid non-negative numbers" });
  }

  const total = price * quantity;
  res.status(200).json({ price, quantity, total });
});

module.exports = app;