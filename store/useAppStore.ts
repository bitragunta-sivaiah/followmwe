"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { format } from "date-fns";
import type {
  Task, MoodEntry, DayRecord, UserProfile,
  ThemeName, NavTab, AIInsight, Category,
  Badge, Medicine, MedicineLog, PlannerSuggestion,
} from "@/types";
import { applyTheme } from "@/lib/themes";
import { generateInsights } from "@/lib/insights";
import { ALL_BADGES, computeEarnedBadges } from "@/lib/badges";
import { generateDayPlan } from "@/lib/planner";

const TODAY = format(new Date(), "yyyy-MM-dd");

const DEFAULT_PROFILE: UserProfile = {
  name: "Explorer",
  avatar: "🚀",
  bio: "",
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  wakeTime: "07:00",
  sleepTime: "23:00",
  workStart: "09:00",
  workEnd: "18:00",
  theme: "aurora",
  weekStartsOn: 1,
  energyPeak: "morning",
  goals: [],
};

const SEED_TASKS: Task[] = [
  { id: "t1", title: "Morning workout", description: "30 min cardio + stretching", category: "health", priority: "high", status: "done", dueTime: "07:30", estimatedMinutes: 30, actualMinutes: 32, tags: ["fitness"], createdAt: TODAY, completedAt: TODAY, date: TODAY, order: 0, emoji: "💪" },
  { id: "t2", title: "Review project proposal", description: "Go through the Q3 roadmap deck", category: "work", priority: "critical", status: "in-progress", dueTime: "10:00", estimatedMinutes: 60, tags: ["project","review"], createdAt: TODAY, date: TODAY, order: 1, emoji: "📋" },
  { id: "t3", title: "Team standup", category: "work", priority: "medium", status: "todo", dueTime: "10:30", estimatedMinutes: 15, tags: ["meeting"], createdAt: TODAY, date: TODAY, order: 2, emoji: "🤝" },
  { id: "t4", title: "Read 20 pages", description: "Continue 'Atomic Habits'", category: "learning", priority: "low", status: "todo", dueTime: "20:00", estimatedMinutes: 30, tags: ["reading","habits"], createdAt: TODAY, date: TODAY, order: 3, emoji: "📖" },
  { id: "t5", title: "Meditate", category: "health", priority: "medium", status: "todo", dueTime: "21:30", estimatedMinutes: 15, tags: ["mindfulness"], createdAt: TODAY, date: TODAY, order: 4, emoji: "🧘" },
];

const INITIAL_BADGES: Badge[] = Object.values(ALL_BADGES);

interface AppState {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;

