"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Music, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import SongCard from "@/components/ui/SongCard";
import MoodStoryModal from "@/components/ui/MoodStoryModal";
import type { MoodTag, MoodEntry } from "@/types";

const MOOD_EMOJI: Record<MoodTag, string> = {
  energized: "⚡", focused: "🎯", calm: "🌊", happy: "😊",
  creative: "🎨", grateful: "🙏", anxious: "😰", stressed: "😤",
  tired: "😴", unmotivated: "😑",
};
const MOOD_COLOR: Record<MoodTag, string> = {
  energized: "#fbbf24", focused: "#60a5fa", calm: "#38d7b9", happy: "#4ade80",
  creative: "#a78bfa", grateful: "#34d399", anxious: "#f472b6",
  stressed: "#fb923c", tired: "#818cf8", unmotivated: "#94a3b8",
};
const NEEDS_STORY: MoodTag[] = ["stressed","anxious","tired","unmotivated"];

export default function MoodView() {
  const { moods, deleteMood, openMoodModal } = useAppStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [storyEntry, setStoryEntry] = useState<MoodEntry | null>(null);

  const sorted = [...moods].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.time.localeCompare(a.time);
  });

  const grouped = sorted.reduce<Record<string, typeof sorted>>((acc, m) => {
    (acc[m.date] = acc[m.date] || []).push(m);
    return acc;
  }, {});

  return (
    <>
      <div className="flex flex-col h-full">
        <div className="px-5 pt-5 pb-4 flex-shrink-0">
          <div className="flex items-center justify-between mb-5">
            <h1 className="font-display text-2xl" style={{ color: "var(--text-primary)" }}>Mood Journal</h1>
            <button onClick={openMoodModal} className="btn-accent flex items-center gap-1.5 px-4 py-2 text-sm">
              <Plus size={16} /> Log Mood
            </button>
          </div>

          {moods.length > 0 && (() => {
            const last7 = sorted.slice(0, 7);
            const avgEnergy = (last7.reduce((s, m) => s + m.energy, 0) / last7.length).toFixed(1);
            const topMood = last7.reduce<Record<string, number>>((acc, m) => {
              acc[m.mood] = (acc[m.mood] || 0) + 1; return acc;
            }, {});
            const dominantMood = Object.entries(topMood).sort((a, b) => b[1] - a[1])[0]?.[0] as MoodTag;
            return (
              <div className="flex gap-3 p-4 rounded-2xl mb-2" style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}>
                <div className="flex-1 text-center">
                  <p className="text-2xl mb-0.5">{MOOD_EMOJI[dominantMood] || "😊"}</p>
                  <p className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>Top mood</p>
                </div>
                <div className="w-px" style={{ background: "var(--border)" }} />
                <div className="flex-1 text-center">
                  <p className="text-xl font-bold" style={{ color: "var(--accent)" }}>{avgEnergy}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Avg energy</p>
                </div>
                <div className="w-px" style={{ background: "var(--border)" }} />
                <div className="flex-1 text-center">
                  <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{moods.length}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Total logs</p>
                </div>
              </div>
            );
          })()}
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-5">
          {Object.keys(grouped).length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-3">
              <span className="text-5xl">🎭</span>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>No mood logs yet</p>
              <button onClick={openMoodModal} className="btn-accent px-4 py-2 text-sm mt-2">Log your first mood</button>
            </div>
          ) : (
            Object.entries(grouped).map(([date, entries]) => (
              <div key={date}>
                <p className="text-xs font-semibold mb-2 sticky top-0 py-1"
                  style={{ color: "var(--text-muted)", background: "var(--surface)" }}>
                  {format(new Date(date), "EEEE, MMMM d, yyyy")}
                </p>
                <div className="space-y-2">
                  {entries.map((m) => {
                    const color = MOOD_COLOR[m.mood] || "var(--accent)";
                    const expanded = expandedId === m.id;
                    const canReadStory = NEEDS_STORY.includes(m.mood);
                    return (
                      <motion.div key={m.id} layout
                        className="rounded-2xl overflow-hidden cursor-pointer"
                        style={{ background: "var(--surface-raised)", border: `1px solid ${expanded ? color : "var(--border)"}` }}
                        onClick={() => setExpandedId(expanded ? null : m.id)}
                      >
                        <div className="flex items-center gap-3 p-3">
                          <div className="relative">
                            <span className="text-3xl">{MOOD_EMOJI[m.mood]}</span>
                            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 text-[8px] flex items-center justify-center font-bold"
                              style={{ background: color, borderColor: "var(--surface-raised)", color: "#000" }}>
                              {m.energy}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold capitalize" style={{ color }}>
                              {m.mood}
                            </p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>{m.time} · Energy {m.energy}/10</p>
                            {m.notes && <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-secondary)" }}>{m.notes}</p>}
                          </div>
                          <div className="flex items-center gap-1.5">
                            {canReadStory && (
                              <button
                                onClick={(e) => { e.stopPropagation(); setStoryEntry(m); }}
                                className="p-1.5 rounded-lg"
                                style={{
                                  background: m.storyRead ? `${color}20` : `${color}15`,
                                  color,
                                }}
                                title="Read healing story"
                              >
                                <BookOpen size={13} />
                              </button>
                            )}
                            {m.songs.length > 0 && (
                              <span className="flex items-center gap-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                                <Music size={11} />{m.songs.length}
                              </span>
                            )}
                            <button onClick={(e) => { e.stopPropagation(); deleteMood(m.id); }}
                              className="p-1 rounded-lg hover:bg-red-500/10" style={{ color: "var(--text-muted)" }}>
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        <AnimatePresence>
                          {expanded && m.songs.length > 0 && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
                              className="px-3 pb-3 space-y-1.5 overflow-hidden">
                              <p className="text-[10px] font-semibold mb-2" style={{ color: "var(--text-muted)" }}>PLAYLIST</p>
                              {m.songs.map((s, i) => <SongCard key={s.id} song={s} index={i} />)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <AnimatePresence>
        {storyEntry && (
          <MoodStoryModal
            mood={storyEntry.mood}
            moodId={storyEntry.id}
            onClose={() => setStoryEntry(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
