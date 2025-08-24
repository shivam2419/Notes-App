// routes/notes.js
const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// CREATE
router.post("/", async (req, res) => {
  try {
    const note = new Note({ text: req.body.text });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});
// GET note by ID
router.get("/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).send("Note not found");
    res.json(note);
  } catch {
    res.status(400).send("Invalid ID");
  }
});
// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, { text: req.body.text }, { new: true });
    if (!note) return res.status(404).send("Note not found");
    res.json(note);
  } catch {
    res.status(400).send("Invalid ID");
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).send("Note not found");
    res.send("Note deleted");
  } catch {
    res.status(400).send("Invalid ID");
  }
});

module.exports = router;
