"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Zap, Clock, ChevronRight, Sparkles, TrendingUp, AlertTriangle, PartyPopper, Lightbulb } from "lucide-react";
import { format, addDays } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import type { TimeBlock, AIInsight } from "@/types";

const BLOCK_ICONS: Record<TimeBlock["type"], string> = {
  deep_work: "🧠",
  meetings:  "🤝",
  creative:  "🎨",
  break:     "☕",
  exercise:  "💪",
  admin:     "📋",
  learning:  "📖",
};

const ENERGY_LABELS = {
  morning_peak:   { label: "Morning Peak 🌅", desc: "You're sharpest in the AM — deep work is front-loaded." },
  afternoon_peak: { label: "Afternoon Peak ☀️", desc: "Energy builds — key work is scheduled after noon." },
  evening_peak:   { label: "Evening Peak 🌙", desc: "You come alive at night — creative work is pushed later." },
  steady:         { label: "Steady Pace 🌊", desc: "Balanced energy — tasks are distributed evenly." },
};

const INSIGHT_CONFIG: Record<AIInsight["type"], { icon: React.ElementType; color: string; bg: string }> = {
  pattern:     { icon: TrendingUp,    color: "#60a5fa", bg: "rgba(96,165,250,0.1)"  },
  suggestion:  { icon: Lightbulb,     color: "#fbbf24", bg: "rgba(251,191,36,0.1)"  },
  warning:     { icon: AlertTriangle, color: "#fb923c", bg: "rgba(251,146,60,0.1)"  },
  celebration: { icon: PartyPopper,   color: "#4ade80", bg: "rgba(74,222,128,0.1)"  },
};

