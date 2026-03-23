"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Tag } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { format } from "date-fns";
import type { Category, Priority } from "@/types";

const CATEGORIES: Category[] = ["work","health","personal","learning","social","finance","creative"];
const PRIORITIES: Priority[] = ["low","medium","high","critical"];
const EMOJIS = ["📋","💼","🎯","🏃","💡","📖","🎨","💰","🤝","🌟","⚡","🔥","🎵","🌿","☕","🧘","💪","🛠️","📊","✍️"];

const PRIORITY_COLORS: Record<Priority, string> = {
  low: "#6ee7b7", medium: "#fcd34d", high: "#fb923c", critical: "#f87171",
};

export default function TaskModal() {
  const { isTaskModalOpen, editingTaskId, closeTaskModal, addTask, updateTask, tasks } = useAppStore();
  const editingTask = tasks.find((t) => t.id === editingTaskId);
  const today = format(new Date(), "yyyy-MM-dd");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("work");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueTime, setDueTime] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [selectedEmoji, setSelectedEmoji] = useState("📋");
  const [date, setDate] = useState(today);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
      setDueTime(editingTask.dueTime || "");
      setEstimatedMinutes(editingTask.estimatedMinutes || 30);
      setSelectedEmoji(editingTask.emoji || "📋");
      setDate(editingTask.date);
    } else {
      setTitle(""); setDescription(""); setCategory("work");
      setPriority("medium"); setDueTime(""); setEstimatedMinutes(30);
      setSelectedEmoji("📋"); setDate(today);
    }
  }, [editingTask, editingTaskId]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    const data = { title: title.trim(), description, category, priority, dueTime, estimatedMinutes, tags: [], date, emoji: selectedEmoji, status: "todo" as const };
    if (editingTaskId) {
      updateTask(editingTaskId, data);
    } else {
      addTask(data);
    }
    closeTaskModal();
  };

  return (
    <AnimatePresence>
      {isTaskModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={closeTaskModal}
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl pb-safe"
            style={{ background: "var(--surface-raised)", border: "1px solid var(--border)", maxHeight: "90vh", overflowY: "auto" }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full" style={{ background: "var(--border-strong)" }} />
            </div>

            <div className="px-5 pb-6 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl" style={{ color: "var(--text-primary)" }}>
                  {editingTaskId ? "Edit Task" : "New Task"}
                </h2>
                <button onClick={closeTaskModal} className="p-2 rounded-xl hover:bg-white/5"
                        style={{ color: "var(--text-muted)" }}>
                  <X size={20} />
                </button>
              </div>

              {/* Emoji picker */}
              <div className="flex flex-wrap gap-1.5">
                {EMOJIS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setSelectedEmoji(e)}
                    className="w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all"
                    style={{
                      background: selectedEmoji === e ? "var(--accent)" : "var(--surface-sunken)",
                      transform: selectedEmoji === e ? "scale(1.15)" : "scale(1)",
                    }}
                  >
                    {e}
                  </button>
                ))}
              </div>

              {/* Title */}
              <input
                className="input"
                placeholder="Task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
              />

              {/* Description */}
              <textarea
                className="input resize-none"
                placeholder="Description (optional)"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              {/* Category */}
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>CATEGORY</label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className="px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all"
                      style={{
                        background: category === c ? "var(--accent)" : "var(--surface-sunken)",
                        color: category === c ? "var(--text-inverse)" : "var(--text-secondary)",
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Priority */}
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>PRIORITY</label>
                <div className="flex gap-2">
                  {PRIORITIES.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className="flex-1 py-1.5 rounded-lg text-xs font-medium capitalize transition-all"
                      style={{
                        background: priority === p ? `${PRIORITY_COLORS[p]}22` : "var(--surface-sunken)",
                        color: priority === p ? PRIORITY_COLORS[p] : "var(--text-muted)",
                        border: `1px solid ${priority === p ? PRIORITY_COLORS[p] : "transparent"}`,
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time & Duration */}
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>DUE TIME</label>
                  <input type="time" className="input" value={dueTime} onChange={(e) => setDueTime(e.target.value)} />
                </div>
                <div className="flex-1">
                  <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>EST. MINUTES</label>
                  <input type="number" min={5} step={5} className="input" value={estimatedMinutes} onChange={(e) => setEstimatedMinutes(Number(e.target.value))} />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="text-xs font-medium mb-2 block" style={{ color: "var(--text-muted)" }}>DATE</label>
                <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                className="btn-accent w-full py-3 text-sm font-semibold"
                disabled={!title.trim()}
                style={{ opacity: title.trim() ? 1 : 0.4 }}
              >
                {editingTaskId ? "Save Changes" : "Add Task"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
