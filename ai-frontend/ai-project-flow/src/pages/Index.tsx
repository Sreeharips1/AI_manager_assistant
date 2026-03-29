import { motion } from "framer-motion";
import { Bot, LogOut } from "lucide-react";
import ManagerDashboard from "@/components/ManagerDashboard";
import EmployeeDashboard from "@/components/EmployeeDashboard";
import { useProjectStore } from "@/hooks/useProjectStore";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

export default function Index() {
  const { user, logout, setUser } = useAuth(); // 🔥 add setUser
  const store = useProjectStore();

  // 🔥 RESTORE USER AFTER REFRESH
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && !user) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) return null;

  const isManager = user.role === "manager";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
        <div className="container flex items-center justify-between h-14 px-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Bot size={18} className="text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm tracking-tight">
              AI Project Manager
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium">{user.name}</p>
              <p className="text-[10px] text-muted-foreground capitalize">
                {user.role}
              </p>
            </div>
            <span
              className={`status-badge ${
                isManager ? "status-completed" : "status-in-progress"
              }`}
            >
              {isManager ? "Manager" : "Employee"}
            </span>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={logout}
              className="p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container max-w-6xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-6"
        >
          <h1 className="text-xl font-bold tracking-tight">
            {isManager ? "Manager Dashboard" : "Employee Dashboard"}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isManager
              ? "Create projects, generate tasks with AI, and track progress."
              : `Welcome back, ${user.name}. Here are your assigned projects.`}
          </p>
        </motion.div>

        {isManager ? (
          <ManagerDashboard
            projects={store.projects}
            tasks={store.tasks}
            allTasks={store.allTasks}
            selectedProjectId={store.selectedProjectId}
            requirement={store.requirement}
            onSetRequirement={store.setRequirement}
            onSelectProject={store.setSelectedProjectId}
            onCreateProject={store.createProject}
            onGenerateTasks={store.generateTasks}
            onUpdateTask={store.updateTask}
            onDeleteTask={store.deleteTask}
          />
        ) : (
          <EmployeeDashboard
            tasks={store.allTasks}
            projects={store.projects}
            employeeName={user.name}
            employeeId={user._id}
            onUpdateTask={store.updateTask}
          />
        )}
      </main>
    </div>
  );
}
