import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Brain } from "lucide-react";
import { Task, TaskStatus } from "@/types/project";

interface TaskCardProps {
  task: Task;
  showActions?: boolean;
  onAccept?: (id: string) => void;
  onReject?: (id: string, reason: string) => void;
  onUpdateProgress?: (id: string, progress: number) => void;
  onComplete?: (id: string) => void;
}

const statusLabel: Record<TaskStatus, string> = {
  assigned: "Assigned",
  accepted: "Accepted", // 🔥 add
  "in-progress": "In Progress",
  completed: "Completed",
  rejected: "Rejected",
};

const statusClass: Record<TaskStatus, string> = {
  assigned: "status-assigned",
  accepted: "status-in-progress", // reuse style
  "in-progress": "status-in-progress",
  completed: "status-completed",
  rejected: "status-rejected",
};

export default function TaskCard({
  task,
  showActions = false,
  onAccept,
  onReject,
  onUpdateProgress,
  onComplete,
}: TaskCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="task-card"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-sm">{task.title}</h4>
          <p className="text-xs text-muted-foreground mt-1">
            {task.description}
          </p>
        </div>

        <span className={`status-badge ${statusClass[task.status]}`}>
          {statusLabel[task.status]}
        </span>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <User size={13} />
        <span>{task.assignedTo?.name || "Unassigned"}</span>
      </div>

      {/* Progress */}
      <div className="progress-track mb-2">
        <motion.div
          className="progress-fill-blue"
          initial={{ width: 0 }}
          animate={{ width: `${task.progress}%` }}
        />
      </div>

      <span className="text-[11px] text-muted-foreground">
        {task.progress}%
      </span>

      {/* AI reason */}
      {task.aiReason && (
        <div className="mt-3 text-xs bg-accent p-2 rounded">
          <Brain size={12} /> {task.aiReason}
        </div>
      )}

      {/* Rejected */}
      {task.status === "rejected" && task.rejectionReason && (
        <div className="mt-2 text-xs text-red-500">
          Reason: {task.rejectionReason}
        </div>
      )}

      {showActions && (
        <TaskActions
          task={task}
          onAccept={onAccept}
          onReject={onReject}
          onUpdateProgress={onUpdateProgress}
          onComplete={onComplete}
        />
      )}
    </motion.div>
  );
}

// ================= ACTIONS =================

function TaskActions({
  task,
  onAccept,
  onReject,
  onUpdateProgress,
  onComplete,
}: Omit<TaskCardProps, "showActions">) {
  const [rejectReason, setRejectReason] = useState("");

  // ✅ ASSIGNED
  if (task.status === "assigned") {
    return (
      <div className="mt-4 space-y-2">
        <div className="flex gap-2">
          <button
            className="btn-primary flex-1"
            onClick={() => onAccept?.(task._id)}
          >
            Accept
          </button>

          <button
            className="btn-danger flex-1"
            onClick={() => {
              if (!rejectReason.trim()) {
                alert("Enter rejection reason");
                return;
              }
              onReject?.(task._id, rejectReason);
            }}
          >
            Reject
          </button>
        </div>

        <input
          placeholder="Enter reason (required)"
          className="input-clean w-full"
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
        />
      </div>
    );
  }

  // ✅ ACCEPTED + IN PROGRESS
  if (task.status === "accepted" || task.status === "in-progress") {
    return (
      <div className="mt-4 space-y-3">
        <input
          type="range"
          min={0}
          max={100}
          value={task.progress}
          onChange={(e) => onUpdateProgress?.(task._id, Number(e.target.value))}
          className="w-full"
        />

        <p className="text-xs">{task.progress}%</p>

        {task.progress >= 100 && (
          <button
            className="btn-primary w-full"
            onClick={() => onComplete?.(task._id)}
          >
            Complete Task
          </button>
        )}
      </div>
    );
  }

  return null;
}
