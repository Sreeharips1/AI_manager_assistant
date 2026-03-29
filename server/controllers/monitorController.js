const Task = require("../models/Task");
const User = require("../models/User");

exports.checkTasks = async () => {
  const tasks = await Task.find({ status: "pending" });

  const now = new Date();

  for (let task of tasks) {
    const timeDiff = now - new Date(task.createdAt);

    const hours = timeDiff / (1000 * 60 * 60);

    // 🚨 If no progress after 24 hours
    if (hours > 24 && task.progress === 0) {
      console.log("Task delayed:", task.title);

      // 🔁 Reassign
      const employees = await User.find({ role: "employee" });
      employees.sort((a, b) => a.workload - b.workload);

      const newUser = employees[0];

      task.assignedTo = newUser._id;
      await task.save();

      console.log("Reassigned to:", newUser.name);
    }
  }
};
