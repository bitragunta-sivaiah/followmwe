# Follow Me 🚀
### *Your Day, Elevated*

A production-grade, full-day productivity companion — built with Next.js 14, Tailwind CSS, Framer Motion, Zustand, and Lucide icons.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📅 **Today View** | Daily overview with progress ring, greeting, AI suggestions |
| ✅ **Task Management** | Full CRUD, drag-to-reorder, date navigation, priority + category |
| 🎭 **Mood Journal** | Log mood + energy, get personalized song recommendations |
| 🎵 **Mood Music** | 40+ curated songs matched to your emotional state |
| 🔮 **AI Insights** | Pattern detection from your past records — auto-generated insights |
| 🎨 **5 Color Themes** | Aurora, Midnight, Ember, Forest, Ocean — all fully dynamic |
| 📱 **Mobile-First** | Bottom navigation, safe-area support, swipeable sheets |
| 💾 **Persistent Storage** | Zustand + localStorage — everything saves automatically |

---

## 🗂️ Project Structure

```
followme/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Main app shell + view router
│   └── globals.css         # Global CSS + theme variables + utilities
│
├── components/
│   ├── layout/
│   │   ├── BottomNav.tsx   # Mobile bottom navigation with spring animations
│   │   └── ThemeProvider.tsx # Applies CSS variables on theme change
│   ├── features/
│   │   ├── TodayView.tsx   # Main Today dashboard
│   │   ├── TasksView.tsx   # Full task list with date nav + filters
│   │   ├── MoodView.tsx    # Mood journal with song playlists
│   │   ├── InsightsView.tsx # AI analytics + day history
│   │   └── ProfileView.tsx  # User profile + theme + schedule prefs
│   └── ui/
│       ├── Logo.tsx        # Animated SVG logo component
│       ├── TaskCard.tsx    # Individual task card with status cycle
│       ├── SongCard.tsx    # Song recommendation card
│       ├── TaskModal.tsx   # Bottom sheet for adding/editing tasks
│       └── MoodModal.tsx   # 2-step mood logger with song reveal
│
├── store/
│   └── useAppStore.ts      # Zustand global store (persisted)
│
├── lib/
│   ├── themes.ts           # 5 theme configs + applyTheme()
│   ├── songs.ts            # 40+ song database + mood matching
│   └── insights.ts         # AI insight generation from day records
│
├── types/
│   └── index.ts            # All TypeScript types
│
└── public/
    ├── logo.svg            # Full horizontal logo (240×80)
    └── logo-icon.svg       # Icon-only square logo (64×64)
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 🎨 Color Themes

| Theme | Accent | Vibe |
|---|---|---|
| 🌌 **Aurora** | Teal `#38d7b9` | Northern lights on deep navy |
| 🌙 **Midnight** | Gold `#fbbf24` | Moonlit dark, indigo + gold |
| 🔥 **Ember** | Coral `#fb7132` | Warm fire on charcoal |
| 🌿 **Forest** | Lime `#4ade80` | Deep woods on pure dark green |
| 🌊 **Ocean** | Cyan `#22d3ee` | Deep sea on dark blue |

Switch themes from the **Profile** tab — changes apply instantly with CSS custom properties.

---

## 📦 Dependencies

```json
{
  "next": "14.x",
  "react": "18.x",
  "framer-motion": "11.x",
  "lucide-react": "0.263.x",
  "zustand": "4.x",
  "date-fns": "3.x",
  "clsx": "2.x",
  "tailwind-merge": "2.x"
}
```

---

## 🧠 AI Insights Logic

The `lib/insights.ts` module analyzes your `DayRecord[]` history to surface:

- **Completion rate trends** — rewards high achievers, gently nudges underperformers
- **Low energy warnings** — detects multi-day energy slumps
- **Best day patterns** — identifies your peak productivity days
- **Category dominance** — flags when one area (e.g. "work") crowds out everything else
- **Focus time extremes** — warns of overwork OR underwork
- **Weekend productivity patterns** — detects non-traditional scheduling instincts

Insights are regenerated every time you add/edit a task, log a mood, or open the insights tab.

---

## 🎵 Mood Music System

Songs are matched via a `vibe[]` tag array on each track. The system returns:

1. **Perfect match** — songs that directly match your current mood
2. **Lift tracks** — songs designed to gently shift your emotional state upward

40+ tracks across Hip-Hop, Rock, Folk, Classical, Indie, Jazz, R&B, Ambient, and Cinematic genres.

---

## 📱 Mobile Design

- Fixed bottom navigation with `framer-motion` `layoutId` indicator
- Bottom sheets for task/mood entry with spring animations
- `env(safe-area-inset-bottom)` for iPhone notch/home indicator support
- `max-w-lg` container for tablet/desktop centering
- Touch-optimized tap targets (44px+ minimum)

---

## 🛠️ Extending

**Add a new theme:**
Edit `lib/themes.ts` — add an entry to `THEMES` with the `ThemeName` union type.

**Add songs:**
Edit `lib/songs.ts` — push entries to `SONG_DATABASE` with appropriate `vibe[]` tags.

**Add insight rules:**
Edit `lib/insights.ts` — add logic inside `generateInsights()`.

---

*Follow Me — built for focused, intentional living* ✨
