import type { DayRecord, AIInsight, Task } from "@/types";
import { format, parseISO, subDays } from "date-fns";

function id() {
  return Math.random().toString(36).slice(2, 10);
}

export function generateInsights(records: DayRecord[]): AIInsight[] {
  const insights: AIInsight[] = [];
  if (records.length === 0) return [];

  const sorted = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const recent = sorted.slice(0, 7);
  const today = sorted[0];

  // Completion rate trend
  const avgCompletion =
    recent.reduce((s, r) => s + r.completionRate, 0) / recent.length;
  if (avgCompletion >= 0.8) {
    insights.push({
      id: id(),
      date: today.date,
      type: "celebration",
      message: `🎉 You've crushed it! Your average completion rate this week is ${Math.round(avgCompletion * 100)}%. You're on a roll — keep it up!`,
      actionLabel: "See streak",
    });
  } else if (avgCompletion < 0.4 && recent.length >= 3) {
    insights.push({
      id: id(),
      date: today.date,
      type: "suggestion",
      message: `Your completion rate has dipped to ${Math.round(avgCompletion * 100)}% recently. Try reducing your daily task count or breaking tasks into smaller chunks.`,
      actionLabel: "Reschedule tasks",
      actionType: "reschedule",
    });
  }

  // Energy patterns
  const lowEnergyDays = recent.filter((r) => r.energyAvg < 4);
  if (lowEnergyDays.length >= 3) {
    insights.push({
      id: id(),
      date: today.date,
      type: "warning",
      message: `You've had low energy for ${lowEnergyDays.length} days in a row. Consider scheduling a lighter day or a rest break tomorrow.`,
      actionLabel: "Schedule break",
      actionType: "break",
    });
  }

  // Best day pattern
  const bestDay = [...recent].sort(
    (a, b) => b.completionRate - a.completionRate
  )[0];
  if (bestDay && bestDay.completionRate > 0.85) {
    insights.push({
      id: id(),
      date: today.date,
      type: "pattern",
      message: `Your most productive day recently was ${format(parseISO(bestDay.date), "EEEE, MMM d")} with ${Math.round(bestDay.completionRate * 100)}% tasks done. What was different?`,
      relatedDates: [bestDay.date],
    });
  }

  // Category dominance
  const catCounts: Record<string, number> = {};
  recent.forEach((r) => {
    catCounts[r.topCategory] = (catCounts[r.topCategory] || 0) + 1;
  });
  const topCat = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0];
  if (topCat && topCat[1] >= 4) {
    insights.push({
      id: id(),
      date: today.date,
      type: "pattern",
      message: `${topCat[1]} of your last 7 days were dominated by ${topCat[0]} tasks. Make sure you're balancing other areas of your life too.`,
    });
  }

  // Focus time
  const avgFocus =
    recent.reduce((s, r) => s + r.totalFocusMinutes, 0) / recent.length;
  if (avgFocus > 300) {
    insights.push({
      id: id(),
      date: today.date,
      type: "warning",
      message: `You're averaging ${Math.round(avgFocus / 60)}h of focused work daily. That's intense — make sure you're taking regular breaks to avoid burnout.`,
      actionLabel: "Plan breaks",
      actionType: "break",
    });
  } else if (avgFocus < 60 && recent.length >= 3) {
    insights.push({
      id: id(),
      date: today.date,
      type: "suggestion",
      message: `Your average focus time is only ${Math.round(avgFocus)} minutes/day. Try the Pomodoro technique: 25 min focus + 5 min break.`,
      actionLabel: "Start focus session",
      actionType: "focus",
    });
  }

  // Weekend vs weekday
  const weekendRecords = recent.filter((r) => {
    const d = new Date(r.date).getDay();
    return d === 0 || d === 6;
  });
  if (weekendRecords.length > 0) {
    const weekendAvg =
      weekendRecords.reduce((s, r) => s + r.completionRate, 0) /
      weekendRecords.length;
    if (weekendAvg > 0.7) {
      insights.push({
        id: id(),
        date: today.date,
        type: "pattern",
        message: `You're highly productive on weekends (${Math.round(weekendAvg * 100)}% completion). You might be a non-traditional scheduler — consider restructuring your week.`,
      });
    }
  }

  return insights.slice(0, 5);
}

export function getDayChangeSuggestions(record: DayRecord): string[] {
  const suggestions: string[] = [];
  const { completionRate, energyAvg, totalFocusMinutes, moods } = record;

  if (energyAvg < 4) {
    suggestions.push("🛌 Schedule an early bedtime tonight — your energy needs a reset.");
    suggestions.push("🚶 A short walk outside can boost energy by up to 30%.");
  }

  if (completionRate < 0.5) {
    suggestions.push("📋 Move unfinished tasks to tomorrow — don't let them pile up.");
    suggestions.push("🎯 Focus on your top 3 most critical tasks first tomorrow.");
  }

  const lateMoods = moods?.filter((m) => {
    const hour = parseInt(m.time.split(":")[0]);
    return hour >= 20;
  });
  if (lateMoods?.some((m) => m.mood === "stressed" || m.mood === "anxious")) {
    suggestions.push("🧘 Try a 5-minute breathing exercise before sleep tonight.");
  }

  if (totalFocusMinutes > 360) {
    suggestions.push("⚡ You worked hard today — protect your recovery time tonight.");
  }

  if (completionRate >= 0.9) {
    suggestions.push("🎉 Amazing day! Treat yourself to something you enjoy tonight.");
  }

  return suggestions.length > 0 ? suggestions : ["📅 Keep planning and stay consistent — great days are built day by day!"];
}
