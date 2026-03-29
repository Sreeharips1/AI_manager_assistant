import { motion } from "framer-motion";
import { Zap, Brain, UserCheck, Loader2, CheckCircle2 } from "lucide-react";
import { Task } from "@/types/project";

interface WorkflowVisualizationProps {
  tasks: Task[];
}

const steps = [
  { key: "requirement", label: "Requirement", icon: Zap },
  { key: "generation", label: "AI Generation", icon: Brain },
  { key: "assignment", label: "Assignment", icon: UserCheck },
  { key: "in-progress", label: "In Progress", icon: Loader2 },
  { key: "completed", label: "Completed", icon: CheckCircle2 },
];

function getWorkflowProgress(tasks: Task[]): number {
  if (!tasks || tasks.length === 0) return 0;

  const completed = tasks.filter((t) => t.status === "completed").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const assigned = tasks.filter((t) => t.status === "assigned").length;

  if (completed === tasks.length) return 4;
  if (inProgress > 0) return 3;
  if (assigned > 0 || completed > 0) return 2;
  return 1;
}

export default function WorkflowVisualization({
  tasks,
}: WorkflowVisualizationProps) {
  const activeStep = getWorkflowProgress(tasks);

  return (
    <div className="section-card">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
        Workflow Progress
      </h3>

      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isCompleted = i < activeStep;
          const isActive = i === activeStep;

          return (
            <div
              key={step.key}
              className="flex items-center gap-2 flex-1 min-w-0"
            >
              {/* NODE */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col items-center gap-2 flex-1 min-w-[80px] ${
                  isCompleted
                    ? "workflow-node workflow-node-completed"
                    : isActive
                      ? "workflow-node workflow-node-active"
                      : "workflow-node"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-500 ${
                    isCompleted
                      ? "bg-primary text-primary-foreground"
                      : isActive
                        ? "bg-primary/20 text-primary animate-pulse"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon size={18} />
                </div>

                <span className="text-xs font-medium text-center leading-tight">
                  {step.label}
                </span>
              </motion.div>

              {/* CONNECTOR */}
              {i < steps.length - 1 && (
                <div className="flex-shrink-0 w-8 flex items-center justify-center">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: i * 0.15, duration: 0.4 }}
                    className={`h-0.5 w-full rounded transition-all duration-500 ${
                      isCompleted ? "bg-primary" : "bg-border"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
