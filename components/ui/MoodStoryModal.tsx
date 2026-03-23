"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Heart, Wind, Lightbulb } from "lucide-react";
import { MOOD_STORIES } from "@/lib/stories";
import { useAppStore } from "@/store/useAppStore";
import type { MoodTag } from "@/types";

interface Props {
  mood: MoodTag;
  moodId?: string;
  onClose: () => void;
}

export default function MoodStoryModal({ mood, moodId, onClose }: Props) {
  const { markStoryRead } = useAppStore();
  const story = MOOD_STORIES[mood];
  const [tab, setTab] = useState<"story" | "tips" | "breath">("story");

  const handleClose = () => {
    if (moodId) markStoryRead(moodId);
    onClose();
  };

  if (!story) return null;

  const MOOD_COLORS: Record<MoodTag, string> = {
    energized: "#fbbf24", focused: "#60a5fa", calm: "#38d7b9", happy: "#4ade80",
    creative: "#a78bfa", grateful: "#34d399", anxious: "#f472b6",
    stressed: "#fb923c", tired: "#818cf8", unmotivated: "#94a3b8",
  };
  const color = MOOD_COLORS[mood] || "var(--accent)";

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
        style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)" }}
        onClick={handleClose}
      />
      <motion.div
        initial={{ y: "100%", scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden"
        style={{
          background: "var(--surface-raised)",
          border: `1px solid ${color}30`,
          maxHeight: "92vh",
        }}
      >
        {/* Glow header */}
        <div
          className="px-5 pt-5 pb-4"
          style={{ background: `linear-gradient(180deg, ${color}18 0%, transparent 100%)` }}
        >
          <div className="flex justify-center mb-3">
            <div className="w-10 h-1 rounded-full" style={{ background: "var(--border-strong)" }} />
          </div>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <BookOpen size={18} style={{ color }} />
              <div>
                <p className="text-xs font-semibold" style={{ color }}>
                  MOOD STORY
                </p>
                <h2 className="font-display text-lg leading-tight" style={{ color: "var(--text-primary)" }}>
                  {story.title}
                </h2>
              </div>
            </div>
            <button onClick={handleClose} className="p-2 rounded-xl" style={{ color: "var(--text-muted)" }}>
              <X size={20} />
            </button>
          </div>

          {/* Tab bar */}
          <div className="flex gap-1 mt-4 p-1 rounded-xl" style={{ background: "var(--surface-sunken)" }}>
            {[
              { key: "story", label: "Story", icon: BookOpen },
              { key: "tips",  label: "Tips",  icon: Lightbulb },
              { key: "breath", label: "Breathe", icon: Wind },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key as typeof tab)}
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: tab === key ? "var(--surface-raised)" : "transparent",
                  color: tab === key ? color : "var(--text-muted)",
                  boxShadow: tab === key ? "0 1px 4px rgba(0,0,0,0.2)" : "none",
                }}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto px-5 pb-8" style={{ maxHeight: "60vh" }}>
          <AnimatePresence mode="wait">
            {tab === "story" && (
              <motion.div
                key="story"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 py-4"
              >
                <div
                  className="p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                  style={{
                    background: `${color}08`,
                    border: `1px solid ${color}20`,
                    color: "var(--text-secondary)",
                    fontFamily: "Georgia, serif",
                    lineHeight: 1.8,
                  }}
                >
                  {story.story}
                </div>

                <div
                  className="p-3 rounded-xl flex items-start gap-2"
                  style={{ background: "var(--surface-sunken)" }}
                >
                  <Lightbulb size={14} style={{ color, flexShrink: 0, marginTop: 2 }} />
                  <p className="text-xs leading-relaxed italic" style={{ color: "var(--text-secondary)" }}>
                    {story.lesson}
                  </p>
                </div>

                <div
                  className="p-3 rounded-xl"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <Heart size={12} style={{ color }} />
                    <p className="text-xs font-semibold" style={{ color }}>AFFIRMATION</p>
                  </div>
                  <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    "{story.affirmation}"
                  </p>
                </div>
              </motion.div>
            )}

            {tab === "tips" && (
              <motion.div
                key="tips"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="py-4 space-y-2"
              >
                <p className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>
                  SCIENCE-BACKED TIPS FOR THIS MOOD
                </p>
                {story.tips.map((tip, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 p-3 rounded-2xl"
                    style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
                  >
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: `${color}20`, color }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {tip}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {tab === "breath" && (
              <motion.div
                key="breath"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="py-4 space-y-4"
              >
                <BreathingExercise
                  exercise={story.breathingExercise || "Slow Breathing: Inhale 4s → Exhale 6s. Repeat 5 times."}
                  color={color}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

function BreathingExercise({ exercise, color }: { exercise: string; color: string }) {
  const [phase, setPhase] = useState<"idle" | "in" | "hold" | "out" | "hold2">("idle");
  const [count, setCount] = useState(0);

  const start = () => {
    setPhase("in");
    setCount(4);
    let step = 0;
    const phases: Array<{ phase: typeof phase; dur: number }> = [
      { phase: "in",    dur: 4 },
      { phase: "hold",  dur: 4 },
      { phase: "out",   dur: 4 },
      { phase: "hold2", dur: 4 },
    ];
    let p = 0;
    let remaining = phases[0].dur;
    setCount(remaining);

    const timer = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        p = (p + 1) % phases.length;
        remaining = phases[p].dur;
        setPhase(phases[p].phase);
        step++;
        if (step >= phases.length * 4) {
          clearInterval(timer);
          setPhase("idle");
          return;
        }
      }
      setCount(remaining);
    }, 1000);
  };

  const LABELS = {
    idle:  "Tap to begin",
    in:    "Inhale…",
    hold:  "Hold…",
    out:   "Exhale…",
    hold2: "Hold…",
  };

  const scale = phase === "in" ? 1.3 : phase === "out" ? 0.8 : 1;

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <p className="text-xs font-medium text-center" style={{ color: "var(--text-muted)" }}>
        {exercise}
      </p>

      <motion.button
        onClick={phase === "idle" ? start : undefined}
        animate={{ scale }}
        transition={{ duration: phase === "in" ? 4 : phase === "out" ? 4 : 0.3, ease: "easeInOut" }}
        className="w-32 h-32 rounded-full flex flex-col items-center justify-center cursor-pointer"
        style={{
          background: `radial-gradient(circle, ${color}40, ${color}10)`,
          border: `3px solid ${color}60`,
          boxShadow: `0 0 40px ${color}30`,
        }}
      >
        <Wind size={24} style={{ color }} />
        <p className="text-lg font-bold mt-1" style={{ color }}>
          {phase === "idle" ? "▶" : count}
        </p>
      </motion.button>

      <p className="text-base font-semibold" style={{ color: phase === "idle" ? "var(--text-muted)" : color }}>
        {LABELS[phase]}
      </p>
      {phase !== "idle" && (
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Breathe with the circle</p>
      )}
    </div>
  );
}
