import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export function useProjectStore() {
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [allTasks, setAllTasks] = useState<any[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [requirement, setRequirement] = useState("");

  // 🔥 LOAD PROJECTS
  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${API}/api/projects`);
      console.log("PROJECT API RESPONSE:", res.data);

      const safeProjects = Array.isArray(res.data) ? res.data : [];
      setProjects(safeProjects);

      if (safeProjects.length > 0) {
        setSelectedProjectId((prev) => prev || safeProjects[0]._id);
      }
    } catch (err) {
      console.log("Project fetch error:", err);
      setProjects([]);
    }
  };

  // 🔥 LOAD TASKS BY PROJECT (MANAGER)
  const fetchTasks = async (projectId: string) => {
    try {
      if (!projectId) return;

      const res = await axios.get(`${API}/api/tasks/${projectId}`);
      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Task fetch error:", err);
      setTasks([]);
    }
  };

  // 🔥 LOAD EMPLOYEE TASKS (FIXED)
  const fetchAllTasks = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      if (!user?._id) return;

      const res = await axios.get(`${API}/api/tasks/employee/${user._id}`);

      setAllTasks(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("All task fetch error:", err);
      setAllTasks([]);
    }
  };

  // 🔥 INITIAL LOAD
  useEffect(() => {
    fetchProjects();
    fetchAllTasks();
  }, []);

  // 🔥 LOAD TASKS WHEN PROJECT CHANGES
  useEffect(() => {
    if (selectedProjectId) {
      fetchTasks(selectedProjectId);
    }
  }, [selectedProjectId]);

  // 📦 CREATE PROJECT
  const createProject = useCallback(async (title: string) => {
    try {
      const res = await axios.post(`${API}/api/projects/create`, {
        title,
        description: title,
      });

      setProjects((prev) => [...prev, res.data]);
      setSelectedProjectId(res.data._id);
    } catch (err) {
      console.log("Create project error:", err);
    }
  }, []);

  // 🤖 GENERATE TASKS (AI)
  const generateTasks = useCallback(
    async (req: string) => {
      try {
        if (!selectedProjectId || !req.trim()) return;

        await axios.post(`${API}/api/ai/generate`, {
          requirement: req,
          projectId: selectedProjectId,
        });

        await fetchTasks(selectedProjectId);
        await fetchAllTasks();
        setRequirement("");
      } catch (err) {
        console.log("AI error:", err);
      }
    },
    [selectedProjectId],
  );

  // 🔄 UPDATE TASK
  const updateTask = useCallback(
    async (taskId: string, updates: any) => {
      try {
        await axios.put(`${API}/api/tasks/update/${taskId}`, updates);

        await fetchTasks(selectedProjectId);
        await fetchAllTasks();
      } catch (err) {
        console.log("Update error:", err);
      }
    },
    [selectedProjectId],
  );

  // ❌ DELETE TASK (if backend exists)
  const deleteTask = useCallback(
    async (taskId: string) => {
      try {
        await axios.delete(`${API}/api/tasks/delete/${taskId}`);

        await fetchTasks(selectedProjectId);
        await fetchAllTasks();
      } catch (err) {
        console.log("Delete error:", err);
      }
    },
    [selectedProjectId],
  );

  return {
    projects,
    tasks,
    allTasks,
    selectedProjectId,
    selectedProject: Array.isArray(projects)
      ? projects.find((p) => p._id === selectedProjectId)
      : null,
    requirement,
    setRequirement,
    setSelectedProjectId,
    createProject,
    generateTasks,
    updateTask,
    deleteTask,
  };
}
