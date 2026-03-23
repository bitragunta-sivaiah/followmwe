export type ThemeName = "aurora" | "midnight" | "ember" | "forest" | "ocean";

export type MoodTag =
  | "energized"
  | "focused"
  | "calm"
  | "anxious"
  | "tired"
  | "creative"
  | "unmotivated"
  | "happy"
  | "stressed"
  | "grateful";

export type Priority = "low" | "medium" | "high" | "critical";
export type TaskStatus = "todo" | "in-progress" | "done" | "skipped";
export type Category =
  | "work"
  | "health"
  | "personal"
  | "learning"
  | "social"
  | "finance"
  | "creative";

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: Category;
  priority: Priority;
  status: TaskStatus;
  dueTime?: string;
  estimatedMinutes?: number;
  actualMinutes?: number;
  tags: string[];
  createdAt: string;
  completedAt?: string;
  date: string;
  order: number;
  recurring?: "daily" | "weekly" | "monthly";
  emoji?: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  time: string;
  mood: MoodTag;
  energy: number;
  notes?: string;
  songs: Song[];
  storyRead?: boolean;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  vibe: MoodTag[];
  coverEmoji: string;
  duration: string;
  samplePath?: string;
  isSample?: boolean;
  spotifyUrl?: string;
  bpm?: number;
  accentColor?: string;
}

export interface DayRecord {
  date: string;
  tasks: Task[];
  moods: MoodEntry[];
  completionRate: number;
  totalFocusMinutes: number;
  topCategory: Category;
  energyAvg: number;
  notes?: string;
  weather?: string;
}

export interface AIInsight {
  id: string;
  date: string;
  type: "pattern" | "suggestion" | "warning" | "celebration";
  message: string;
  actionLabel?: string;
  actionType?: "reschedule" | "break" | "focus" | "celebrate";
  relatedDates?: string[];
}

export type BadgeId =
  | "first_task"
  | "first_mood"
  | "streak_3"
  | "streak_7"
  | "streak_14"
  | "streak_30"
  | "perfectionist"
  | "night_owl"
  | "early_bird"
  | "mood_tracker_5"
  | "mood_tracker_20"
  | "zen_master"
  | "energizer"
  | "focus_100"
  | "focus_500"
  | "all_categories"
  | "story_reader"
  | "planner_pro"
  | "week_champion"
  | "medicine_taken";

export interface Badge {
  id: BadgeId;
  label: string;
  description: string;
  emoji: string;
  color: string;
  earnedAt?: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export type MedicineFrequency = "daily" | "twice_daily" | "weekly" | "as_needed";

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  frequency: MedicineFrequency;
  times: string[];
  color: string;
  emoji: string;
  notes?: string;
  startDate: string;
  active: boolean;
}

export interface MedicineLog {
  id: string;
  medicineId: string;
  date: string;
  time: string;
  taken: boolean;
}

export interface PlannerSuggestion {
  id: string;
  date: string;
  generatedAt: string;
  timeBlocks: TimeBlock[];
  summary: string;
  energyProfile: "morning_peak" | "afternoon_peak" | "evening_peak" | "steady";
}

export interface TimeBlock {
  id: string;
  startTime: string;
  endTime: string;
  label: string;
  type: "deep_work" | "meetings" | "creative" | "break" | "exercise" | "admin" | "learning";
  color: string;
  taskIds: string[];
}

export interface UserProfile {
  name: string;
  avatar: string;
  bio?: string;
  age?: number;
  timezone: string;
  wakeTime: string;
  sleepTime: string;
  workStart: string;
  workEnd: string;
  theme: ThemeName;
  weekStartsOn: 0 | 1;
  energyPeak?: "morning" | "afternoon" | "evening";
  goals?: string[];
}

export type NavTab = "today" | "tasks" | "mood" | "planner" | "profile";
