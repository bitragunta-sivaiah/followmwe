"use client";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, Circle, Play, SkipForward, Trash2, Edit2 } from "lucide-react";
import type { Task, TaskStatus } from "@/types";
import { useAppStore } from "@/store/useAppStore";

const CATEGORY_COLORS: Record<string, string> = {
  work:     "#60a5fa",
  health:   "#4ade80",
  personal: "#f472b6",
  learning: "#a78bfa",
  social:   "#fbbf24",
  finance:  "#34d399",
  creative: "#fb923c",
};

const STATUS_ICONS: Record<TaskStatus, React.ElementType> = {
  todo:        Circle,
  "in-progress": Play,
  done:        CheckCircle2,
  skipped:     SkipForward,
};

const PRIORITY_DOT: Record<string, string> = {
  low:      "#6ee7b7",
  medium:   "#fcd34d",
  high:     "#fb923c",
  critical: "#f87171",
};

interface Props {
  task: Task;
  onEdit?: () => void;
}

export default function TaskCard({ task, onEdit }: Props) {
  const updateTask = useAppStore((s) => s.updateTask);
  const deleteTask = useAppStore((s) => s.deleteTask);

  const StatusIcon = STATUS_ICONS[task.status];
  const catColor = CATEGORY_COLORS[task.category] || "var(--accent)";

  const cycleStatus = () => {
    const next: Record<TaskStatus, TaskStatus> = {
      todo: "in-progress",
      "in-progress": "done",
      done: "skipped",
      skipped: "todo",
    };
    updateTask(task.id, { status: next[task.status] });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="card group relative overflow-hidden"
      style={{ padding: "0.875rem 1rem" }}
    >
      {/* Category accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
        style={{ background: catColor }}
      />

      <div className="flex items-start gap-3 pl-2">
        {/* Status toggle */}
        <button
          onClick={cycleStatus}
          className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110"
        >
          <StatusIcon
            size={20}
            strokeWidth={1.8}
            style={{
              color: task.status === "done" ? "var(--accent)"
                   : task.status === "in-progress" ? "#fbbf24"
                   : "var(--text-muted)",
            }}
          />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {task.emoji && <span className="text-base leading-none">{task.emoji}</span>}
            <span
              className={`text-sm font-medium leading-snug truncate ${task.status === "done" ? "line-through opacity-50" : ""}`}
              style={{ color: "var(--text-primary)" }}
            >
              {task.title}
            </span>
            {/* Priority dot */}
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: PRIORITY_DOT[task.priority] }}
              title={task.priority}
            />
          </div>

          {task.description && (
            <p className="text-xs leading-relaxed mb-1.5 line-clamp-1"
               style={{ color: "var(--text-secondary)" }}>
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            {task.dueTime && (
              <span className="flex items-center gap-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                <Clock size={11} />
                {task.dueTime}
              </span>
            )}
            {task.estimatedMinutes && (
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                ~{task.estimatedMinutes}m
              </span>
            )}
            <span
              className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
              style={{ background: `${catColor}22`, color: catColor }}
            >
              {task.category}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={onEdit}
              className="p-1 rounded-lg hover:bg-white/5 transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <Edit2 size={14} />
            </button>
          )}
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1 rounded-lg hover:bg-red-500/10 transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
