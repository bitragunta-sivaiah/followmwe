"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Music, BookOpen } from "lucide-react";
import { format } from "date-fns";
import { useAppStore } from "@/store/useAppStore";
import { getSongsForMood, getCounterMoodSongs } from "@/lib/sounds";
import SongCard from "./SongCard";
import MoodStoryModal from "./MoodStoryModal";
import type { MoodTag } from "@/types";

const MOODS: { tag: MoodTag; emoji: string; label: string; color: string }[] = [
  { tag: "energized",   emoji: "⚡", label: "Energized",   color: "#fbbf24" },
  { tag: "focused",     emoji: "🎯", label: "Focused",     color: "#60a5fa" },
  { tag: "calm",        emoji: "🌊", label: "Calm",        color: "#38d7b9" },
  { tag: "happy",       emoji: "😊", label: "Happy",       color: "#4ade80" },
  { tag: "creative",    emoji: "🎨", label: "Creative",    color: "#a78bfa" },
  { tag: "grateful",    emoji: "🙏", label: "Grateful",    color: "#34d399" },
  { tag: "anxious",     emoji: "😰", label: "Anxious",     color: "#f472b6" },
  { tag: "stressed",    emoji: "😤", label: "Stressed",    color: "#fb923c" },
  { tag: "tired",       emoji: "😴", label: "Tired",       color: "#818cf8" },
  { tag: "unmotivated", emoji: "😑", label: "Unmotivated", color: "#94a3b8" },
];

