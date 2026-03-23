"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Filter, Search, Calendar } from "lucide-react";
import { format, addDays, subDays } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import TaskCard from "@/components/ui/TaskCard";
import type { TaskStatus, Category } from "@/types";

const STATUS_TABS: { id: TaskStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "todo", label: "To Do" },
  { id: "in-progress", label: "Active" },
  { id: "done", label: "Done" },
  { id: "skipped", label: "Skipped" },
];

export default function TasksView() {
  const { tasks, openTaskModal, getTasksByDate } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [search, setSearch] = useState("");

  const dateTasks = getTasksByDate(selectedDate);
  const filtered = dateTasks.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const navigate = (dir: -1 | 1) => {
    const d = new Date(selectedDate);
    setSelectedDate(format(dir === 1 ? addDays(d, 1) : subDays(d, 1), "yyyy-MM-dd"));
  };

  const totalDone = dateTasks.filter((t) => t.status === "done").length;
  const pct = dateTasks.length > 0 ? Math.round((totalDone / dateTasks.length) * 100) : 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-display text-2xl" style={{ color: "var(--text-primary)" }}>Tasks</h1>
          <button onClick={() => openTaskModal()} className="btn-accent flex items-center gap-1.5 px-4 py-2 text-sm">
            <Plus size={16} /> New Task
          </button>
        </div>

        {/* Date navigator */}
        <div className="flex items-center justify-between mb-4 p-3 rounded-2xl" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-white/5 transition-colors" style={{ color: "var(--text-muted)" }}>
            ←
          </button>
          <div className="text-center">
            <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              {format(new Date(selectedDate), "EEEE, MMM d")}
            </p>
            <p className="text-xs" style={{ color: "var(--accent)" }}>{pct}% complete · {dateTasks.length} tasks</p>
          </div>
          <button onClick={() => navigate(1)} className="p-2 rounded-xl hover:bg-white/5 transition-colors" style={{ color: "var(--text-muted)" }}>
            →
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
          <input
            className="input pl-8"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status filter tabs */}
        <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
              style={{
                background: statusFilter === tab.id ? "var(--accent)" : "var(--surface-raised)",
                color: statusFilter === tab.id ? "var(--text-inverse)" : "var(--text-muted)",
              }}
            >
              {tab.label}
              {tab.id !== "all" && (
                <span className="ml-1 opacity-60">
                  ({dateTasks.filter((t) => t.status === tab.id).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {/* Progress bar */}
        {dateTasks.length > 0 && (
          <div className="mb-4">
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center gap-3"
            >
              <span className="text-5xl">🗂️</span>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {search ? "No tasks match your search" : "No tasks for this day"}
              </p>
              {!search && (
                <button onClick={() => openTaskModal()} className="btn-accent px-4 py-2 text-sm mt-2">
                  + Add Task
                </button>
              )}
            </motion.div>
          ) : (
            <div className="space-y-2">
              {filtered.map((t) => (
                <TaskCard key={t.id} task={t} onEdit={() => openTaskModal(t.id)} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