export default function PlannerView() {
  const { tasks, profile, generatePlan, getPlanForDate, insights, dayRecords, moods } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"plan" | "insights">("plan");

  const plan = getPlanForDate(selectedDate);

  const dates = Array.from({ length: 7 }, (_, i) =>
    format(addDays(new Date(), i - 1), "yyyy-MM-dd")
  );

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      generatePlan(selectedDate);
      setLoading(false);
    }, 800);
  };

  const dayTaskCount = tasks.filter(
    (t) => t.date === selectedDate && t.status !== "done"
  ).length;

  // Insights stats
  const totalDone = tasks.filter((t) => t.status === "done").length;
  const totalTasks = tasks.length;
  const overallPct = totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;
  const avgEnergy = moods.length > 0
    ? (moods.reduce((s, m) => s + m.energy, 0) / moods.length).toFixed(1) : "—";
  const catMap: Record<string, number> = {};
  tasks.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + 1; });
  const categories = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const maxCat = categories[0]?.[1] || 1;

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={22} style={{ color: "var(--accent)" }} />
          <h1 className="font-display text-2xl" style={{ color: "var(--text-primary)" }}>
            Planner
          </h1>
        </div>

        {/* Tab toggle */}
        <div className="flex gap-1 p-1 rounded-xl mb-4" style={{ background: "var(--surface-raised)" }}>
          {[
            { key: "plan", label: "Day Plan" },
            { key: "insights", label: "Insights" },
          ].map(({ key, label }) => (
            <button key={key} onClick={() => setActiveTab(key as any)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: activeTab === key ? "var(--accent)" : "transparent",
                color: activeTab === key ? "#000" : "var(--text-muted)",
              }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
        <AnimatePresence mode="wait">
          {activeTab === "plan" ? (
            <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* Date strip */}
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
                {dates.map((d) => {
                  const active = d === selectedDate;
                  const isToday = d === format(new Date(), "yyyy-MM-dd");
                  const hasPlan = !!getPlanForDate(d);
                  return (
                    <button key={d} onClick={() => setSelectedDate(d)}
                      className="flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-2xl transition-all"
                      style={{
                        background: active ? "var(--accent)" : "var(--surface-raised)",
                        border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                        minWidth: 56,
                      }}>
                      <span className="text-[10px] font-medium" style={{ color: active ? "#000" : "var(--text-muted)" }}>
                        {isToday ? "Today" : format(new Date(d), "EEE")}
                      </span>
                      <span className="text-lg font-bold" style={{ color: active ? "#000" : "var(--text-primary)" }}>
                        {format(new Date(d), "d")}
                      </span>
                      {hasPlan && (
                        <div className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ background: active ? "#000" : "var(--accent)" }} />
                      )}
                    </button>
                  );
                })}
              </div>

              <motion.button whileTap={{ scale: 0.97 }} onClick={handleGenerate}
                disabled={loading || dayTaskCount === 0}
                className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold btn-accent"
                style={{ opacity: dayTaskCount === 0 ? 0.5 : 1 }}>
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Sparkles size={16} />
                  </motion.div>
                ) : <Zap size={16} />}
                {loading ? "Generating…" : plan ? "Regenerate Plan" : "Generate AI Day Plan"}
              </motion.button>
              {dayTaskCount === 0 && (
                <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>Add tasks for this day first</p>
              )}

              {!plan ? (
                <div className="py-12 flex flex-col items-center gap-3">
                  <span className="text-5xl">🗓️</span>
                  <p className="text-sm text-center" style={{ color: "var(--text-muted)" }}>
                    No plan for {format(new Date(selectedDate), "EEEE, MMM d")}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={14} style={{ color: "var(--accent)" }} />
                      <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>AI SUMMARY</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{plan.summary}</p>
                    <div className="mt-3 p-2 rounded-xl text-xs" style={{ background: "var(--surface-sunken)", color: "var(--text-muted)" }}>
                      <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{ENERGY_LABELS[plan.energyProfile].label}</span>
                      {" — "}{ENERGY_LABELS[plan.energyProfile].desc}
                    </div>
                  </div>

                  {plan.timeBlocks.map((block, i) => {
                    const taskTitles = tasks.filter((t) => block.taskIds.includes(t.id)).map((t) => t.title);
                    return (
                      <motion.div key={block.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3 p-3 rounded-2xl"
                        style={{ background: `${block.color}12`, border: `1px solid ${block.color}30` }}>
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                          style={{ background: `${block.color}20` }}>
                          {BLOCK_ICONS[block.type]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <p className="text-sm font-semibold" style={{ color: block.color }}>{block.label}</p>
                            <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                              <Clock size={10} />{block.startTime}–{block.endTime}
                            </span>
                          </div>
                          {taskTitles.map((title, j) => (
                            <p key={j} className="text-xs flex items-center gap-1" style={{ color: "var(--text-secondary)" }}>
                              <ChevronRight size={9} />{title}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                  <p className="text-[10px] text-center pb-2" style={{ color: "var(--text-muted)" }}>
                    Generated {format(new Date(plan.generatedAt), "MMM d 'at' HH:mm")}
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="insights" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Completion", value: `${overallPct}%`, icon: "✅" },
                  { label: "Avg Energy", value: avgEnergy, icon: "⚡" },
                  { label: "Days Tracked", value: dayRecords.length, icon: "📅" },
                ].map((s) => (
                  <div key={s.label} className="card p-3 text-center">
                    <span className="text-2xl">{s.icon}</span>
                    <p className="text-xl font-bold mt-1" style={{ color: "var(--accent)" }}>{s.value}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* AI insights */}
              <div>
                <h2 className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>AI ANALYSIS</h2>
                {insights.length === 0 ? (
                  <div className="py-8 flex flex-col items-center gap-3">
                    <span className="text-4xl">🔮</span>
                    <p className="text-sm text-center" style={{ color: "var(--text-muted)" }}>Track a few more days to unlock insights!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {insights.map((insight, i) => {
                      const cfg = INSIGHT_CONFIG[insight.type];
                      const Icon = cfg.icon;
                      return (
                        <motion.div key={insight.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="p-4 rounded-2xl"
                          style={{ background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                          <div className="flex items-start gap-3">
                            <div className="p-2 rounded-xl" style={{ background: `${cfg.color}20` }}>
                              <Icon size={16} style={{ color: cfg.color }} />
                            </div>
                            <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-primary)" }}>{insight.message}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Category breakdown */}
              {categories.length > 0 && (
                <div>
                  <h2 className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>TASK CATEGORIES</h2>
                  <div className="card p-4 space-y-3">
                    {categories.map(([cat, count]) => (
                      <div key={cat}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs capitalize" style={{ color: "var(--text-secondary)" }}>{cat}</span>
                          <span className="text-xs font-bold" style={{ color: "var(--accent)" }}>{count}</span>
                        </div>
                        <div className="progress-bar">
                          <motion.div className="progress-fill" initial={{ width: 0 }}
                            animate={{ width: `${(count / maxCat) * 100}%` }} transition={{ duration: 0.8 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Day history */}
              {dayRecords.length > 0 && (
                <div>
                  <h2 className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>RECENT DAYS</h2>
                  <div className="space-y-2">
                    {[...dayRecords].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7).map((rec) => (
                      <div key={rec.date} className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                        <div className="text-center min-w-[48px]">
                          <p className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>{format(new Date(rec.date), "d")}</p>
                          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{format(new Date(rec.date), "MMM")}</p>
                        </div>
                        <div className="flex-1">
                          <div className="progress-bar mb-1">
                            <div className="progress-fill" style={{ width: `${Math.round(rec.completionRate * 100)}%` }} />
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{Math.round(rec.completionRate * 100)}% done</span>
                            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>⚡{rec.energyAvg.toFixed(1)}</span>
                            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>⏱️{Math.round(rec.totalFocusMinutes)}m</span>
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{
                            background: rec.completionRate >= 0.8 ? "rgba(74,222,128,0.2)" : rec.completionRate >= 0.5 ? "rgba(251,191,36,0.2)" : "rgba(248,113,113,0.2)",
                            color: rec.completionRate >= 0.8 ? "#4ade80" : rec.completionRate >= 0.5 ? "#fbbf24" : "#f87171",
                          }}>
                          {Math.round(rec.completionRate * 100)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
