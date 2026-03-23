/**
 * sounds.ts
 * =========
 * Central audio catalogue for Follow Me.
 *
 * HOW TO USE REAL SONGS
 * ─────────────────────
 * 1. Drop your MP3/OGG files into /public/audio/
 * 2. Change the `samplePath` values below to point at your files.
 *    Example:  samplePath: "/audio/my-real-song.mp3"
 * 3. Delete the `isSample: true` flag once you've added the real file.
 *
 * The app will always fall back to a Web Audio API–generated tone
 * if the file is missing, so nothing breaks during development.
 */

import type { MoodTag } from "@/types";

export interface SoundTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  vibe: MoodTag[];
  coverEmoji: string;
  duration: string;
  /** Path inside /public – swap for your real file. */
  samplePath: string;
  /** true while using a placeholder / royalty-free demo file */
  isSample?: boolean;
  spotifyUrl?: string;
  /** BPM hint so the visualiser can pulse to the beat */
  bpm?: number;
  /** Hex colour to tint the player card */
  accentColor?: string;
}

/* ─────────────────────────────────────────────
   SAMPLE catalogue
   Replace samplePath values with your real files
   ───────────────────────────────────────────── */
export const SOUND_DATABASE: SoundTrack[] = [
  // ── Energized ──────────────────────────────
  {
    id: "s1",
    title: "Power",
    artist: "Kanye West",
    genre: "Hip-Hop",
    vibe: ["energized", "happy"],
    coverEmoji: "⚡",
    duration: "3:20",
    samplePath: "/audio/sample-energized-1.mp3",
    isSample: true,
    bpm: 136,
    accentColor: "#fbbf24",
  },
  {
    id: "s2",
    title: "Run the World",
    artist: "Beyoncé",
    genre: "Pop",
    vibe: ["energized", "happy"],
    coverEmoji: "👑",
    duration: "3:57",
    samplePath: "/audio/sample-energized-2.mp3",
    isSample: true,
    bpm: 130,
    accentColor: "#f59e0b",
  },
  {
    id: "s3",
    title: "Thunderstruck",
    artist: "AC/DC",
    genre: "Rock",
    vibe: ["energized", "stressed"],
    coverEmoji: "🎸",
    duration: "4:52",
    samplePath: "/audio/sample-energized-3.mp3",
    isSample: true,
    bpm: 133,
    accentColor: "#ef4444",
  },
  {
    id: "s4",
    title: "Can't Stop",
    artist: "RHCP",
    genre: "Rock",
    vibe: ["energized", "creative"],
    coverEmoji: "🌶️",
    duration: "4:29",
    samplePath: "/audio/sample-energized-4.mp3",
    isSample: true,
    bpm: 93,
    accentColor: "#f97316",
  },
  {
    id: "s5",
    title: "Lose Yourself",
    artist: "Eminem",
    genre: "Hip-Hop",
    vibe: ["energized", "focused"],
    coverEmoji: "🎤",
    duration: "5:26",
    samplePath: "/audio/sample-energized-5.mp3",
    isSample: true,
    bpm: 171,
    accentColor: "#fbbf24",
  },

  // ── Focused ─────────────────────────────────
  {
    id: "s6",
    title: "Time",
    artist: "Hans Zimmer",
    genre: "Cinematic",
    vibe: ["focused", "calm"],
    coverEmoji: "⏳",
    duration: "4:35",
    samplePath: "/audio/sample-focused-1.mp3",
    isSample: true,
    bpm: 60,
    accentColor: "#60a5fa",
  },
  {
    id: "s7",
    title: "Comptine d'un autre été",
    artist: "Yann Tiersen",
    genre: "Piano",
    vibe: ["focused", "calm", "creative"],
    coverEmoji: "🎹",
    duration: "2:18",
    samplePath: "/audio/sample-focused-2.mp3",
    isSample: true,
    bpm: 104,
    accentColor: "#818cf8",
  },
  {
    id: "s8",
    title: "Experience",
    artist: "Ludovico Einaudi",
    genre: "Classical",
    vibe: ["focused", "calm"],
    coverEmoji: "🎻",
    duration: "5:14",
    samplePath: "/audio/sample-focused-3.mp3",
    isSample: true,
    bpm: 80,
    accentColor: "#a5b4fc",
  },
  {
    id: "s9",
    title: "Redbone",
    artist: "Childish Gambino",
    genre: "R&B",
    vibe: ["focused", "creative"],
    coverEmoji: "🦴",
    duration: "5:27",
    samplePath: "/audio/sample-focused-4.mp3",
    isSample: true,
    bpm: 88,
    accentColor: "#c084fc",
  },
  {
    id: "s10",
    title: "The Less I Know",
    artist: "Tame Impala",
    genre: "Indie",
    vibe: ["focused", "creative"],
    coverEmoji: "🔮",
    duration: "3:36",
    samplePath: "/audio/sample-focused-5.mp3",
    isSample: true,
    bpm: 116,
    accentColor: "#818cf8",
  },

  // ── Calm ────────────────────────────────────
  {
    id: "s11",
    title: "Holocene",
    artist: "Bon Iver",
    genre: "Folk",
    vibe: ["calm", "grateful"],
    coverEmoji: "🏔️",
    duration: "5:39",
    samplePath: "/audio/sample-calm-1.mp3",
    isSample: true,
    bpm: 72,
    accentColor: "#34d399",
  },
  {
    id: "s12",
    title: "Breathe",
    artist: "Télépopmusik",
    genre: "Ambient",
    vibe: ["calm", "anxious"],
    coverEmoji: "🌬️",
    duration: "4:10",
    samplePath: "/audio/sample-calm-2.mp3",
    isSample: true,
    bpm: 90,
    accentColor: "#38d7b9",
  },
  {
    id: "s13",
    title: "Skinny Love",
    artist: "Bon Iver",
    genre: "Folk",
    vibe: ["calm", "tired"],
    coverEmoji: "🌿",
    duration: "3:58",
    samplePath: "/audio/sample-calm-3.mp3",
    isSample: true,
    bpm: 78,
    accentColor: "#6ee7b7",
  },
  {
    id: "s14",
    title: "Clair de Lune",
    artist: "Debussy",
    genre: "Classical",
    vibe: ["calm", "creative"],
    coverEmoji: "🌙",
    duration: "5:02",
    samplePath: "/audio/sample-calm-4.mp3",
    isSample: true,
    bpm: 54,
    accentColor: "#93c5fd",
  },
  {
    id: "s15",
    title: "Sunday Morning",
    artist: "Maroon 5",
    genre: "Pop",
    vibe: ["calm", "happy"],
    coverEmoji: "☀️",
    duration: "4:05",
    samplePath: "/audio/sample-calm-5.mp3",
    isSample: true,
    bpm: 96,
    accentColor: "#fde68a",
  },

  // ── Anxious → calming ───────────────────────
  {
    id: "s16",
    title: "Let Her Go",
    artist: "Passenger",
    genre: "Folk",
    vibe: ["anxious", "tired"],
    coverEmoji: "🍂",
    duration: "4:14",
    samplePath: "/audio/sample-anxious-1.mp3",
    isSample: true,
    bpm: 75,
    accentColor: "#fb7185",
  },
  {
    id: "s17",
    title: "Fix You",
    artist: "Coldplay",
    genre: "Alternative",
    vibe: ["anxious", "stressed"],
    coverEmoji: "💛",
    duration: "4:55",
    samplePath: "/audio/sample-anxious-2.mp3",
    isSample: true,
    bpm: 70,
    accentColor: "#fde047",
  },
  {
    id: "s18",
    title: "Mad World",
    artist: "Gary Jules",
    genre: "Alternative",
    vibe: ["anxious", "unmotivated"],
    coverEmoji: "🌍",
    duration: "3:08",
    samplePath: "/audio/sample-anxious-3.mp3",
    isSample: true,
    bpm: 75,
    accentColor: "#f472b6",
  },
  {
    id: "s19",
    title: "My Silver Lining",
    artist: "First Aid Kit",
    genre: "Folk",
    vibe: ["anxious", "calm"],
    coverEmoji: "☁️",
    duration: "3:37",
    samplePath: "/audio/sample-anxious-4.mp3",
    isSample: true,
    bpm: 83,
    accentColor: "#e2e8f0",
  },

  // ── Happy ────────────────────────────────────
  {
    id: "s20",
    title: "Happy",
    artist: "Pharrell Williams",
    genre: "Pop",
    vibe: ["happy", "energized"],
    coverEmoji: "😊",
    duration: "3:53",
    samplePath: "/audio/sample-happy-1.mp3",
    isSample: true,
    bpm: 160,
    accentColor: "#4ade80",
  },
  {
    id: "s21",
    title: "Good as Hell",
    artist: "Lizzo",
    genre: "Pop",
    vibe: ["happy", "energized"],
    coverEmoji: "💅",
    duration: "2:39",
    samplePath: "/audio/sample-happy-2.mp3",
    isSample: true,
    bpm: 96,
    accentColor: "#86efac",
  },
  {
    id: "s22",
    title: "Shake It Off",
    artist: "Taylor Swift",
    genre: "Pop",
    vibe: ["happy", "energized"],
    coverEmoji: "🎀",
    duration: "3:39",
    samplePath: "/audio/sample-happy-3.mp3",
    isSample: true,
    bpm: 160,
    accentColor: "#f9a8d4",
  },
  {
    id: "s23",
    title: "Dancing Queen",
    artist: "ABBA",
    genre: "Pop",
    vibe: ["happy", "calm"],
    coverEmoji: "👸",
    duration: "3:51",
    samplePath: "/audio/sample-happy-4.mp3",
    isSample: true,
    bpm: 101,
    accentColor: "#c4b5fd",
  },
  {
    id: "s24",
    title: "Valerie",
    artist: "Amy Winehouse",
    genre: "Soul",
    vibe: ["happy", "creative"],
    coverEmoji: "🌹",
    duration: "3:45",
    samplePath: "/audio/sample-happy-5.mp3",
    isSample: true,
    bpm: 112,
    accentColor: "#fca5a5",
  },

  // ── Creative ─────────────────────────────────
  {
    id: "s25",
    title: "Electric Feel",
    artist: "MGMT",
    genre: "Indie",
    vibe: ["creative", "energized"],
    coverEmoji: "⚡",
    duration: "3:49",
    samplePath: "/audio/sample-creative-1.mp3",
    isSample: true,
    bpm: 107,
    accentColor: "#a78bfa",
  },
  {
    id: "s26",
    title: "Mr. Brightside",
    artist: "The Killers",
    genre: "Rock",
    vibe: ["creative", "energized"],
    coverEmoji: "🌅",
    duration: "3:42",
    samplePath: "/audio/sample-creative-2.mp3",
    isSample: true,
    bpm: 148,
    accentColor: "#f97316",
  },
  {
    id: "s27",
    title: "Yellow",
    artist: "Coldplay",
    genre: "Alternative",
    vibe: ["creative", "calm"],
    coverEmoji: "🌟",
    duration: "4:29",
    samplePath: "/audio/sample-creative-3.mp3",
    isSample: true,
    bpm: 87,
    accentColor: "#fde047",
  },
  {
    id: "s28",
    title: "Playground Love",
    artist: "Air",
    genre: "Ambient",
    vibe: ["creative", "calm"],
    coverEmoji: "🎠",
    duration: "3:41",
    samplePath: "/audio/sample-creative-4.mp3",
    isSample: true,
    bpm: 84,
    accentColor: "#c084fc",
  },

  // ── Tired ────────────────────────────────────
  {
    id: "s29",
    title: "Coffee",
    artist: "beabadoobee",
    genre: "Indie",
    vibe: ["tired", "calm"],
    coverEmoji: "☕",
    duration: "2:15",
    samplePath: "/audio/sample-tired-1.mp3",
    isSample: true,
    bpm: 80,
    accentColor: "#a16207",
  },
  {
    id: "s30",
    title: "Motion Picture",
    artist: "Nick Drake",
    genre: "Folk",
    vibe: ["tired", "unmotivated"],
    coverEmoji: "🎞️",
    duration: "2:25",
    samplePath: "/audio/sample-tired-2.mp3",
    isSample: true,
    bpm: 63,
    accentColor: "#78716c",
  },
  {
    id: "s31",
    title: "Lua",
    artist: "Bright Eyes",
    genre: "Folk",
    vibe: ["tired", "anxious"],
    coverEmoji: "🌛",
    duration: "3:35",
    samplePath: "/audio/sample-tired-3.mp3",
    isSample: true,
    bpm: 76,
    accentColor: "#818cf8",
  },
  {
    id: "s32",
    title: "Numb",
    artist: "Linkin Park",
    genre: "Rock",
    vibe: ["tired", "stressed"],
    coverEmoji: "🖤",
    duration: "3:05",
    samplePath: "/audio/sample-tired-4.mp3",
    isSample: true,
    bpm: 96,
    accentColor: "#475569",
  },

  // ── Grateful ─────────────────────────────────
  {
    id: "s33",
    title: "What a Wonderful World",
    artist: "Louis Armstrong",
    genre: "Jazz",
    vibe: ["grateful", "calm"],
    coverEmoji: "🌈",
    duration: "2:20",
    samplePath: "/audio/sample-grateful-1.mp3",
    isSample: true,
    bpm: 66,
    accentColor: "#34d399",
  },
  {
    id: "s34",
    title: "Count on Me",
    artist: "Bruno Mars",
    genre: "Pop",
    vibe: ["grateful", "happy"],
    coverEmoji: "🤝",
    duration: "2:51",
    samplePath: "/audio/sample-grateful-2.mp3",
    isSample: true,
    bpm: 100,
    accentColor: "#4ade80",
  },
  {
    id: "s35",
    title: "Here Comes the Sun",
    artist: "The Beatles",
    genre: "Rock",
    vibe: ["grateful", "happy", "calm"],
    coverEmoji: "🌞",
    duration: "3:05",
    samplePath: "/audio/sample-grateful-3.mp3",
    isSample: true,
    bpm: 128,
    accentColor: "#fbbf24",
  },

  // ── Stressed ─────────────────────────────────
  {
    id: "s36",
    title: "Stressed Out",
    artist: "Twenty One Pilots",
    genre: "Alternative",
    vibe: ["stressed", "anxious"],
    coverEmoji: "😤",
    duration: "3:22",
    samplePath: "/audio/sample-stressed-1.mp3",
    isSample: true,
    bpm: 170,
    accentColor: "#fb923c",
  },
  {
    id: "s37",
    title: "Under Pressure",
    artist: "Queen & Bowie",
    genre: "Rock",
    vibe: ["stressed", "energized"],
    coverEmoji: "💎",
    duration: "4:04",
    samplePath: "/audio/sample-stressed-2.mp3",
    isSample: true,
    bpm: 110,
    accentColor: "#e879f9",
  },
  {
    id: "s38",
    title: "Breathin",
    artist: "Ariana Grande",
    genre: "Pop",
    vibe: ["stressed", "anxious"],
    coverEmoji: "💨",
    duration: "3:33",
    samplePath: "/audio/sample-stressed-3.mp3",
    isSample: true,
    bpm: 110,
    accentColor: "#f9a8d4",
  },

  // ── Unmotivated ──────────────────────────────
  {
    id: "s39",
    title: "Eye of the Tiger",
    artist: "Survivor",
    genre: "Rock",
    vibe: ["unmotivated", "energized"],
    coverEmoji: "🐯",
    duration: "4:05",
    samplePath: "/audio/sample-unmotivated-1.mp3",
    isSample: true,
    bpm: 109,
    accentColor: "#fb923c",
  },
  {
    id: "s40",
    title: "Don't Stop Me Now",
    artist: "Queen",
    genre: "Rock",
    vibe: ["unmotivated", "happy"],
    coverEmoji: "🚀",
    duration: "3:29",
    samplePath: "/audio/sample-unmotivated-2.mp3",
    isSample: true,
    bpm: 156,
    accentColor: "#fbbf24",
  },
  {
    id: "s41",
    title: "Stronger",
    artist: "Kanye West",
    genre: "Hip-Hop",
    vibe: ["unmotivated", "energized"],
    coverEmoji: "💪",
    duration: "5:11",
    samplePath: "/audio/sample-unmotivated-3.mp3",
    isSample: true,
    bpm: 104,
    accentColor: "#c084fc",
  },
];

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */
export function getSongsForMood(mood: MoodTag, count = 4): SoundTrack[] {
  const matching = SOUND_DATABASE.filter((s) => s.vibe.includes(mood));
  const shuffled = [...matching].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getCounterMoodSongs(mood: MoodTag, count = 2): SoundTrack[] {
  const counterMap: Record<MoodTag, MoodTag[]> = {
    anxious:     ["calm", "grateful"],
    stressed:    ["calm", "happy"],
    tired:       ["energized", "happy"],
    unmotivated: ["energized", "focused"],
    energized:   ["calm", "focused"],
    focused:     ["happy", "calm"],
    calm:        ["energized", "creative"],
    happy:       ["calm", "focused"],
    creative:    ["focused", "calm"],
    grateful:    ["happy", "energized"],
  };
  const counters = counterMap[mood] || ["happy"];
  const songs = SOUND_DATABASE.filter((s) =>
    s.vibe.some((v) => counters.includes(v))
  );
  return [...songs].sort(() => Math.random() - 0.5).slice(0, count);
}

/** Generate a short beep via Web Audio API (fallback when file is missing). */
export function playTone(
  frequency = 440,
  type: OscillatorType = "sine",
  duration = 1.5
): void {
  if (typeof window === "undefined") return;
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // AudioContext not available – silently ignore
  }
}