  profile: UserProfile;
  updateProfile: (p: Partial<UserProfile>) => void;
  setTheme: (t: ThemeName) => void;

  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "order">) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (ids: string[]) => void;
  getTodayTasks: () => Task[];
  getTasksByDate: (date: string) => Task[];

  moods: MoodEntry[];
  addMood: (m: Omit<MoodEntry, "id">) => void;
  deleteMood: (id: string) => void;
  getTodayMoods: () => MoodEntry[];
  markStoryRead: (moodId: string) => void;

  dayRecords: DayRecord[];
  syncDayRecord: (date: string) => void;

  insights: AIInsight[];
  refreshInsights: () => void;

  // Badges
  badges: Badge[];
  syncBadges: () => void;
  storyReads: number;
  incrementStoryReads: () => void;
  plannerUses: number;

  // Medicine
  medicines: Medicine[];
  medicineLogs: MedicineLog[];
  addMedicine: (m: Omit<Medicine, "id">) => void;
  updateMedicine: (id: string, patch: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  logMedicine: (medicineId: string, date: string, time: string, taken: boolean) => void;
  getTodayMedicineLogs: () => MedicineLog[];

  // Planner
  plannerSuggestions: PlannerSuggestion[];
  generatePlan: (date: string) => void;
  getPlanForDate: (date: string) => PlannerSuggestion | undefined;

  // UI
  isTaskModalOpen: boolean;
  editingTaskId: string | null;
  openTaskModal: (id?: string) => void;
  closeTaskModal: () => void;

  isMoodModalOpen: boolean;
  openMoodModal: () => void;
  closeMoodModal: () => void;

  isMedicineModalOpen: boolean;
  openMedicineModal: () => void;
  closeMedicineModal: () => void;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeTab: "today",
      setActiveTab: (tab) => set({ activeTab: tab }),

      profile: DEFAULT_PROFILE,
      updateProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      setTheme: (t) => {
        set((s) => ({ profile: { ...s.profile, theme: t } }));
        if (typeof window !== "undefined") applyTheme(t);
      },

      tasks: SEED_TASKS,
      addTask: (task) => {
        const existing = get().tasks;
        const todayTasks = existing.filter((t) => t.date === task.date);
        const newTask: Task = { ...task, id: uid(), createdAt: new Date().toISOString(), order: todayTasks.length };
        set((s) => ({ tasks: [...s.tasks, newTask] }));
        get().syncDayRecord(task.date);
        get().syncBadges();
      },
      updateTask: (id, patch) => {
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? { ...t, ...patch, completedAt: patch.status === "done" && !t.completedAt ? new Date().toISOString() : t.completedAt }
              : t
          ),
        }));
        const task = get().tasks.find((t) => t.id === id);
        if (task) get().syncDayRecord(task.date);
        get().syncBadges();
      },
      deleteTask: (id) => {
        const task = get().tasks.find((t) => t.id === id);
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
        if (task) get().syncDayRecord(task.date);
      },
      reorderTasks: (ids) => {
        set((s) => ({
          tasks: s.tasks.map((t) => {
            const idx = ids.indexOf(t.id);
            return idx !== -1 ? { ...t, order: idx } : t;
          }),
        }));
      },
      getTodayTasks: () => get().tasks.filter((t) => t.date === TODAY).sort((a, b) => a.order - b.order),
      getTasksByDate: (date) => get().tasks.filter((t) => t.date === date).sort((a, b) => a.order - b.order),

      moods: [],
      addMood: (m) => {
        const newMood: MoodEntry = { ...m, id: uid() };
        set((s) => ({ moods: [...s.moods, newMood] }));
        get().syncDayRecord(m.date);
        get().syncBadges();
      },
      deleteMood: (id) => {
        const mood = get().moods.find((m) => m.id === id);
        set((s) => ({ moods: s.moods.filter((m) => m.id !== id) }));
        if (mood) get().syncDayRecord(mood.date);
      },
      getTodayMoods: () => get().moods.filter((m) => m.date === TODAY),
      markStoryRead: (moodId) => {
        set((s) => ({
          moods: s.moods.map((m) => m.id === moodId ? { ...m, storyRead: true } : m),
          storyReads: s.storyReads + 1,
        }));
        get().syncBadges();
      },

      dayRecords: [],
      syncDayRecord: (date) => {
        const state = get();
        const tasks = state.getTasksByDate(date);
        const moods = state.moods.filter((m) => m.date === date);
        const done = tasks.filter((t) => t.status === "done");
        const completionRate = tasks.length > 0 ? done.length / tasks.length : 0;
        const totalFocusMinutes = done.reduce((s, t) => s + (t.actualMinutes || t.estimatedMinutes || 0), 0);
        const catMap: Record<string, number> = {};
        tasks.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + 1; });
        const topCategory = (Object.entries(catMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "work") as Category;
        const energyAvg = moods.length > 0 ? moods.reduce((s, m) => s + m.energy, 0) / moods.length : 5;
        const record: DayRecord = { date, tasks, moods, completionRate, totalFocusMinutes, topCategory, energyAvg };
        set((s) => ({
          dayRecords: [...s.dayRecords.filter((r) => r.date !== date), record],
        }));
        get().refreshInsights();
      },

      insights: [],
      refreshInsights: () => {
        const insights = generateInsights(get().dayRecords);
        set({ insights });
      },

      // Badges
      badges: INITIAL_BADGES,
      storyReads: 0,
      plannerUses: 0,
      incrementStoryReads: () => set((s) => ({ storyReads: s.storyReads + 1 })),
      syncBadges: () => {
        const { tasks, moods, dayRecords, medicineLogs, plannerUses, storyReads, badges } = get();
        const updated = computeEarnedBadges(tasks, moods, dayRecords, medicineLogs, plannerUses, storyReads, badges);
        set({ badges: updated });
      },

      // Medicine
      medicines: [],
      medicineLogs: [],
      addMedicine: (m) => {
        const med: Medicine = { ...m, id: uid() };
        set((s) => ({ medicines: [...s.medicines, med] }));
      },
      updateMedicine: (id, patch) => {
        set((s) => ({ medicines: s.medicines.map((m) => m.id === id ? { ...m, ...patch } : m) }));
      },
      deleteMedicine: (id) => {
        set((s) => ({
          medicines: s.medicines.filter((m) => m.id !== id),
          medicineLogs: s.medicineLogs.filter((l) => l.medicineId !== id),
        }));
      },
      logMedicine: (medicineId, date, time, taken) => {
        const log: MedicineLog = { id: uid(), medicineId, date, time, taken };
        set((s) => ({
          medicineLogs: [...s.medicineLogs.filter((l) => !(l.medicineId === medicineId && l.date === date)), log],
        }));
        get().syncBadges();
      },
      getTodayMedicineLogs: () => get().medicineLogs.filter((l) => l.date === TODAY),

      // Planner
      plannerSuggestions: [],
      generatePlan: (date) => {
        const { tasks, profile } = get();
        const plan = generateDayPlan(tasks, profile, date);
        set((s) => ({
          plannerSuggestions: [...s.plannerSuggestions.filter((p) => p.date !== date), plan],
          plannerUses: s.plannerUses + 1,
        }));
        get().syncBadges();
      },
      getPlanForDate: (date) => get().plannerSuggestions.find((p) => p.date === date),

      // UI
      isTaskModalOpen: false,
      editingTaskId: null,
      openTaskModal: (id) => set({ isTaskModalOpen: true, editingTaskId: id || null }),
      closeTaskModal: () => set({ isTaskModalOpen: false, editingTaskId: null }),

      isMoodModalOpen: false,
      openMoodModal: () => set({ isMoodModalOpen: true }),
      closeMoodModal: () => set({ isMoodModalOpen: false }),

      isMedicineModalOpen: false,
      openMedicineModal: () => set({ isMedicineModalOpen: true }),
      closeMedicineModal: () => set({ isMedicineModalOpen: false }),
    }),
    {
      name: "followme-storage-v2",
      partialize: (s) => ({
        profile: s.profile,
        tasks: s.tasks,
        moods: s.moods,
        dayRecords: s.dayRecords,
        badges: s.badges,
        medicines: s.medicines,
        medicineLogs: s.medicineLogs,
        plannerSuggestions: s.plannerSuggestions,
        storyReads: s.storyReads,
        plannerUses: s.plannerUses,
      }),
    }
  )
);
