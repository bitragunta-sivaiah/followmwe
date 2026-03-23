import type { Task, PlannerSuggestion, TimeBlock, UserProfile } from "@/types";
import { format } from "date-fns";

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

const BLOCK_COLORS: Record<TimeBlock["type"], string> = {
  deep_work:  "#60a5fa",
  meetings:   "#f472b6",
  creative:   "#a78bfa",
  break:      "#34d399",
  exercise:   "#fbbf24",
  admin:      "#94a3b8",
  learning:   "#fb923c",
};

function parseHM(time: string): { h: number; m: number } {
  const [h, m] = time.split(":").map(Number);
  return { h, m };
}

function addMinutes(time: string, mins: number): string {
  const { h, m } = parseHM(time);
  const total = h * 60 + m + mins;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** Determine energy profile based on wakeTime and user preference */
function inferEnergyProfile(profile: UserProfile): PlannerSuggestion["energyProfile"] {
  const peak = profile.energyPeak;
  if (peak === "morning") return "morning_peak";
  if (peak === "afternoon") return "afternoon_peak";
  if (peak === "evening") return "evening_peak";
  const { h } = parseHM(profile.wakeTime);
  if (h <= 6) return "morning_peak";
  if (h >= 8) return "afternoon_peak";
  return "steady";
}

export function generateDayPlan(
  tasks: Task[],
  profile: UserProfile,
  date: string
): PlannerSuggestion {
  const energyProfile = inferEnergyProfile(profile);
  const dayTasks = tasks
    .filter((t) => t.date === date && t.status !== "done" && t.status !== "skipped")
    .sort((a, b) => {
      const pri = { critical: 0, high: 1, medium: 2, low: 3 };
      return pri[a.priority] - pri[b.priority];
    });

  const blocks: TimeBlock[] = [];

  // Morning anchor — deep work if morning peak
  const workStart = profile.workStart || "09:00";
  let cursor = workStart;

  if (energyProfile === "morning_peak") {
    // Deep work block at start
    const deepWorkTasks = dayTasks.filter(
      (t) => t.category === "work" || t.category === "learning"
    ).slice(0, 2);
    if (deepWorkTasks.length > 0) {
      const dur = Math.max(60, deepWorkTasks.reduce((s, t) => s + (t.estimatedMinutes || 30), 0));
      blocks.push({
        id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
        label: "Deep Work 🧠", type: "deep_work",
        color: BLOCK_COLORS.deep_work, taskIds: deepWorkTasks.map((t) => t.id),
      });
      cursor = addMinutes(cursor, dur);
    }
    // Break
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, 15),
      label: "Break ☕", type: "break",
      color: BLOCK_COLORS.break, taskIds: [],
    });
    cursor = addMinutes(cursor, 15);
  }

  // Exercise / health tasks
  const healthTasks = dayTasks.filter((t) => t.category === "health").slice(0, 1);
  if (healthTasks.length > 0) {
    const dur = healthTasks[0].estimatedMinutes || 30;
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
      label: `Exercise 💪`, type: "exercise",
      color: BLOCK_COLORS.exercise, taskIds: healthTasks.map((t) => t.id),
    });
    cursor = addMinutes(cursor, dur + 5);
  }

  // Admin / meetings
  const adminTasks = dayTasks.filter((t) => t.category === "work" && !["critical", "high"].includes(t.priority)).slice(0, 2);
  if (adminTasks.length > 0) {
    const dur = adminTasks.reduce((s, t) => s + (t.estimatedMinutes || 20), 0);
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
      label: "Meetings & Admin 📋", type: "admin",
      color: BLOCK_COLORS.admin, taskIds: adminTasks.map((t) => t.id),
    });
    cursor = addMinutes(cursor, dur);
  }

  // Lunch break
  const { h: curH } = parseHM(cursor);
  if (curH >= 11 && curH <= 14) {
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, 60),
      label: "Lunch 🍱", type: "break",
      color: BLOCK_COLORS.break, taskIds: [],
    });
    cursor = addMinutes(cursor, 60);
  }

  // Creative / learning — afternoon
  const creativeTasks = dayTasks.filter((t) => ["creative", "learning"].includes(t.category)).slice(0, 2);
  if (creativeTasks.length > 0) {
    const dur = creativeTasks.reduce((s, t) => s + (t.estimatedMinutes || 30), 0);
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
      label: "Creative & Learning 🎨", type: "creative",
      color: BLOCK_COLORS.creative, taskIds: creativeTasks.map((t) => t.id),
    });
    cursor = addMinutes(cursor, dur);
  }

  // Afternoon peak extra deep work
  if (energyProfile === "afternoon_peak") {
    const remaining = dayTasks.filter((t) => !blocks.flatMap((b) => b.taskIds).includes(t.id)).slice(0, 2);
    if (remaining.length > 0) {
      const dur = Math.max(45, remaining.reduce((s, t) => s + (t.estimatedMinutes || 30), 0));
      blocks.push({
        id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
        label: "Focused Work 🎯", type: "deep_work",
        color: BLOCK_COLORS.deep_work, taskIds: remaining.map((t) => t.id),
      });
      cursor = addMinutes(cursor, dur);
    }
  }

  // Catch-all remaining tasks
  const allocated = new Set(blocks.flatMap((b) => b.taskIds));
  const remaining = dayTasks.filter((t) => !allocated.has(t.id));
  if (remaining.length > 0) {
    const dur = remaining.reduce((s, t) => s + (t.estimatedMinutes || 20), 0);
    blocks.push({
      id: uid(), startTime: cursor, endTime: addMinutes(cursor, dur),
      label: "Wrap-Up Tasks ✅", type: "admin",
      color: BLOCK_COLORS.admin, taskIds: remaining.map((t) => t.id),
    });
    cursor = addMinutes(cursor, dur);
  }

  // Evening wind-down
  const { h: endH } = parseHM(profile.workEnd || "18:00");
  const personalTasks = dayTasks.filter((t) => t.category === "personal" || t.category === "social").slice(0, 1);
  if (personalTasks.length > 0) {
    const startEvening = `${endH + 1}:00`;
    const dur = personalTasks[0].estimatedMinutes || 30;
    blocks.push({
      id: uid(), startTime: startEvening, endTime: addMinutes(startEvening, dur),
      label: "Personal Time 🌙", type: "break",
      color: "#818cf8", taskIds: personalTasks.map((t) => t.id),
    });
  }

  const critCount = dayTasks.filter((t) => t.priority === "critical").length;
  const summary =
    blocks.length === 0
      ? "No tasks scheduled today — a good day to rest and recharge!"
      : `${blocks.length} time blocks across ${dayTasks.length} tasks. ${
          energyProfile === "morning_peak"
            ? "Deep work is front-loaded to match your morning energy."
            : energyProfile === "afternoon_peak"
            ? "Peak work is scheduled for the afternoon when you're sharpest."
            : "Balanced approach across your day."
        }${critCount > 0 ? ` ${critCount} critical task${critCount > 1 ? "s" : ""} prioritised first.` : ""}`;

  return {
    id: uid(),
    date,
    generatedAt: new Date().toISOString(),
    timeBlocks: blocks,
    summary,
    energyProfile,
  };
}