export default function MoodModal() {
  const { isMoodModalOpen, closeMoodModal, addMood } = useAppStore();
  const today = format(new Date(), "yyyy-MM-dd");
  const now = format(new Date(), "HH:mm");

  const [selectedMood, setSelectedMood] = useState<MoodTag | null>(null);
  const [energy, setEnergy] = useState(5);
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<"mood" | "songs">("mood");
  const [showStory, setShowStory] = useState(false);

  const moodConfig = MOODS.find((m) => m.tag === selectedMood);
  const songs = selectedMood ? getSongsForMood(selectedMood, 4) : [];
  const liftSongs = selectedMood ? getCounterMoodSongs(selectedMood, 2) : [];

  const handleNext = () => {
    if (!selectedMood) return;
    setStep("songs");
  };

  const handleSubmit = () => {
    if (!selectedMood) return;
    addMood({
      date: today, time: now, mood: selectedMood, energy, notes,
      songs: [...songs, ...liftSongs].map((s) => ({
        id: s.id, title: s.title, artist: s.artist, genre: s.genre,
        vibe: s.vibe, coverEmoji: s.coverEmoji, duration: s.duration,
        samplePath: s.samplePath, isSample: s.isSample, bpm: s.bpm, accentColor: s.accentColor,
      })),
    });
    setSelectedMood(null); setEnergy(5); setNotes(""); setStep("mood");
    closeMoodModal();
  };

  const needsStory = selectedMood && ["stressed","anxious","tired","unmotivated"].includes(selectedMood);

  return (
    <>
      <AnimatePresence>
        {isMoodModalOpen && !showStory && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
              onClick={closeMoodModal}
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl pb-safe"
              style={{ background: "var(--surface-raised)", border: "1px solid var(--border)", maxHeight: "92vh", overflowY: "auto" }}
            >
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 rounded-full" style={{ background: "var(--border-strong)" }} />
              </div>
              <div className="px-5 pb-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl" style={{ color: "var(--text-primary)" }}>
                    {step === "mood" ? "How are you feeling?" : "Your Soundtrack 🎵"}
                  </h2>
                  <button onClick={closeMoodModal} className="p-2 rounded-xl hover:bg-white/5" style={{ color: "var(--text-muted)" }}>
                    <X size={20} />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {step === "mood" ? (
                    <motion.div key="mood-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                      <div className="grid grid-cols-5 gap-2">
                        {MOODS.map((m) => (
                          <button
                            key={m.tag}
                            onClick={() => setSelectedMood(m.tag)}
                            className="flex flex-col items-center gap-1 p-2 rounded-2xl transition-all"
                            style={{
                              background: selectedMood === m.tag ? `${m.color}22` : "var(--surface-sunken)",
                              border: `1px solid ${selectedMood === m.tag ? m.color : "var(--border)"}`,
                              transform: selectedMood === m.tag ? "scale(1.05)" : "scale(1)",
                            }}
                          >
                            <span className="text-2xl">{m.emoji}</span>
                            <span className="text-[9px] font-medium leading-none" style={{ color: selectedMood === m.tag ? m.color : "var(--text-muted)" }}>
                              {m.label}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Story invite for difficult moods */}
                      <AnimatePresence>
                        {needsStory && selectedMood && (
                          <motion.button
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowStory(true)}
                            className="w-full flex items-center gap-3 p-3 rounded-2xl text-left"
                            style={{ background: `${moodConfig?.color}12`, border: `1px solid ${moodConfig?.color}30` }}
                          >
                            <BookOpen size={18} style={{ color: moodConfig?.color }} />
                            <div>
                              <p className="text-sm font-semibold" style={{ color: moodConfig?.color }}>
                                Read a healing story
                              </p>
                              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                Science-backed tips + breathing exercise for {selectedMood}
                              </p>
                            </div>
                          </motion.button>
                        )}
                      </AnimatePresence>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>ENERGY LEVEL</label>
                          <span className="text-sm font-bold" style={{ color: "var(--accent)" }}>{energy}/10</span>
                        </div>
                        <input type="range" min={1} max={10} value={energy}
                          onChange={(e) => setEnergy(Number(e.target.value))}
                          className="w-full accent-[var(--accent)]" />
                        <div className="flex justify-between mt-1">
                          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Drained</span>
                          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Electrified</span>
                        </div>
                      </div>

                      <textarea className="input resize-none w-full" placeholder="What's on your mind? (optional)"
                        rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />

                      <button
                        className="btn-accent w-full py-3 text-sm font-semibold"
                        onClick={handleNext} disabled={!selectedMood}
                        style={{ opacity: selectedMood ? 1 : 0.4 }}
                      >
                        See My Soundtrack →
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div key="songs-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      {moodConfig && (
                        <div className="flex items-center gap-2 p-3 rounded-2xl" style={{ background: `${moodConfig.color}15`, border: `1px solid ${moodConfig.color}40` }}>
                          <span className="text-3xl">{moodConfig.emoji}</span>
                          <div>
                            <p className="text-sm font-semibold" style={{ color: moodConfig.color }}>{moodConfig.label}</p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Energy {energy}/10 · {now}</p>
                          </div>
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-medium mb-2" style={{ color: "var(--text-muted)" }}>PERFECT FOR YOUR MOOD</p>
                        <div className="space-y-2">
                          {songs.map((s, i) => <SongCard key={s.id} song={s} index={i} />)}
                        </div>
                      </div>
                      {liftSongs.length > 0 && (
                        <div>
                          <p className="text-xs font-medium mb-2" style={{ color: "var(--text-muted)" }}>LIFT YOUR VIBE ✨</p>
                          <div className="space-y-2">
                            {liftSongs.map((s, i) => <SongCard key={s.id} song={s} index={i} />)}
                          </div>
                        </div>
                      )}
                      <div className="flex gap-3">
                        <button onClick={() => setStep("mood")}
                          className="flex-1 py-3 rounded-xl text-sm font-semibold"
                          style={{ background: "var(--surface-sunken)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
                          ← Back
                        </button>
                        <button onClick={handleSubmit} className="btn-accent flex-1 py-3 text-sm font-semibold">
                          Log Mood
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Story modal */}
      <AnimatePresence>
        {showStory && selectedMood && (
          <MoodStoryModal mood={selectedMood} onClose={() => setShowStory(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
