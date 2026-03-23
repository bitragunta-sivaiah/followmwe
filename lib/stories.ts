import type { MoodTag } from "@/types";

export interface MoodStory {
  mood: MoodTag;
  title: string;
  story: string;
  lesson: string;
  affirmation: string;
  breathingExercise?: string;
  tips: string[];
}

export const MOOD_STORIES: Record<MoodTag, MoodStory> = {
  stressed: {
    mood: "stressed",
    title: "The Bamboo in the Storm",
    story: `Deep in a mountain forest, a young bamboo stood trembling as a fierce storm rolled in.
The oak beside it laughed: "You'll snap in moments, little one."

But as the winds howled and the rain lashed, something remarkable happened. The bamboo didn't resist — it bent. It swayed so low its tip almost touched the earth, yet its roots held fast. When the storm passed, it rose again, unbroken.

The oak, rigid and proud, had lost three thick branches.

You are the bamboo right now. The stress you feel is real — it IS a storm. But you were built for this. Your roots — your values, your breath, your body — they are holding you even when you can't feel them.`,
    lesson: "Resilience isn't about being unaffected. It's about bending without breaking.",
    affirmation: "I am flexible and strong. This pressure is temporary — my roots are forever.",
    breathingExercise: "Box Breathing: Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Repeat 4 times.",
    tips: [
      "Write down the 3 things stressing you most — externalising worry reduces its power",
      "Take a 5-minute walk outside; sunlight resets cortisol",
      "Drink a glass of cold water slowly — it activates your parasympathetic system",
      "Say 'I notice I am stressed' instead of 'I am stressed' — small shift, big difference",
      "Put on the 'Breathin' playlist and let your exhale be twice as long as your inhale",
    ],
  },

  anxious: {
    mood: "anxious",
    title: "The Lighthouse Keeper",
    story: `On a stormy coast lived an old lighthouse keeper named Clara. Each night, she climbed the spiral stairs to light the lamp — even when her hands shook, even when she feared the sea would swallow everything.

One anxious night, a young sailor asked her secret.

"I don't fight the fear," Clara said, trimming the wick. "I just take the next step. One step. Then another. The light doesn't need me to be fearless — it just needs me to keep climbing."

The sailor noticed: the light hadn't gone dark in forty years. Not because Clara had no fear — but because she acted anyway, one step at a time.`,
    lesson: "Anxiety whispers 'what if'. The antidote is action — any action, however small.",
    affirmation: "I am safe in this moment. I can handle what comes one step at a time.",
    breathingExercise: "4-7-8 Breath: Inhale 4s → Hold 7s → Exhale 8s. Repeat 3 cycles.",
    tips: [
      "Name what you're anxious about specifically — vague fear grows; named fear shrinks",
      "Ground yourself: 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste",
      "Cold water on wrists or face triggers the dive reflex, slowing heart rate fast",
      "Postpone the worry: 'I'll think about this at 5pm' — surprisingly effective",
      "Move your body — even 10 jumping jacks burns off adrenaline",
    ],
  },

  tired: {
    mood: "tired",
    title: "The River That Rested",
    story: `A great river ran for thousands of miles without stopping. Villages depended on it; it carried boats, fed fish, quenched the thirst of the land.

One dry season, the river slowed. The villagers worried. "Keep flowing!" they cried. But the river had learned something the villagers hadn't: even the mightiest rivers have their still pools, their quiet eddies — places that gather strength before the next rapid.

The river rested in its deep pools. And when the rains came, it surged forward with twice the power, carving new valleys, discovering new paths.

Your tiredness is not failure. It is the deep pool.`,
    lesson: "Rest is not the absence of productivity — it IS the productivity.",
    affirmation: "My body is wise. Resting now is investing in everything I'll do tomorrow.",
    breathingExercise: "Belly Breath: Place hand on stomach. Breathe in through nose, belly rises. Exhale slowly. 5 minutes.",
    tips: [
      "A 20-minute nap (not longer) restores alertness without grogginess",
      "Step outside for 10 minutes — natural light resets your circadian clock",
      "Eat something with protein + complex carbs rather than just sugar",
      "Drink 500ml of water — fatigue is often mild dehydration",
      "Reduce your task list to just ONE must-do today and forgive yourself the rest",
    ],
  },

  unmotivated: {
    mood: "unmotivated",
    title: "Two Minutes",
    story: `There was once a writer who hadn't touched her novel in three months. Every morning she sat at the blank page, and every morning the blankness won.

Then a friend suggested something absurd: "Write for two minutes. Just two. Then stop."

She wrote for two minutes. It felt pointless. But the next day — two more. On day seven, she looked up and found she'd written for forty minutes without noticing.

The secret wasn't willpower. It was gravity. Motion creates motion. The hardest part of a boulder rolling downhill is just getting it past the top.

Two minutes. Start there.`,
    lesson: "Motivation follows action — it almost never precedes it.",
    affirmation: "I don't need to feel ready. I just need to begin.",
    breathingExercise: "Energising Breath: Quick inhale through nose, forceful exhale through mouth. 10 reps.",
    tips: [
      "The 2-minute rule: if it takes under 2 minutes, do it immediately",
      "Change your environment — a new location provides a new mental state",
      "Make the first action ridiculously small (open the document, not 'write the chapter')",
      "Put on your 'Eye of the Tiger' playlist at full volume for 3 minutes",
      "Tell someone what you're going to do — social commitment is powerful fuel",
    ],
  },

  happy: {
    mood: "happy",
    title: "Compound Joy",
    story: `A scientist once studied two groups: one told to 'enjoy' their happiness, one told to 'savour' it — to notice it, name it, let it linger.

After three weeks, the savourers reported happiness that lasted twice as long and felt three times richer. They'd learned to compound joy — like interest in a bank, the more attention you gave it, the more it grew.

You are happy right now. That is real, it is yours, and it deserves your full attention. Let it spread through you like warmth in your chest, like sun on your face.

Don't rush past this. You have earned it.`,
    lesson: "Happiness multiplies when you witness it fully.",
    affirmation: "I deserve this joy. I am letting it fill every part of me.",
    tips: [
      "Share this feeling with someone — expressed happiness is amplified happiness",
      "Write one sentence about what made you happy today and why",
      "Let yourself be silly — happiness loves play",
      "Do something kind for a stranger — it extends the feeling for both of you",
      "This is a great mood to tackle something you've been avoiding!",
    ],
  },

  calm: {
    mood: "calm",
    title: "Lake at Dawn",
    story: `Before the birds wake, a lake is perfectly still. Every tree reflected. Every star mirrored. Nothing is lost in the water, nothing distorted.

This is not emptiness — it is presence. The lake is fully alive, fully aware, fully itself.

You are in your lake state right now. This is not nothing — it is everything. The clarity you feel is rare and precious. From here, you can see yourself truly.

Breathe it in. There is nowhere to be but here.`,
    lesson: "Calm is not absence of feeling — it is clarity of being.",
    affirmation: "I am at peace. My presence is enough.",
    tips: [
      "This is the ideal state for deep, focused work — use it",
      "Capture this feeling: write what calm feels like in your body",
      "Make one important decision from this state — it will be wiser",
      "Take a gentle walk and notice the small beautiful things",
    ],
  },

  focused: {
    mood: "focused",
    title: "The Archer's Breath",
    story: `The master archer Kyudo was asked: "How do you never miss?"

"I do not aim at the target," she said. "I aim at my breath. When my breath is still, my body is still. When my body is still, my arrow finds its own way home."

Her student shot five arrows trying to find the target. She shot five into perfect stillness — and all five flew true.

You are in that stillness right now. The target is already there. Trust the state you are in — it is a gift.`,
    lesson: "Focus is not effort. It is the absence of resistance.",
    affirmation: "My mind is clear and sharp. I can accomplish anything I set it to.",
    tips: [
      "Set a Pomodoro: 25 minutes deep work, 5-minute break — protect this state",
      "Close notifications completely for your next hour",
      "Write down your ONE most important task right now",
      "This is your peak — schedule your hardest work for this window",
    ],
  },

  energized: {
    mood: "energized",
    title: "The Spark",
    story: `In a city of a million lanterns, there was one that burned brighter than the rest. Not because it had more oil, but because its flame touched the wicks of everything around it — it gave its light freely and somehow burned stronger for it.

Energy, unlike money, does not diminish when shared. When you move with energy, you energise those around you. When you build with energy, the building gains your fire.

This is your moment. The spark is yours. Use it.`,
    lesson: "Energy shared is energy multiplied.",
    affirmation: "I am alive with possibility. My energy is a gift I give to everything I touch.",
    tips: [
      "Channel this into your most creative or ambitious project",
      "Exercise if you haven't — it'll double this feeling",
      "Inspire someone else — share your energy",
      "Write down three bold ideas you've been avoiding thinking about",
    ],
  },

  creative: {
    mood: "creative",
    title: "The Painter's Accident",
    story: `Hokusai, the great Japanese painter, knocked over his ink pot one morning. As the dark pool spread across the rice paper, he didn't reach for a cloth — he picked up a feather.

From the accident, he painted what became one of his masterpieces. Later he wrote: "The mistake showed me a shape I would never have imagined."

Creativity is not order imposing itself on chaos. It is the willingness to follow chaos until it reveals its secret order.

You are in that space now. Don't plan — make. Don't perfect — begin.`,
    lesson: "Your best creative work lives just past the edge of your plan.",
    affirmation: "I trust my creative instincts. My ideas are worth exploring.",
    tips: [
      "Work in short, uninhibited bursts — no editing, just creating",
      "Switch medium: if you normally write, draw; if you normally draw, make music",
      "Take voice notes of every idea, no matter how wild",
      "Your creative mood is a limited window — start the thing now",
    ],
  },

  grateful: {
    mood: "grateful",
    title: "The Debt That Grows",
    story: `A philosopher wrote: "Gratitude is the only debt that makes you richer when you pay it."

Unlike money, which diminishes when given, gratitude grows when expressed. A scientist proved this: people who wrote three new things they were grateful for each day for 21 days rewired their brains toward optimism that persisted for months after they stopped.

You feel it right now — that warmth, that quiet fullness. Let it be deliberate. Name what you're grateful for. Say it aloud if you can.

This feeling is not passive. It is the most productive state the human brain can occupy.`,
    lesson: "Gratitude is a practice that pays compound interest on your wellbeing.",
    affirmation: "My life is full of gifts. The more I notice them, the more they grow.",
    tips: [
      "Write down 3 specific things you're grateful for RIGHT NOW",
      "Tell someone you appreciate them — don't delay",
      "This is a wonderful state for reflection and journalling",
      "Grateful people sleep better — write in your journal tonight",
    ],
  },
};
