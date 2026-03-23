"use client";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Plus, Smile, Zap, TrendingUp, Award, Calendar } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import TaskCard from "@/components/ui/TaskCard";
import Logo from "@/components/ui/Logo";
import { AnimatePresence } from "framer-motion";
import { getDayChangeSuggestions } from "@/lib/insights";

export default function TodayView() {
  const { profile, getTodayTasks, getTodayMoods, getTodayMedicineLogs,
          openTaskModal, openMoodModal, dayRecords, badges, setActiveTab, medicines } = useAppStore();
  const tasks = getTodayTasks();
  const moods = getTodayMoods();
  const medLogs = getTodayMedicineLogs();

  const done = tasks.filter((t) => t.status === "done").length;
  const total = tasks.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const today = format(new Date(), "yyyy-MM-dd");
  const todayRecord = dayRecords.find((r) => r.date === today);
  const suggestions = todayRecord ? getDayChangeSuggestions(todayRecord) : [];

  const latestMood = [...moods].sort((a, b) => b.time.localeCompare(a.time))[0];
  const recentBadges = badges.filter((b) => {
    if (!b.earnedAt) return false;
    const diff = Date.now() - new Date(b.earnedAt).getTime();
    return diff < 24 * 60 * 60 * 1000; // last 24h
  });

  // Medicine reminders for today
  const activeMeds = medicines.filter((m) => m.active);
  const unloggedMeds = activeMeds.filter(
    (m) => !medLogs.some((l) => l.medicineId === m.id && l.taken)
  );

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-4 flex-shrink-0">
        <div className="flex items-start justify-between mb-6">
          <Logo size={36} />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("planner")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all"
              style={{ background: "var(--surface-raised)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
            >
              <Calendar size={13} />
              Plan day
            </button>
            <button
              onClick={openMoodModal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all"
              style={{ background: "var(--surface-raised)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}
            >
              <Smile size={14} />
              {latestMood ? latestMood.mood : "Log mood"}
            </button>
          </div>
        </div>

        <div className="mb-5">
          <p className="text-sm mb-0.5" style={{ color: "var(--text-muted)" }}>
            {format(new Date(), "EEEE, MMMM d")}
          </p>
          <h1 className="font-display text-2xl leading-tight" style={{ color: "var(--text-primary)" }}>
            {greeting()}, {profile.name} {profile.avatar}
          </h1>
        </div>

        {/* Progress ring + stats */}
        <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
          <div className="relative flex-shrink-0" style={{ width: 72, height: 72 }}>
            <svg width="72" height="72" viewBox="0 0 72 72">
              <circle cx="36" cy="36" r="28" fill="none" stroke="var(--border)" strokeWidth="6" />
              <motion.circle cx="36" cy="36" r="28" fill="none" stroke="var(--accent)" strokeWidth="6"
                strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 28}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 28 * (1 - pct / 100) }}
                transition={{ duration: 1, ease: "easeOut" }}
                transform="rotate(-90 36 36)" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold leading-none" style={{ color: "var(--accent)" }}>{pct}%</span>
              <span className="text-[9px]" style={{ color: "var(--text-muted)" }}>done</span>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3">
            <div><p className="text-2xl font-bold leading-none" style={{ color: "var(--text-primary)" }}>{done}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>completed</p></div>
            <div><p className="text-2xl font-bold leading-none" style={{ color: "var(--text-primary)" }}>{total - done}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>remaining</p></div>
            <div><p className="text-2xl font-bold leading-none" style={{ color: "var(--text-primary)" }}>{moods.length}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>mood logs</p></div>
            <div><p className="text-2xl font-bold leading-none" style={{ color: "var(--text-primary)" }}>
              {tasks.filter((t) => t.status === "in-progress").length}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>active</p></div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-2 space-y-5">
        {/* New badge notification */}
        {recentBadges.map((b) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-2xl flex items-center gap-3"
            style={{ background: `${b.color}15`, border: `1px solid ${b.color}40` }}>
            <span className="text-2xl">{b.emoji}</span>
            <div>
              <p className="text-sm font-semibold" style={{ color: b.color }}>🎉 Badge Earned: {b.label}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{b.description}</p>
            </div>
          </motion.div>
        ))}

        {/* Medicine reminder */}
        {unloggedMeds.length > 0 && (
          <div className="p-3 rounded-2xl flex items-center justify-between"
            style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.3)" }}>
            <div className="flex items-center gap-2">
              <span className="text-xl">💊</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#fbbf24" }}>Medicine reminder</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {unloggedMeds.map((m) => m.name).join(", ")} not logged today
                </p>
              </div>
            </div>
            <button onClick={() => setActiveTab("profile")}
              className="text-xs px-3 py-1.5 rounded-xl font-medium"
              style={{ background: "rgba(251,191,36,0.2)", color: "#fbbf24" }}>
              Log →
            </button>
          </div>
        )}

        {/* AI suggestion strip */}
        {suggestions.length > 0 && (
          <div className="p-3 rounded-2xl" style={{ background: "rgba(var(--accent), 0.06)", border: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} style={{ color: "var(--accent)" }} />
              <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>AI SUGGESTION</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {suggestions[0]}
            </p>
          </div>
        )}

        {/* Tasks section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>TODAY'S TASKS</h2>
            <button onClick={() => openTaskModal()} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium btn-accent">
              <Plus size={13} /> Add
            </button>
          </div>
          <AnimatePresence>
            {tasks.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10 flex flex-col items-center gap-3">
                <span className="text-5xl">✨</span>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>No tasks yet. Add your first one!</p>
              </motion.div>
            ) : (
              <div className="space-y-2">
                {tasks.map((t) => <TaskCard key={t.id} task={t} onEdit={() => openTaskModal(t.id)} />)}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Today's mood timeline */}
        {moods.length > 0 && (
          <div className="mb-4">
            <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>MOOD TIMELINE</h2>
            <div className="space-y-2">
              {[...moods].sort((a, b) => b.time.localeCompare(a.time)).map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "var(--surface-sunken)", border: "1px solid var(--border)" }}>
                  <div className="text-2xl">{m.songs[0]?.coverEmoji || "😊"}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium capitalize" style={{ color: "var(--text-primary)" }}>{m.mood}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Energy {m.energy}/10 · {m.time}</p>
                  </div>
                  {m.notes && (
                    <p className="text-xs max-w-[120px] text-right line-clamp-2" style={{ color: "var(--text-secondary)" }}>{m.notes}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
