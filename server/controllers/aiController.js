const Groq = require("groq-sdk");
require("dotenv").config();

const Task = require("../models/Task");
const User = require("../models/User");
const { assignTask } = require("./assignmentController");
const { sendMail } = require("../utils/mailer");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.generateTasks = async (req, res) => {
  try {
    const { requirement, projectId } = req.body;

    if (!requirement) {
      return res.status(400).json({ error: "Requirement is required" });
    }

    if (!projectId) {
      return res.status(400).json({ error: "Project ID is required" });
    }

    // 🧠 STRONG PROMPT
    const prompt = `
You are an AI Software Project Manager.

Analyze this requirement:
"${requirement}"

STRICT RULES:
- MUST generate at least 5 tasks
- DO NOT return empty tasks
- Each task must be clear and actionable
- Return ONLY valid JSON

Format:

{
  "tasks": [
    {
      "title": "string",
      "description": "string",
      "days": number
    }
  ],
  "techStack": [
    {
      "name": "string",
      "reason": "string"
    }
  ]
}
`;

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
    });

    const output = response.choices[0].message.content;

    // 🧹 CLEAN OUTPUT
    const jsonStart = output.indexOf("{");
    const jsonEnd = output.lastIndexOf("}") + 1;
    const jsonString = output.substring(jsonStart, jsonEnd);

    const cleaned = jsonString
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .replace(/\*\*/g, "")
      .replace(/\n/g, "")
      .trim();

    let parsed;

    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      console.log("RAW AI OUTPUT:\n", output);
      console.log("CLEANED:\n", cleaned);
      console.log("JSON ERROR:", e);
      return res.status(500).json({ error: "Invalid AI Response format" });
    }

    console.log("AI TASKS:", parsed.tasks);

    // 🔥 FALLBACK TASKS (VERY IMPORTANT)
    if (!parsed.tasks || parsed.tasks.length === 0) {
      console.log("⚠ AI returned empty tasks → using fallback");

      parsed.tasks = [
        {
          title: "Requirement Analysis",
          description: requirement,
          days: 2,
        },
        {
          title: "UI Development",
          description: "Build frontend using React",
          days: 4,
        },
        {
          title: "Backend Development",
          description: "Setup APIs with Node.js",
          days: 5,
        },
        {
          title: "Integration",
          description: "Connect frontend and backend",
          days: 3,
        },
        {
          title: "Deployment",
          description: "Deploy using AWS",
          days: 2,
        },
      ];
    }

    const savedTasks = [];

    for (let t of parsed.tasks) {
      let assignedUser = await assignTask(t, projectId);

      console.log("Assigned User:", assignedUser);

      const task = new Task({
        title: t.title,
        description: t.description,
        projectId: projectId,
        assignedTo: assignedUser || null, // ✅ NEVER skip task
        status: "assigned",
        progress: 0,
        rejectionReason: "",
        deadline: new Date(Date.now() + (t.days || 1) * 24 * 60 * 60 * 1000),
      });

      await task.save();
      savedTasks.push(task);

      // 📧 EMAIL (only if assigned)
      if (assignedUser) {
        try {
          const employee = await User.findById(assignedUser);

          if (employee?.email) {
            await sendMail(
              employee.email,
              "Task Assigned",
              `You have been assigned task: ${t.title}`,
            );
          }
        } catch (mailErr) {
          console.log("Mail error:", mailErr.message);
        }
      }
    }

    console.log("✅ SAVED TASK COUNT:", savedTasks.length);

    res.json({
      tasks: savedTasks,
      techStack: parsed.techStack || [],
    });
  } catch (err) {
    console.log("AI ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
