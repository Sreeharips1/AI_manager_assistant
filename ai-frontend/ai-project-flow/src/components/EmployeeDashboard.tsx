import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ClipboardList,
  FolderOpen,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import TaskCard from "./TaskCard";
import { Task, Project } from "@/types/project";

interface EmployeeDashboardProps {
  tasks: Task[];
  projects: Project[];
  employeeName: string;
  employeeId: string; // 🔥 ADD THIS
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
}

export default function EmployeeDashboard({
  tasks,
  projects,
  employeeName,
  employeeId,
  onUpdateTask,
}: EmployeeDashboardProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  // ✅ FIX: filter using ID
  const myTasks = tasks.filter((t) => t.assignedTo?._id === employeeId);

  const myProjectIds = [...new Set(myTasks.map((t) => t.projectId))];

  const myProjects = projects.filter((p) => myProjectIds.includes(p._id));

  const selectedProjectTasks = selectedProjectId
    ? myTasks.filter((t) => t.projectId === selectedProjectId)
    : [];

  const getProjectStats = (projectId: string) => {
    const pTasks = myTasks.filter((t) => t.projectId === projectId);

    return {
      total: pTasks.length,
      assigned: pTasks.filter((t) => t.status === "assigned").length,
      inProgress: pTasks.filter((t) => t.status === "in-progress").length,
      completed: pTasks.filter((t) => t.status === "completed").length,
    };
  };

  // 🔥 ACTIONS
  const handleAccept = (id: string) =>
    onUpdateTask(id, { status: "accepted", progress: 0 });

  const handleReject = (id: string, reason: string) =>
    onUpdateTask(id, {
      status: "rejected",
      rejectionReason: reason,
    });

  const handleUpdateProgress = (id: string, progress: number) =>
    onUpdateTask(id, {
      status: "in-progress",
      progress,
    });

  const handleComplete = (id: string) =>
    onUpdateTask(id, {
      status: "completed",
      progress: 100,
    });

  // ================= PROJECT VIEW =================
  if (selectedProjectId) {
    const project = projects.find((p) => p._id === selectedProjectId);

    return (
      <div className="space-y-6">
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setSelectedProjectId(null)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} />
          Back to Projects
        </motion.button>

        <h3 className="text-sm font-semibold text-muted-foreground uppercase">
          {project?.title} — Tasks ({selectedProjectTasks.length})
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <AnimatePresence>
            {selectedProjectTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                showActions
                onAccept={handleAccept}
                onReject={handleReject}
                onUpdateProgress={handleUpdateProgress}
                onComplete={handleComplete}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // ================= PROJECT LIST =================
  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase">
        My Projects ({myProjects.length})
      </h3>

      <div className="grid md:grid-cols-2 gap-4">
        <AnimatePresence>
          {myProjects.map((project) => {
            const stats = getProjectStats(project._id);

            return (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="task-card cursor-pointer"
                onClick={() => setSelectedProjectId(project._id)}
              >
                <div className="flex justify-between mb-2">
                  <h4 className="font-semibold text-sm">{project.title}</h4>
                  <ChevronRight size={16} />
                </div>

                <div className="grid grid-cols-4 text-center mt-3">
                  <div>
                    <p className="font-semibold">{stats.total}</p>
                    <p className="text-xs">Total</p>
                  </div>
                  <div>
                    <p>{stats.assigned}</p>
                    <p className="text-xs">New</p>
                  </div>
                  <div>
                    <p>{stats.inProgress}</p>
                    <p className="text-xs">Active</p>
                  </div>
                  <div>
                    <p>{stats.completed}</p>
                    <p className="text-xs">Done</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
