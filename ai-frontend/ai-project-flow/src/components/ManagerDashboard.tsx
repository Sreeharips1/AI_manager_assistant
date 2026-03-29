import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Sparkles, ChevronDown, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import WorkflowVisualization from "./WorkflowVisualization";
import TaskCard from "./TaskCard";
import { Project, Task } from "@/types/project";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const API = import.meta.env.VITE_API_URL;

interface ManagerDashboardProps {
  projects: Project[];
  tasks: Task[];
  allTasks: Task[];
  selectedProjectId: string;
  requirement: string;
  onSetRequirement: (val: string) => void;
  onSelectProject: (id: string) => void;
  onCreateProject: (title: string) => void;
  onGenerateTasks: (req: string) => void;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
}

export default function ManagerDashboard(props: ManagerDashboardProps) {
  const {
    projects,
    tasks,
    allTasks,
    selectedProjectId,
    requirement,
    onSetRequirement,
    onSelectProject,
    onCreateProject,
    onGenerateTasks,
  } = props;

  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<string[]>([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (selectedProjectId) fetchProjectTeam();
  }, [selectedProjectId]);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/api/users/employees`);
    setEmployees(res.data);
  };

  const fetchProjectTeam = async () => {
    const res = await axios.get(`${API}/api/projects/${selectedProjectId}`);
    setSelectedTeam(res.data.team?.map((t: any) => t._id) || []);
  };

  const saveTeam = async () => {
    await axios.put(`${API}/api/projects/team/${selectedProjectId}`, {
      team: selectedTeam,
    });
  };

  const handleCreateProject = () => {
    if (!newProjectTitle.trim()) return;
    onCreateProject(newProjectTitle);
    setNewProjectTitle("");
  };

  const handleGenerate = () => {
    if (!requirement.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      onGenerateTasks(requirement);
      setIsGenerating(false);
    }, 1000);
  };

  const stats = {
    total: tasks.length,
    assigned: tasks.filter((t) => t.status === "assigned").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return (
    <div className="flex gap-6">
      <div className="flex-1 space-y-6">
        {/* 🔥 TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* CREATE PROJECT */}
          <div className="section-card p-4 h-full flex flex-col justify-between">
            <label className="text-[11px] font-medium text-muted-foreground uppercase">
              Create Project
            </label>

            <div className="flex items-center gap-2 mt-2 w-full">
              <input
                className="input-clean flex-1 h-10 text-sm w-full"
                placeholder="Enter project name..."
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
              />

              <button
                className="h-10 w-10 rounded-lg bg-primary text-white flex items-center justify-center hover:opacity-90 transition"
                onClick={handleCreateProject}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* ACTIVE PROJECT */}
          <div className="section-card p-4 h-full flex flex-col justify-between">
            <label className="text-[11px] font-medium text-muted-foreground uppercase">
              Active Project
            </label>

            <div className="relative mt-3">
              <select
                className="input-clean w-full h-10 pr-8 text-sm"
                value={selectedProjectId}
                onChange={(e) => onSelectProject(e.target.value)}
              >
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.title}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {/* STATS (FIXED ALIGNMENT) */}
          <div className="section-card p-4 grid grid-cols-4 gap-2 text-center items-center">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-semibold">{stats.total}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Total</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-semibold">{stats.assigned}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Assigned</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-semibold">{stats.inProgress}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Active</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <p className="text-lg font-semibold">{stats.completed}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Done</p>
            </div>
          </div>

          {/* TEAM */}
          <div className="section-card p-4 h-full flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold flex items-center gap-1">
                <Users size={14} /> Team
              </h3>

              <button
                className="text-xs px-2 py-1 bg-primary text-white rounded-md"
                onClick={saveTeam}
              >
                Save
              </button>
            </div>

            <div className="space-y-2 max-h-32 overflow-y-auto text-sm">
              {employees.map((emp) => (
                <label key={emp._id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedTeam.includes(emp._id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTeam([...selectedTeam, emp._id]);
                      } else {
                        setSelectedTeam(
                          selectedTeam.filter((id) => id !== emp._id),
                        );
                      }
                    }}
                  />
                  {emp.name}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* WORKFLOW */}
        <WorkflowVisualization tasks={tasks} />

        {/* AI INPUT */}
        <div className="section-card p-4 flex items-center gap-2">
          <input
            className="input-clean flex-1 h-10 text-sm"
            placeholder="Describe project requirement..."
            value={requirement}
            onChange={(e) => onSetRequirement(e.target.value)}
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            className="h-10 px-4 bg-primary text-white rounded-lg flex items-center gap-2"
            onClick={handleGenerate}
          >
            {isGenerating ? "..." : <Sparkles size={14} />}
            Generate
          </motion.button>
        </div>

        {/* TASKS */}
        <div className="grid md:grid-cols-2 gap-4">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div key={task._id}>
                <TaskCard task={task} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* EDIT MODAL */}
        <Dialog open={!!editingTask} onOpenChange={() => setEditingTask(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
