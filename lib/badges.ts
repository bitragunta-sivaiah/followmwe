import type { Badge, BadgeId, Task, MoodEntry, DayRecord, MedicineLog } from "@/types";

export const ALL_BADGES: Record<BadgeId, Badge> = {
  first_task: {
    id: "first_task", label: "First Step", description: "Complete your very first task", emoji: "✅",
    color: "#4ade80", rarity: "common",
  },
  first_mood: {
    id: "first_mood", label: "Feeling It", description: "Log your first mood entry", emoji: "😊",
    color: "#f472b6", rarity: "common",
  },
  streak_3: {
    id: "streak_3", label: "On a Roll", description: "3-day completion streak", emoji: "🔥",
    color: "#fb923c", rarity: "common",
  },
  streak_7: {
    id: "streak_7", label: "Week Warrior", description: "7-day completion streak", emoji: "⚡",
    color: "#fbbf24", rarity: "rare",
  },
  streak_14: {
    id: "streak_14", label: "Fortnight Force", description: "14-day completion streak", emoji: "💎",
    color: "#60a5fa", rarity: "epic",
  },
  streak_30: {
    id: "streak_30", label: "Monthly Master", description: "30-day completion streak", emoji: "👑",
    color: "#a78bfa", rarity: "legendary",
  },
  perfectionist: {
    id: "perfectionist", label: "Perfectionist", description: "100% task completion in a day", emoji: "🏆",
    color: "#fbbf24", rarity: "rare",
  },
  night_owl: {
    id: "night_owl", label: "Night Owl", description: "Complete a task after 10 PM", emoji: "🦉",
    color: "#818cf8", rarity: "common",
  },
  early_bird: {
    id: "early_bird", label: "Early Bird", description: "Complete a task before 7 AM", emoji: "🌅",
    color: "#fde68a", rarity: "common",
  },
  mood_tracker_5: {
    id: "mood_tracker_5", label: "Mood Mapper", description: "Log 5 mood entries", emoji: "🗺️",
    color: "#34d399", rarity: "common",
  },
  mood_tracker_20: {
    id: "mood_tracker_20", label: "Emotions Expert", description: "Log 20 mood entries", emoji: "🎭",
    color: "#38d7b9", rarity: "rare",
  },
  zen_master: {
    id: "zen_master", label: "Zen Master", description: "Log calm mood 5 times", emoji: "🧘",
    color: "#38d7b9", rarity: "rare",
  },
  energizer: {
    id: "energizer", label: "Energizer", description: "Log energized mood 5 times", emoji: "⚡",
    color: "#fbbf24", rarity: "rare",
  },
  focus_100: {
    id: "focus_100", label: "Focus 100", description: "Accumulate 100 minutes of focus", emoji: "🎯",
    color: "#60a5fa", rarity: "common",
  },
  focus_500: {
    id: "focus_500", label: "Deep Work Pro", description: "Accumulate 500 minutes of focus", emoji: "🧠",
    color: "#3b82f6", rarity: "epic",
  },
  all_categories: {
    id: "all_categories", label: "Renaissance", description: "Use all 7 task categories", emoji: "🌈",
    color: "#e879f9", rarity: "epic",
  },
  story_reader: {
    id: "story_reader", label: "Story Seeker", description: "Read a mood healing story", emoji: "📖",
    color: "#f97316", rarity: "common",
  },
  planner_pro: {
    id: "planner_pro", label: "Planner Pro", description: "Generate 3 AI day plans", emoji: "🗓️",
    color: "#a78bfa", rarity: "rare",
  },
  week_champion: {
    id: "week_champion", label: "Week Champion", description: "7 days in a row ≥70% completion", emoji: "🥇",
    color: "#fbbf24", rarity: "epic",
  },
  medicine_taken: {
    id: "medicine_taken", label: "Health Hero", description: "Log medicine 7 days running", emoji: "💊",
    color: "#4ade80", rarity: "rare",
  },
};

