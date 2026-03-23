"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Palette, Clock, Globe, Target, Award, Pill } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { THEMES } from "@/lib/themes";
import Logo from "@/components/ui/Logo";
import MedicineView from "@/components/features/MedicineView";
import type { ThemeName, Badge } from "@/types";

const AVATARS = ["🚀","🌟","🦋","🔥","⚡","🌊","🎯","💎","🦁","🐉","🌙","☀️","🎨","🧠","💡","🏆","🎵","🌿","❄️","🎭"];
const RARITY_COLORS = { common: "#94a3b8", rare: "#60a5fa", epic: "#a78bfa", legendary: "#fbbf24" };
const RARITY_LABELS = { common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary" };

function BadgeCard({ badge }: { badge: Badge }) {
  const earned = !!badge.earnedAt;
  const color = RARITY_COLORS[badge.rarity];
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-3 p-3 rounded-2xl"
      style={{
        background: earned ? `${badge.color}10` : "var(--surface-raised)",
        border: `1px solid ${earned ? badge.color + "40" : "var(--border)"}`,
        opacity: earned ? 1 : 0.45,
      }}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ background: earned ? `${badge.color}20` : "var(--surface-sunken)" }}
      >
        {earned ? badge.emoji : "🔒"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold" style={{ color: earned ? "var(--text-primary)" : "var(--text-muted)" }}>
          {badge.label}
        </p>
        <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{badge.description}</p>
        <span
          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-0.5 inline-block"
          style={{ background: `${color}20`, color }}
        >
          {RARITY_LABELS[badge.rarity].toUpperCase()}
        </span>
      </div>
      {earned && (
        <div className="w-2 h-2 rounded-full" style={{ background: badge.color }} />
      )}
    </motion.div>
  );
}

