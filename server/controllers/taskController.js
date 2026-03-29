const Task = require("../models/Task");
const User = require("../models/User");
const { assignTask } = require("./assignmentController");
const { sendMail } = require("../utils/mailer");

// ✅ CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ GET TASKS FOR EMPLOYEE
exports.getTasksByEmployee = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.params.id }).populate(
      "assignedTo",
      "name email",
    );

    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ GET TASKS BY PROJECT
exports.getTasksByProject = async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId }).populate(
      "assignedTo",
      "name email",
    );

    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ UPDATE TASK (FINAL LOGIC)
exports.updateTask = async (req, res) => {
  try {
    const { progress, status, rejectionReason, assignedTo } = req.body;

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // 🔴 REJECT FLOW (Employee rejects)
    if (status === "rejected") {
      task.rejectionReason = rejectionReason || "";

      // 🔥 Reassign task (within project team)
      const newUserId = await assignTask(task, task.projectId);
      task.assignedTo = newUserId;

      // 🔥 Notify manager (temporary static)
      await sendMail(
        "manager@gmail.com",
        "Task Rejected",
        `Task "${task.title}" was rejected.\nReason: ${task.rejectionReason}`,
      );

      // 🔥 Notify new employee
      const newEmployee = await User.findById(newUserId);
      if (newEmployee?.email) {
        await sendMail(
          newEmployee.email,
          "New Task Assigned",
          `You have been assigned task: ${task.title}`,
        );
      }

      task.status = "assigned";
      task.progress = 0;
    }

    // 🟡 MANAGER REASSIGN (dropdown change)
    else if (assignedTo) {
      task.assignedTo = assignedTo;
      task.status = "assigned";
    }

    // 🟢 NORMAL FLOW (accept / progress / complete)
    else {
      task.status = status;
      task.progress = progress;

      // Optional: notify completion
      if (status === "completed") {
        await sendMail(
          "manager@gmail.com",
          "Task Completed",
          `Task "${task.title}" has been completed.`,
        );
      }
    }

    await task.save();

    res.json(task);
  } catch (err) {
    console.log("Update Error:", err);
    res.status(500).json(err);
  }
};
