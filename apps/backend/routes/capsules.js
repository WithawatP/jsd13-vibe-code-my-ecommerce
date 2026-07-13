const express = require("express");
const router = express.Router();
const Capsule = require("../models/Capsule");

router.get("/", async (req, res) => {
  try {
    const capsules = await Capsule.find({ is_active: true }).populate("products");
    res.json(capsules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const capsule = await Capsule.findById(req.params.id).populate("products");
    if (!capsule) return res.status(404).json({ error: "Capsule not found" });
    res.json(capsule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const capsule = await Capsule.create(req.body);
    res.status(201).json(capsule);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
