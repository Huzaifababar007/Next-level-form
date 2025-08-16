const express = require("express");
const router = express.Router();
const FormData = require("../formModel");

router.post("/form", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const latest = await FormData.findOne().sort({ autoId: -1 });
    const autoId = latest ? latest.autoId + 1 : 1;

    const newForm = new FormData({ name, email, message, autoId });
    await newForm.save();

    res.status(201).json({ success: true, id: autoId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
