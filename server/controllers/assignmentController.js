const Project = require("../models/Project");

exports.assignTask = async (task, projectId) => {
  try {
    const project = await Project.findById(projectId).populate("team");

    if (!project) {
      console.log("Project not found");
      return null;
    }

    if (!project.team || project.team.length === 0) {
      console.log("No team members found");
      return null;
    }

    // 🔥 SAFE FILTER (no crash)
    let employees = project.team;

    if (task?.assignedTo) {
      employees = employees.filter(
        (user) => user._id.toString() !== task.assignedTo.toString(),
      );
    }

    if (employees.length === 0) {
      console.log("No available members after filter");
      return null;
    }

    // 🔥 SORT BY WORKLOAD
    employees.sort((a, b) => (a.workload || 0) - (b.workload || 0));

    const selected = employees[0];

    // 🔥 UPDATE WORKLOAD
    selected.workload = (selected.workload || 0) + 1;
    await selected.save();

    return selected._id;
  } catch (err) {
    console.log("Assignment Error:", err);
    return null;
  }
};
