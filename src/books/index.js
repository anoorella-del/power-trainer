// ============================================================
// BOOK REGISTRY — the trilogy of mastery
// Each book shares the identical lesson shape, so every feature
// (Home journey, drills, flashcards, visualization, scheduled
// missions/reflection, spaced repetition) works across all of them.
// Books unlock in sequence (requires: previous book completed).
// ============================================================
import { LAWS as POWER } from "../laws/lawsData.js";
import { LESSONS as NATURE } from "./humanNature.js";
import { LESSONS as WAR } from "./artOfWar.js";

export const BOOKS = [
  {
    id: "power",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    short: "48 Laws of Power",
    lessonNoun: "Law",
    icon: "👑",
    blurb: "Master the timeless strategies of influence, and the games of power people play.",
    lessons: POWER,
    requires: null,
  },
  {
    id: "nature",
    title: "The Laws of Human Nature",
    author: "Robert Greene",
    short: "Laws of Human Nature",
    lessonNoun: "Law",
    icon: "🧠",
    blurb: "Read people's true motives, master your own nature, and see through every mask.",
    lessons: NATURE,
    requires: "power",
  },
  {
    id: "war",
    title: "The Art of War",
    author: "Sun Tzu",
    short: "Art of War",
    lessonNoun: "Chapter",
    icon: "⚔️",
    blurb: "Ancient strategy for modern life — win before you fight, and pick your battles.",
    lessons: WAR,
    requires: "nature",
  },
];

export const BOOK_BY_ID = Object.fromEntries(BOOKS.map((b) => [b.id, b]));

// Find a lesson in any book (for cross-book journal display, etc.)
export const lessonOf = (bookId, n) =>
  BOOK_BY_ID[bookId]?.lessons.find((l) => l.n === n) || null;
