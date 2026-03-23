"use client";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, AlertTriangle, PartyPopper, Lightbulb, Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import type { AIInsight } from "@/types";

const INSIGHT_CONFIG: Record<AIInsight["type"], { icon: React.ElementType; color: string; bg: string }> = {
  pattern:     { icon: TrendingUp,    color: "#60a5fa", bg: "rgba(96,165,250,0.1)"  },
  suggestion:  { icon: Lightbulb,     color: "#fbbf24", bg: "rgba(251,191,36,0.1)"  },
  warning:     { icon: AlertTriangle, color: "#fb923c", bg: "rgba(251,146,60,0.1)"  },
  celebration: { icon: PartyPopper,   color: "#4ade80", bg: "rgba(74,222,128,0.1)"  },
};

export default function InsightsView() {
  const { insights, dayRecords, tasks, moods } = useAppStore();

  const totalDone = tasks.filter((t) => t.status === "done").length;
  const totalTasks = tasks.length;
  const overallPct = totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;
  const avgEnergy = moods.length > 0
    ? (moods.reduce((s, m) => s + m.energy, 0) / moods.length).toFixed(1)
    : "—";
  const activeDays = dayRecords.length;

  // Category breakdown
  const catMap: Record<string, number> = {};
  tasks.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + 1; });
  const categories = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const maxCat = categories[0]?.[1] || 1;

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-4 flex-shrink-0">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles size={22} style={{ color: "var(--accent)" }} />
          <h1 className="font-display text-2xl" style={{ color: "var(--text-primary)" }}>Insights</h1>
        </div>

        {/* Stats overview */}
        <div className="grid grid-cols-3 gap-3 mb-2">
          {[
            { label: "Completion", value: `${overallPct}%`, icon: "✅" },
            { label: "Avg Energy", value: avgEnergy, icon: "⚡" },
            { label: "Days Tracked", value: activeDays, icon: "📅" },
          ].map((s) => (
            <div key={s.label} className="card p-3 text-center">
              <span className="text-2xl">{s.icon}</span>
              <p className="text-xl font-bold mt-1" style={{ color: "var(--accent)" }}>{s.value}</p>
              <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-5">
        {/* AI Insights cards */}
        <div>
          <h2 className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>AI ANALYSIS</h2>
          {insights.length === 0 ? (
            <div className="py-10 flex flex-col items-center gap-3">
              <span className="text-5xl">🔮</span>
              <p className="text-sm text-center" style={{ color: "var(--text-muted)" }}>
                Track a few more days to unlock personalized insights!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {insights.map((insight, i) => {
                const cfg = INSIGHT_CONFIG[insight.type];
                const Icon = cfg.icon;
                return (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl"
                    style={{ background: cfg.bg, border: `1px solid ${cfg.color}30` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl flex-shrink-0" style={{ background: `${cfg.color}20` }}>
                        <Icon size={16} style={{ color: cfg.color }} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
                          {insight.message}
                        </p>
                        {insight.actionLabel && (
                          <button
                            className="mt-2 text-xs font-semibold px-3 py-1 rounded-lg transition-all"
                            style={{ background: `${cfg.color}20`, color: cfg.color }}
                          >
                            {insight.actionLabel} →
                          </button>
                        )}
                      </div>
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
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / maxCat) * 100}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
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
              {[...dayRecords]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 7)
                .map((rec) => (
                  <div
                    key={rec.date}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
                  >
                    <div className="text-center min-w-[48px]">
                      <p className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
                        {format(new Date(rec.date), "d")}
                      </p>
                      <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                        {format(new Date(rec.date), "MMM")}
                      </p>
                    </div>
                    <div className="flex-1">
                      <div className="progress-bar mb-1">
                        <div className="progress-fill" style={{ width: `${Math.round(rec.completionRate * 100)}%` }} />
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                          {Math.round(rec.completionRate * 100)}% done
                        </span>
                        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                          ⚡{rec.energyAvg.toFixed(1)}
                        </span>
                        <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                          ⏱️{Math.round(rec.totalFocusMinutes)}m
                        </span>
                      </div>
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background: rec.completionRate >= 0.8 ? "rgba(74,222,128,0.2)"
                                  : rec.completionRate >= 0.5 ? "rgba(251,191,36,0.2)"
                                  : "rgba(248,113,113,0.2)",
                        color: rec.completionRate >= 0.8 ? "#4ade80"
                             : rec.completionRate >= 0.5 ? "#fbbf24"
                             : "#f87171",
                      }}
                    >
                      {Math.round(rec.completionRate * 100)}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
