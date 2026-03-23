"use client";
import { motion } from "framer-motion";
import { Home, CheckSquare, Smile, Calendar, User } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import type { NavTab } from "@/types";

const TABS: { id: NavTab; label: string; icon: React.ElementType }[] = [
  { id: "today",   label: "Today",   icon: Home },
  { id: "tasks",   label: "Tasks",   icon: CheckSquare },
  { id: "mood",    label: "Mood",    icon: Smile },
  { id: "planner", label: "Planner", icon: Calendar },
  { id: "profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const { activeTab, setActiveTab } = useAppStore();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 pt-2 pb-safe"
      style={{
        background: "var(--surface-raised)",
        borderTop: "1px solid var(--border)",
        backdropFilter: "blur(20px)",
        maxWidth: 512,
        margin: "0 auto",
        right: 0,
        left: 0,
        height: 68,
      }}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const active = id === activeTab;
        return (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="flex flex-col items-center gap-1 px-2 py-1 relative flex-1"
          >
            {active && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 rounded-xl"
                style={{ background: "var(--accent)", opacity: 0.12 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <Icon
              size={22}
              style={{ color: active ? "var(--accent)" : "var(--text-muted)" }}
            />
            <span
              className="text-[10px] font-medium"
              style={{ color: active ? "var(--accent)" : "var(--text-muted)" }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
