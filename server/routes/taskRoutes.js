const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

const {
  createTask,
  getTasksByProject,
  updateTask,
  getTasksByEmployee,
} = require("../controllers/taskController");

// ✅ GET ALL TASKS (🔥 ADD THIS FIRST)
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo", "name email");
    res.json(tasks);
  } catch (err) {
    console.log("GET ALL TASK ERROR:", err);
    res.status(500).json(err);
  }
});

// ✅ CREATE TASK
router.post("/create", createTask);

// ✅ GET TASKS BY EMPLOYEE
router.get("/employee/:id", getTasksByEmployee);

// ✅ GET TASKS BY PROJECT
router.get("/:projectId", getTasksByProject);

// ✅ UPDATE TASK
router.put("/update/:id", updateTask);

module.exports = router;