export default function ProfileView() {
  const { profile, updateProfile, setTheme, badges, tasks, moods, dayRecords, medicines } = useAppStore();
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio || "");
  const [editingName, setEditingName] = useState(false);
  const [activeSection, setActiveSection] = useState<"profile" | "badges" | "medicine" | "theme">("profile");

  const handleSaveName = () => {
    updateProfile({ name: name.trim() || "Explorer", bio: bio.trim() });
    setEditingName(false);
  };

  const earnedBadges = badges.filter((b) => b.earnedAt);
  const totalFocus = tasks.filter((t) => t.status === "done")
    .reduce((s, t) => s + (t.actualMinutes || t.estimatedMinutes || 0), 0);
  const avgEnergy = moods.length > 0
    ? (moods.reduce((s, m) => s + m.energy, 0) / moods.length).toFixed(1) : "—";

  const SECTIONS = [
    { key: "profile", label: "Profile", icon: User },
    { key: "badges",  label: `Badges ${earnedBadges.length > 0 ? `(${earnedBadges.length})` : ""}`, icon: Award },
    { key: "medicine",label: "Medicine", icon: Pill },
    { key: "theme",   label: "Theme",   icon: Palette },
  ] as const;

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <h1 className="font-display text-2xl mb-4" style={{ color: "var(--text-primary)" }}>Profile</h1>

        {/* Avatar + name */}
        <div className="card p-4 flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl relative"
            style={{ background: "var(--surface-sunken)", border: "1px solid var(--border-strong)" }}
          >
            {profile.avatar}
            {earnedBadges.length > 0 && (
              <div
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                style={{ background: "var(--accent)", color: "#000" }}
              >
                {earnedBadges.length}
              </div>
            )}
          </div>
          <div className="flex-1">
            {editingName ? (
              <div className="space-y-2">
                <input className="input text-base font-semibold w-full" value={name}
                  onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSaveName()} autoFocus />
                <textarea className="input resize-none w-full text-xs" placeholder="Short bio…"
                  rows={2} value={bio} onChange={(e) => setBio(e.target.value)} />
                <button onClick={handleSaveName} className="btn-accent px-3 py-1.5 text-xs">Save</button>
              </div>
            ) : (
              <button onClick={() => setEditingName(true)} className="text-left w-full">
                <p className="text-lg font-semibold leading-none" style={{ color: "var(--text-primary)" }}>{profile.name}</p>
                {profile.bio && (
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "var(--text-muted)" }}>{profile.bio}</p>
                )}
                <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>Tap to edit</p>
              </button>
            )}
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { label: "Tasks", value: tasks.filter((t) => t.status === "done").length },
            { label: "Moods", value: moods.length },
            { label: "Focus", value: `${Math.round(totalFocus)}m` },
            { label: "Energy", value: avgEnergy },
          ].map((s) => (
            <div key={s.label} className="card p-2 text-center">
              <p className="text-lg font-bold" style={{ color: "var(--accent)" }}>{s.value}</p>
              <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Section tabs */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--surface-raised)" }}>
          {SECTIONS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-[10px] font-semibold transition-all"
              style={{
                background: activeSection === key ? "var(--accent)" : "transparent",
                color: activeSection === key ? "#000" : "var(--text-muted)",
              }}
            >
              <Icon size={10} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-4">
        <AnimatePresence mode="wait">
          {activeSection === "profile" && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              {/* Avatar */}
              <div>
                <h2 className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>CHOOSE AVATAR</h2>
                <div className="grid grid-cols-5 gap-2">
                  {AVATARS.map((a) => (
                    <button key={a} onClick={() => updateProfile({ avatar: a })}
                      className="w-full aspect-square rounded-2xl text-2xl flex items-center justify-center transition-all"
                      style={{
                        background: profile.avatar === a ? "var(--accent)" : "var(--surface-raised)",
                        border: `1px solid ${profile.avatar === a ? "var(--accent)" : "var(--border)"}`,
                        transform: profile.avatar === a ? "scale(1.1)" : "scale(1)",
                      }}>{a}</button>
                  ))}
                </div>
              </div>

              {/* Energy peak */}
              <div>
                <h2 className="text-xs font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                  <Target size={12} /> ENERGY PEAK
                </h2>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: "morning", label: "Morning 🌅" },
                    { k: "afternoon", label: "Afternoon ☀️" },
                    { k: "evening", label: "Evening 🌙" },
                  ].map(({ k, label }) => (
                    <button key={k} onClick={() => updateProfile({ energyPeak: k as any })}
                      className="py-2 rounded-xl text-xs font-medium transition-all"
                      style={{
                        background: profile.energyPeak === k ? "var(--accent)" : "var(--surface-raised)",
                        color: profile.energyPeak === k ? "#000" : "var(--text-secondary)",
                        border: `1px solid ${profile.energyPeak === k ? "var(--accent)" : "var(--border)"}`,
                      }}>{label}</button>
                  ))}
                </div>
              </div>

              {/* Schedule */}
              <div>
                <h2 className="text-xs font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                  <Clock size={12} /> SCHEDULE
                </h2>
                <div className="card p-4 space-y-4">
                  {[
                    { label: "Wake time", key: "wakeTime", value: profile.wakeTime },
                    { label: "Sleep time", key: "sleepTime", value: profile.sleepTime },
                    { label: "Work start", key: "workStart", value: profile.workStart },
                    { label: "Work end",   key: "workEnd",   value: profile.workEnd },
                  ].map(({ label, key, value }) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</span>
                      <input type="time" className="input w-auto text-sm py-1" style={{ width: 110 }}
                        value={value} onChange={(e) => updateProfile({ [key]: e.target.value })} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === "badges" && (
            <motion.div key="badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {earnedBadges.length} of {badges.length} earned
                </p>
                <div className="flex gap-2">
                  {(["legendary","epic","rare","common"] as const).map((r) => (
                    <span key={r} className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: `${RARITY_COLORS[r]}20`, color: RARITY_COLORS[r] }}>
                      {r.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
              {["legendary","epic","rare","common"].map((rarity) => {
                const group = badges.filter((b) => b.rarity === rarity);
                return (
                  <div key={rarity}>
                    <p className="text-[10px] font-bold mb-2"
                      style={{ color: RARITY_COLORS[rarity as keyof typeof RARITY_COLORS] }}>
                      {rarity.toUpperCase()} ({group.filter((b) => b.earnedAt).length}/{group.length})
                    </p>
                    <div className="space-y-1.5">
                      {group.map((b) => <BadgeCard key={b.id} badge={b} />)}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeSection === "medicine" && (
            <motion.div key="medicine" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MedicineView />
            </motion.div>
          )}

          {activeSection === "theme" && (
            <motion.div key="theme" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {(Object.values(THEMES) as typeof THEMES[ThemeName][]).map((theme) => {
                const isActive = profile.theme === theme.name;
                return (
                  <motion.button key={theme.name} onClick={() => setTheme(theme.name)}
                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center gap-3 p-3.5 rounded-2xl text-left"
                    style={{
                      background: isActive ? theme.vars["--surface-raised"] : "var(--surface-raised)",
                      border: `1px solid ${isActive ? theme.vars["--accent"] : "var(--border)"}`,
                      boxShadow: isActive ? `0 0 16px ${theme.vars["--accent"]}30` : "none",
                    }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: theme.vars["--surface-sunken"], border: `1px solid ${theme.vars["--accent"]}40` }}>
                      {theme.emoji}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: isActive ? theme.vars["--accent"] : "var(--text-primary)" }}>
                        {theme.label}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{theme.description}</p>
                    </div>
                    {isActive && <div className="w-2 h-2 rounded-full" style={{ background: theme.vars["--accent"] }} />}
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* About */}
        <div className="flex flex-col items-center gap-3 py-4">
          <Logo size={32} animate={false} />
          <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
            Follow Me v2.0 · Built for focused, intentional living
          </p>
        </div>
      </div>
    </div>
  );
}
