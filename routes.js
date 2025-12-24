const express = require("express");
const Item = require("../models/Item");
const router = express.Router();

/**
 * GET /items
 * Récupérer tous les items
 */
router.get("/", async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.json(items);
});

/**
 * GET /items/user/:user
 * Récupérer les items d’un utilisateur
 */
router.get("/user/:user", async (req, res) => {
  const items = await Item.find({ user: req.params.user })
    .sort({ createdAt: -1 });
  res.json(items);
});

/**
 * POST /items
 * Ajouter un produit
 */
router.post("/", async (req, res) => {
  const item = await Item.create(req.body);
  res.json(item);
});

/**
 * PUT /items/:id
 * Cocher / modifier
 */
router.put("/:id", async (req, res) => {
  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/**
 * DELETE /items/:id
 * Supprimer
 */
router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