export function computeEarnedBadges(
  tasks: Task[],
  moods: MoodEntry[],
  dayRecords: DayRecord[],
  medicineLogs: MedicineLog[],
  plannerUses: number,
  storyReads: number,
  existing: Badge[]
): Badge[] {
  const earned = new Set(existing.filter((b) => b.earnedAt).map((b) => b.id));
  const now = new Date().toISOString();
  const newBadges: Badge[] = [...existing];

  function award(id: BadgeId) {
    if (earned.has(id)) return;
    const idx = newBadges.findIndex((b) => b.id === id);
    const badge = { ...ALL_BADGES[id], earnedAt: now };
    if (idx >= 0) newBadges[idx] = badge;
    else newBadges.push(badge);
    earned.add(id);
  }

  // First task / mood
  if (tasks.some((t) => t.status === "done")) award("first_task");
  if (moods.length > 0) award("first_mood");

  // Mood counts
  if (moods.length >= 5) award("mood_tracker_5");
  if (moods.length >= 20) award("mood_tracker_20");
  const calmCount = moods.filter((m) => m.mood === "calm").length;
  const energyCount = moods.filter((m) => m.mood === "energized").length;
  if (calmCount >= 5) award("zen_master");
  if (energyCount >= 5) award("energizer");

  // Focus minutes
  const totalFocus = tasks
    .filter((t) => t.status === "done")
    .reduce((s, t) => s + (t.actualMinutes || t.estimatedMinutes || 0), 0);
  if (totalFocus >= 100) award("focus_100");
  if (totalFocus >= 500) award("focus_500");

  // All categories
  const usedCats = new Set(tasks.map((t) => t.category));
  if (usedCats.size >= 7) award("all_categories");

  // Night owl / early bird
  tasks
    .filter((t) => t.status === "done" && t.completedAt)
    .forEach((t) => {
      const h = new Date(t.completedAt!).getHours();
      if (h >= 22) award("night_owl");
      if (h < 7) award("early_bird");
    });

  // Perfectionist
  dayRecords.forEach((r) => {
    if (r.completionRate >= 1 && r.tasks.length >= 3) award("perfectionist");
  });

  // Streaks
  const sortedDates = [...new Set(dayRecords.map((r) => r.date))].sort();
  let curStreak = 0;
  let maxStreak = 0;
  sortedDates.forEach((d, i) => {
    if (i === 0) { curStreak = 1; return; }
    const prev = new Date(sortedDates[i - 1]);
    const cur = new Date(d);
    const diff = (cur.getTime() - prev.getTime()) / 86400000;
    curStreak = diff === 1 ? curStreak + 1 : 1;
    if (curStreak > maxStreak) maxStreak = curStreak;
  });
  if (maxStreak >= 3) award("streak_3");
  if (maxStreak >= 7) award("streak_7");
  if (maxStreak >= 14) award("streak_14");
  if (maxStreak >= 30) award("streak_30");

  // Week champion (7 days in a row ≥70%)
  let weekRun = 0;
  sortedDates.forEach((d, i) => {
    const rec = dayRecords.find((r) => r.date === d);
    if (!rec) { weekRun = 0; return; }
    if (rec.completionRate >= 0.7) {
      weekRun++;
      if (weekRun >= 7) award("week_champion");
    } else {
      weekRun = 0;
    }
  });

  // Story reader
  if (storyReads >= 1) award("story_reader");

  // Planner pro
  if (plannerUses >= 3) award("planner_pro");

  // Medicine 7-day streak
  const medDates = [...new Set(
    medicineLogs.filter((l) => l.taken).map((l) => l.date)
  )].sort();
  let medRun = 0;
  medDates.forEach((d, i) => {
    if (i === 0) { medRun = 1; return; }
    const diff =
      (new Date(d).getTime() - new Date(medDates[i - 1]).getTime()) / 86400000;
    medRun = diff === 1 ? medRun + 1 : 1;
    if (medRun >= 7) award("medicine_taken");
  });

  return newBadges;
}
