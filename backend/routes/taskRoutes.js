const express = require("express");

const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ user: req.user });

  res.json(tasks);
});

router.post("/", auth, async (req, res) => {
  const newTask = new Task({
    title: req.body.title,
    user: req.user
  });

  const task = await newTask.save();

  res.json(task);
});

router.put("/:id", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  task.completed = !task.completed;

  await task.save();

  res.json(task);
});

router.delete("/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task deleted"
  });
});

module.exports = router;