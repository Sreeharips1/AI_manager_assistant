const express = require("express");
const router = express.Router();
const User = require("../models/User");

// 🔥 GET ALL EMPLOYEES
router.get("/employees", async (req, res) => {
  const employees = await User.find({ role: "employee" });
  res.json(employees);
});

module.exports = router;
