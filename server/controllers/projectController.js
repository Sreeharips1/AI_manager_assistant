const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {
    const { title, description, manager, team } = req.body;

    const project = new Project({
      title,
      description,
      manager,
      team, // 🔥 SAVE TEAM
    });

    await project.save();

    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
};
