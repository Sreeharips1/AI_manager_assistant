const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

const {
  createProject,
  getProjects,
} = require("../controllers/projectController");

// ✅ CREATE
router.post("/create", createProject);

// ✅ GET ALL
router.get("/", getProjects);

// 🔥🔥 VERY IMPORTANT: TEAM ROUTE FIRST
router.put("/team/:projectId", async (req, res) => {
  try {
    const { team } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.projectId,
      { team },
      { new: true },
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.log("TEAM UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET SINGLE PROJECT (MUST BE LAST)
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate("team");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.log("GET PROJECT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
