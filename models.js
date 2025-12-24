const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  user: { type: String, required: true },
  nom: { type: String, required: true },
  quantite: { type: Number, default: 1 },
  coche: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Item", itemSchema);
