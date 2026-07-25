import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { BOOKS, BOOK_BY_ID, lessonOf } from "../books/index.js";
import { supabase, isSupabaseConfigured, loadProgress, saveProgress, subscribeProgress } from "../supabaseClient.js";

// ============================================================
// 48 LAWS OF POWER — DAILY TRAINER
// Law of the day + Leitner-box spaced repetition on scenarios +
// daily micro-practice + reflection journal + mastery library.
// ============================================================

const STORAGE_KEY = "tfg_48laws_v1";
const BOX_INTERVALS = [1, 2, 4, 7, 14, 30]; // days until next review for box 1..6
const MAX_BOX = 6;
const SESSION_SIZE = 10; // up to 10 questions per drill session
const XP_VALUES = { correct: 10, wrong: 4, practice: 15, journal: 10, visualize: 12 };

const GOLD = "#C9A227";
const GOLD_GRAD = "linear-gradient(135deg, #C9A227, #8A6D1D)";

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const addDays = (dateStr, days) => {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const daysBetween = (a, b) =>
  Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000);

const DEFAULT_STATE = {
  startDate: null,
  streak: 0,
  bestStreak: 0,
  lastActive: null,
  srs: {}, // { [lawN]: { box, due, correct, wrong, attempts } } — shared by drills + flashcards
  journal: [], // { id, date, lawN, text }
  practiceDone: {}, // legacy: { [dateStr]: true }
  missionLog: {}, // { "book:lawN|date": true } — scheduled missions per lesson per day
  visualized: {}, // { "book:lawN|date": true } — visualization rehearsals
  journey: {}, // { "book|date": { learn, practice, cards } } — daily-journey step completion
  xp: 0,
  nextJournalId: 1,
  activeBook: "power", // which book (course) the user is currently on
  bookStart: {}, // { [bookId]: startDate } — day counter per book
};

// Migrate legacy single-book state to the book-scoped format (idempotent).
const migrate = (s) => {
  if (!s || typeof s !== "object") return { ...DEFAULT_STATE };
  const out = { ...DEFAULT_STATE, ...s };
  if (out.srs) {
    const srs = {};
    for (const [k, v] of Object.entries(out.srs)) srs[/^\d+$/.test(k) ? `power:${k}` : k] = v;
    out.srs = srs;
  }
  for (const field of ["missionLog", "visualized"]) {
    if (out[field]) {
      const m = {};
      for (const [k, v] of Object.entries(out[field])) m[/^\d+\|/.test(k) ? `power:${k}` : k] = v;
      out[field] = m;
    }
  }
  if (out.journey) {
    const jn = {};
    for (const [k, v] of Object.entries(out.journey)) jn[/^\d{4}-\d{2}-\d{2}$/.test(k) ? `power|${k}` : k] = v;
    out.journey = jn;
  }
  if (Array.isArray(out.journal)) out.journal = out.journal.map((j) => (j.bookId ? j : { ...j, bookId: "power" }));
  if (!out.bookStart) out.bookStart = {};
  if (out.startDate && !out.bookStart.power) out.bookStart = { ...out.bookStart, power: out.startDate };
  if (!out.activeBook) out.activeBook = "power";
  return out;
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return migrate({ ...DEFAULT_STATE, ...JSON.parse(raw) });
  } catch { /* localStorage unavailable */ }
  return { ...DEFAULT_STATE };
};

// Union-merge two progress states so syncing across devices never loses data:
// take the furthest-along value for each field (highest streak/xp/box, union of
// journal entries and completed missions).
const mergeStates = (a, b) => {
  if (!a) return b;
  if (!b) return a;
  const srs = { ...(a.srs || {}) };
  for (const [n, s] of Object.entries(b.srs || {})) {
    const cur = srs[n];
    srs[n] = !cur ? s : {
      box: Math.max(cur.box || 0, s.box || 0),
      due: (cur.due || "") > (s.due || "") ? cur.due : s.due,
      correct: Math.max(cur.correct || 0, s.correct || 0),
      wrong: Math.max(cur.wrong || 0, s.wrong || 0),
      attempts: Math.max(cur.attempts || 0, s.attempts || 0),
    };
  }
  const jmap = new Map();
  [...(a.journal || []), ...(b.journal || [])].forEach((j) => jmap.set(`${j.date}|${j.id}`, j));
  const journal = [...jmap.values()].sort((x, y) => `${y.date}${y.id}`.localeCompare(`${x.date}${x.id}`));
  const journey = { ...(a.journey || {}) };
  for (const [d, flags] of Object.entries(b.journey || {})) journey[d] = { ...(journey[d] || {}), ...flags };
  const bookStart = { ...(a.bookStart || {}) };
  for (const [bid, d] of Object.entries(b.bookStart || {})) bookStart[bid] = bookStart[bid] ? (bookStart[bid] < d ? bookStart[bid] : d) : d;
  return {
    ...a, ...b,
    startDate: a.startDate && b.startDate ? (a.startDate < b.startDate ? a.startDate : b.startDate) : (a.startDate || b.startDate),
    streak: Math.max(a.streak || 0, b.streak || 0),
    bestStreak: Math.max(a.bestStreak || 0, b.bestStreak || 0),
    xp: Math.max(a.xp || 0, b.xp || 0),
    lastActive: (a.lastActive || "") > (b.lastActive || "") ? a.lastActive : b.lastActive,
    srs,
    journal,
    practiceDone: { ...(a.practiceDone || {}), ...(b.practiceDone || {}) },
    missionLog: { ...(a.missionLog || {}), ...(b.missionLog || {}) },
    visualized: { ...(a.visualized || {}), ...(b.visualized || {}) },
    journey,
    activeBook: b.activeBook || a.activeBook || "power",
    bookStart,
    nextJournalId: Math.max(a.nextJournalId || 1, b.nextJournalId || 1),
  };
};

export default function PowerLawsView({ T, isMobile, toast, theme, onToggleTheme }) {
  const [state, setState] = useState(loadState);
  const [tab, setTab] = useState("home");
  const [openStep, setOpenStep] = useState(null); // Home accordion: which step is expanded (null = auto)
  const [booksOpen, setBooksOpen] = useState(false); // book-switcher modal
  const [detailLaw, setDetailLaw] = useState(null); // law object for library modal
  const [reflection, setReflection] = useState("");

  // Drill session state
  const [session, setSession] = useState(null); // { queue: [lawN], idx, results: [{lawN, correct}] }
  const [picked, setPicked] = useState(null); // selected option index for current scenario
  const [revealed, setRevealed] = useState(false);

  const today = todayStr();

  // ---- Active book (the trilogy) ----
  const activeBook = (state.activeBook && BOOK_BY_ID[state.activeBook]?.lessons.length) ? state.activeBook : "power";
  const book = BOOK_BY_ID[activeBook] || BOOKS[0];
  const LESSONS = book.lessons;
  const lessonCount = LESSONS.length || 1;
  const lessonNoun = book.lessonNoun; // "Law" or "Chapter"
  const LESSON_BY_N = useMemo(() => Object.fromEntries(LESSONS.map((l) => [l.n, l])), [LESSONS]);

  // Initialize start dates (global + per active book) on first visit / book switch
  useEffect(() => {
    setState((s) => {
      const patch = {};
      if (!s.startDate) patch.startDate = today;
      if (!s.bookStart || !s.bookStart[activeBook]) patch.bookStart = { ...(s.bookStart || {}), [activeBook]: today };
      return Object.keys(patch).length ? { ...s, ...patch } : s;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBook]);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* localStorage unavailable */ }
  }, [state]);

  const startDate = state.bookStart?.[activeBook] || state.startDate || today;
  const dayNumber = daysBetween(startDate, today) + 1; // day 1 on the first day of this book
  const lawOfDay = LESSONS[(dayNumber - 1) % lessonCount] || LESSONS[0];
  const cycle = Math.floor((dayNumber - 1) / lessonCount) + 1;

  const getSrs = useCallback(
    (n) => state.srs[`${activeBook}:${n}`] || { box: 0, due: today, correct: 0, wrong: 0, attempts: 0 },
    [state.srs, today, activeBook]
  );

  const dueLaws = useMemo(
    () =>
      LESSONS.filter((l) => {
        const s = state.srs[`${activeBook}:${l.n}`];
        return s && s.box > 0 && s.box < MAX_BOX && s.due <= today;
      }).map((l) => l.n),
    [state.srs, today, activeBook, LESSONS]
  );

  const masteredCount = useMemo(
    () => LESSONS.filter((l) => (state.srs[`${activeBook}:${l.n}`]?.box || 0) >= MAX_BOX - 1).length,
    [state.srs, activeBook, LESSONS]
  );

  const touchedCount = useMemo(
    () => LESSONS.filter((l) => (state.srs[`${activeBook}:${l.n}`]?.attempts || 0) > 0).length,
    [state.srs, activeBook, LESSONS]
  );

  const accuracy = useMemo(() => {
    let c = 0, w = 0;
    LESSONS.forEach((l) => { const s = state.srs[`${activeBook}:${l.n}`]; if (s) { c += s.correct || 0; w += s.wrong || 0; } });
    return c + w === 0 ? null : Math.round((c / (c + w)) * 100);
  }, [state.srs, activeBook, LESSONS]);

  // ---- Streak + XP on any activity ----
  const registerActivity = useCallback((xpGain) => {
    setState((s) => {
      let { streak, bestStreak, lastActive } = s;
      if (lastActive !== today) {
        streak = lastActive === addDays(today, -1) ? streak + 1 : 1;
        bestStreak = Math.max(bestStreak, streak);
      }
      return { ...s, streak, bestStreak, lastActive: today, xp: s.xp + xpGain };
    });
  }, [today]);

  // ---- Books: unlock, progress, switching ----
  const bookComplete = (bookId) => {
    const b = BOOK_BY_ID[bookId];
    if (!b || !b.lessons.length) return false;
    return b.lessons.every((l) => (state.srs[`${bookId}:${l.n}`]?.attempts || 0) >= 1);
  };
  const bookUnlocked = (bookId) => {
    const b = BOOK_BY_ID[bookId];
    if (!b) return false;
    return !b.requires || bookComplete(b.requires);
  };
  const bookProgress = (bookId) => {
    const b = BOOK_BY_ID[bookId];
    const total = b.lessons.length || 1;
    let engaged = 0, mastered = 0;
    b.lessons.forEach((l) => { const s = state.srs[`${bookId}:${l.n}`]; if (s?.attempts) engaged++; if ((s?.box || 0) >= MAX_BOX - 1) mastered++; });
    return { total, engaged, mastered };
  };
  const switchBook = (bookId) => {
    if (!bookUnlocked(bookId)) return;
    setState((s) => ({ ...s, activeBook: bookId, bookStart: s.bookStart?.[bookId] ? s.bookStart : { ...(s.bookStart || {}), [bookId]: today } }));
    setSession(null); setCards(null); setOpenStep(null); setReflectLawN(null); setTab("home"); setBooksOpen(false);
    toast?.(`Switched to ${BOOK_BY_ID[bookId].short}`, "success");
  };

  // ---- Daily journey step completion (per book, per day) ----
  const journeyKey = `${activeBook}|${today}`;
  const markJourney = useCallback((step) => {
    const jk = `${activeBook}|${today}`;
    setState((s) => ({ ...s, journey: { ...(s.journey || {}), [jk]: { ...((s.journey || {})[jk] || {}), [step]: true } } }));
  }, [today, activeBook]);

  // ---- SRS recall handling (shared by scenario drills AND flashcards) ----
  // A correct recall only advances the memory ladder when the law is actually
  // due (or brand-new). Recalling a law you already reviewed today is "extra
  // practice" — it still counts stats, but doesn't double-advance the schedule,
  // so drills and flashcards feed one honest schedule per law.
  const recordAnswer = useCallback((lawN, isCorrect) => {
    const k = `${activeBook}:${lawN}`;
    setState((s) => {
      const cur = s.srs[k] || { box: 0, due: today, correct: 0, wrong: 0, attempts: 0 };
      const dueOrNew = cur.box === 0 || (cur.due || today) <= today;
      let box = cur.box, due = cur.due;
      if (isCorrect) {
        if (dueOrNew) {
          box = Math.min(cur.box + 1, MAX_BOX);
          due = addDays(today, BOX_INTERVALS[Math.min(box, BOX_INTERVALS.length) - 1]);
        }
      } else {
        box = 1;
        due = addDays(today, BOX_INTERVALS[0]);
      }
      return {
        ...s,
        srs: {
          ...s.srs,
          [k]: {
            box,
            due,
            correct: cur.correct + (isCorrect ? 1 : 0),
            wrong: cur.wrong + (isCorrect ? 0 : 1),
            attempts: cur.attempts + 1,
          },
        },
      };
    });
    registerActivity(isCorrect ? XP_VALUES.correct : XP_VALUES.wrong);
  }, [today, registerActivity, activeBook]);

  // ---- Drill session ----
  // A session is a fixed list of QUESTIONS, each { lawN, scenarioIdx }, decided
  // up front. The displayed scenario never changes while you answer it — this is
  // what prevents the "answer swaps under me / marked wrong" bug.
  const buildQuestions = useCallback((lawNs, count) => {
    // Interleave one question per law per round (mixing laws aids memory), then
    // cycle for additional scenarios within each law until we reach `count`.
    const used = {};
    const questions = [];
    let guard = 0;
    while (questions.length < count && guard < 40) {
      let addedThisRound = 0;
      for (const n of lawNs) {
        if (questions.length >= count) break;
        const law = LESSON_BY_N[n];
        if (!law) continue;
        const u = used[n] || 0;
        if (u >= law.scenarios.length) continue; // this law's scenarios exhausted
        const base = getSrs(n).attempts;
        questions.push({ lawN: n, scenarioIdx: (base + u) % law.scenarios.length });
        used[n] = u + 1;
        addedThisRound++;
      }
      if (addedThisRound === 0) break;
      guard++;
    }
    return questions;
  }, [getSrs, LESSON_BY_N]);

  const startSession = useCallback((questions) => {
    if (!questions.length) return;
    setSession({ questions, idx: 0, results: [] });
    setPicked(null);
    setRevealed(false);
  }, []);

  const startDailySession = useCallback(() => {
    // Priority order: laws due for spaced-repetition review (past laws you're
    // about to forget) first, then today's law, then unseen laws — up to 10
    // questions total. This is how a law from Day 1 resurfaces on Day 35.
    const order = [...dueLaws];
    if (!order.includes(lawOfDay.n)) order.push(lawOfDay.n);
    LESSONS.forEach((l) => { if (!state.srs[`${activeBook}:${l.n}`] && !order.includes(l.n)) order.push(l.n); });
    startSession(buildQuestions(order, SESSION_SIZE));
  }, [dueLaws, lawOfDay.n, state.srs, startSession, buildQuestions, LESSONS, activeBook]);

  const currentQuestion = session && session.idx < session.questions.length ? session.questions[session.idx] : null;
  const currentLaw = currentQuestion ? LESSON_BY_N[currentQuestion.lawN] : null;
  const currentScenario = currentQuestion ? currentLaw.scenarios[currentQuestion.scenarioIdx] : null;

  const answerScenario = (optIdx) => {
    if (revealed || !currentScenario) return;
    setPicked(optIdx);
    setRevealed(true);
    const isCorrect = optIdx === currentScenario.correct;
    recordAnswer(currentLaw.n, isCorrect);
    setSession((sess) => ({
      ...sess,
      results: [...sess.results, { lawN: currentLaw.n, correct: isCorrect }],
    }));
  };

  const nextInSession = () => {
    setPicked(null);
    setRevealed(false);
    if (session && session.idx + 1 >= session.questions.length) markJourney("practice");
    setSession((sess) => ({ ...sess, idx: sess.idx + 1 }));
  };

  const sessionDone = session && session.idx >= session.questions.length;

  // ---- Missions (scheduled per law, per day) ----
  const dayKey = (n) => `${activeBook}:${n}|${today}`;
  const isMissionDone = (n) => !!(state.missionLog && state.missionLog[dayKey(n)]);
  const completeMission = (n) => {
    if (isMissionDone(n)) return;
    setState((s) => ({ ...s, missionLog: { ...(s.missionLog || {}), [dayKey(n)]: true } }));
    registerActivity(XP_VALUES.practice);
    toast?.("Mission done — the law moves from idea into action", "success");
  };

  // ---- Visualization (mental rehearsal, per law, per day) ----
  const isVisualized = (n) => !!(state.visualized && state.visualized[dayKey(n)]);
  const completeVisualization = (n) => {
    if (isVisualized(n)) return;
    setState((s) => ({ ...s, visualized: { ...(s.visualized || {}), [dayKey(n)]: true } }));
    registerActivity(XP_VALUES.visualize);
    toast?.("Rehearsed — you've walked the move before you'll need it", "success");
  };
  const visualizationSteps = (law) => {
    const sc = law.scenarios[0];
    return [
      { icon: "🌬️", text: `Take one slow breath and settle in. Picture the moment clearly: ${sc.text}` },
      { icon: "🌊", text: "Feel the familiar pull to react the ordinary way — and let it pass without acting on it." },
      { icon: "♟️", text: `Now watch yourself, calm and deliberate, make the move: ${law.keyMove}` },
      { icon: "✨", text: `See how it changes everything. ${law.essence}` },
      { icon: "🔁", text: "Run it once more, start to finish — then carry that picture into your day." },
    ];
  };

  // ---- Journal / reflection (works for today's law AND scheduled past laws) ----
  const [reflectLawN, setReflectLawN] = useState(null); // null = today's law
  const saveReflectionFor = (lawN) => {
    const text = reflection.trim();
    if (!text) return;
    setState((s) => ({
      ...s,
      journal: [{ id: s.nextJournalId, date: today, bookId: activeBook, lawN, text }, ...s.journal],
      nextJournalId: s.nextJournalId + 1,
    }));
    registerActivity(XP_VALUES.journal);
    setReflection("");
    setReflectLawN(null);
    toast?.("Reflection saved to your journal", "success");
  };

  // ---- Flashcards (spaced recall of the essence / key move / reversal) ----
  const CARD_KINDS = ["essence", "keyMove", "reversal"];
  const CARD_PROMPT = { essence: "What's the core idea?", keyMove: "What's the key move?", reversal: "When does it backfire — the reversal?" };
  const [cards, setCards] = useState(null); // { deck:[{lawN,kind}], idx, flipped, results:[] }
  const [vizLawN, setVizLawN] = useState(null); // Visualize tab selection (null = today's law)
  const buildCards = useCallback((count) => {
    const order = [...dueLaws];
    if (!order.includes(lawOfDay.n)) order.push(lawOfDay.n);
    LESSONS.forEach((l) => { if (!state.srs[`${activeBook}:${l.n}`] && !order.includes(l.n)) order.push(l.n); });
    const deck = [];
    for (const n of order) {
      if (deck.length >= count) break;
      const kind = CARD_KINDS[(state.srs[`${activeBook}:${n}`]?.attempts || 0) % CARD_KINDS.length];
      deck.push({ lawN: n, kind });
    }
    return deck;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dueLaws, lawOfDay.n, state.srs]);
  const startCards = () => {
    const deck = buildCards(SESSION_SIZE);
    if (deck.length) setCards({ deck, idx: 0, flipped: false, results: [] });
  };
  const gradeCard = (success) => {
    const c = cards.deck[cards.idx];
    recordAnswer(c.lawN, success);
    if (cards.idx + 1 >= cards.deck.length) markJourney("cards");
    setCards((cs) => ({ ...cs, results: [...cs.results, { lawN: c.lawN, success }], idx: cs.idx + 1, flipped: false }));
  };
  const cardsDone = cards && cards.idx >= cards.deck.length;

  const deleteJournalEntry = (id) => {
    setState((s) => ({ ...s, journal: s.journal.filter((j) => j.id !== id) }));
  };

  const journaledToday = state.journal.some((j) => j.date === today);

  // ---- Backup & restore (data safety / manual cross-device transfer) ----
  const importInputRef = useRef(null);
  const exportProgress = async () => {
    const json = JSON.stringify(state, null, 2);
    const filename = `48-laws-progress-${today}.json`;
    // In the Claude sandbox, use the downloads capability; on the deployed
    // site, fall back to a normal browser download.
    if (typeof window !== "undefined" && window.claude?.downloads?.save) {
      try {
        await window.claude.downloads.save({ filename, data: json });
        toast?.("Backup saved", "success");
      } catch (e) {
        if (e?.code !== "declined") toast?.("Couldn't save the backup", "error");
      }
      return;
    }
    try {
      const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      toast?.("Backup downloaded", "success");
    } catch {
      toast?.("Couldn't export", "error");
    }
  };
  const importProgress = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== "object" || !("srs" in data)) {
          toast?.("That file isn't a valid 48 Laws backup", "error");
          return;
        }
        setState({ ...DEFAULT_STATE, ...data });
        toast?.("Progress restored from backup", "success");
      } catch {
        toast?.("Couldn't read that file", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // ============================================================
  // CLOUD SYNC (Supabase) — accounts + cross-device progress
  // Gracefully inert when Supabase isn't configured (local-only build).
  // ============================================================
  const [user, setUser] = useState(null);
  const [syncState, setSyncState] = useState("idle"); // idle | loading | saving | synced | error
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // login | signup
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const stateRef = useRef(state);
  const skipCloudPush = useRef(false);
  const cloudSaveTimer = useRef(null);
  useEffect(() => { stateRef.current = state; });

  // Track the signed-in user
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  // On sign-in: merge cloud ⇄ local, converge, then subscribe for live updates
  useEffect(() => {
    if (!isSupabaseConfigured || !user) return;
    let unsub = () => {};
    let cancelled = false;
    (async () => {
      setSyncState("loading");
      const cloudRaw = await loadProgress(user.id);
      const cloud = cloudRaw?.data ? { ...cloudRaw, data: migrate(cloudRaw.data) } : cloudRaw;
      if (cancelled) return;
      const merged = mergeStates(stateRef.current, cloud?.data || null);
      skipCloudPush.current = true;
      setState(merged);
      await saveProgress(user.id, merged); // converge both sides
      if (cancelled) return;
      setSyncState("synced");
      unsub = subscribeProgress(user.id, (remote) => {
        skipCloudPush.current = true;
        setState((local) => mergeStates(local, migrate(remote)));
      });
    })();
    return () => { cancelled = true; unsub(); };
  }, [user]);

  // Push local changes up (debounced) while signed in
  useEffect(() => {
    if (!isSupabaseConfigured || !user) return;
    if (skipCloudPush.current) { skipCloudPush.current = false; return; }
    clearTimeout(cloudSaveTimer.current);
    setSyncState("saving");
    cloudSaveTimer.current = setTimeout(() => {
      saveProgress(user.id, stateRef.current).then(({ error }) => setSyncState(error ? "error" : "synced"));
    }, 1200);
    return () => clearTimeout(cloudSaveTimer.current);
  }, [state, user]);

  const doAuth = async () => {
    if (!authEmail.trim() || !authPassword) { toast?.("Enter your email and password", "error"); return; }
    setAuthBusy(true);
    try {
      const email = authEmail.trim();
      const { data, error } = authMode === "signup"
        ? await supabase.auth.signUp({ email, password: authPassword })
        : await supabase.auth.signInWithPassword({ email, password: authPassword });
      if (error) throw error;
      if (authMode === "signup" && !data.session) {
        toast?.("Account created — check your email to confirm, then sign in", "info");
      } else {
        toast?.("Signed in — your progress now syncs across devices", "success");
      }
      setAuthOpen(false);
      setAuthPassword("");
    } catch (e) {
      toast?.(e.message || "Sign-in failed", "error");
    }
    setAuthBusy(false);
  };

  const doMagicLink = async () => {
    if (!authEmail.trim()) { toast?.("Enter your email first", "error"); return; }
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({ email: authEmail.trim(), options: { emailRedirectTo: window.location.origin } });
      if (error) throw error;
      toast?.("Magic link sent — check your email to sign in", "success");
      setAuthOpen(false);
    } catch (e) {
      toast?.(e.message || "Couldn't send the link", "error");
    }
    setAuthBusy(false);
  };

  const doSignOut = async () => {
    await supabase.auth.signOut();
    setSyncState("idle");
    toast?.("Signed out — your progress stays saved on this device", "info");
  };

  const syncLabel = { idle: "Sign in to sync", loading: "Syncing…", saving: "Saving…", synced: "Synced", error: "Sync error" };

  // ============================================================
  // STYLES
  // ============================================================
  const card = {
    background: T.card,
    border: `1px solid ${T.cardBorder}`,
    borderRadius: 16,
    padding: isMobile ? 16 : 22,
  };
  const h2 = { fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: T.heading };
  const label = { fontSize: 10, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: T.dimText };

  const MasteryBar = ({ n, width = "100%" }) => {
    const box = getSrs(n).box;
    return (
      <div style={{ width, height: 5, background: T.inputBg, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${(box / MAX_BOX) * 100}%`, height: "100%", background: GOLD_GRAD, borderRadius: 3, transition: "width 0.4s ease" }} />
      </div>
    );
  };

  const LawBadge = ({ n, size = 44 }) => (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, background: GOLD_GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: size * 0.4, color: "#0A0E17", flexShrink: 0 }}>
      {n}
    </div>
  );

  // ============================================================
  // SCENARIO CARD (shared by Today quick-drill and Drill session)
  // ============================================================
  const ScenarioCard = ({ law, scenario, pickedIdx, isRevealed, onPick, onNext, nextLabel }) => (
    <div>
      <div style={{ fontSize: 14, color: T.text, lineHeight: 1.7, marginBottom: 16 }}>{scenario.text}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {scenario.options.map((opt, i) => {
          const isCorrect = i === scenario.correct;
          const isPicked = i === pickedIdx;
          let bg = T.inputBg, border = T.cardBorder, color = T.text;
          if (isRevealed) {
            if (isCorrect) { bg = "rgba(16,185,129,0.14)"; border = "#10B981"; color = T.heading; }
            else if (isPicked) { bg = "rgba(239,68,68,0.12)"; border = "#EF4444"; }
            else { color = T.muted; }
          }
          return (
            <button
              key={i}
              className="btn"
              onClick={() => onPick(i)}
              disabled={isRevealed}
              style={{ textAlign: "left", padding: "12px 14px", borderRadius: 10, background: bg, border: `1px solid ${border}`, color, fontSize: 13, lineHeight: 1.55, cursor: isRevealed ? "default" : "pointer" }}
            >
              <span style={{ fontWeight: 700, marginRight: 8, color: isRevealed && isCorrect ? "#10B981" : T.dimText }}>{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          );
        })}
      </div>
      {isRevealed && (
        <div style={{ marginTop: 14, padding: "13px 15px", borderRadius: 10, background: pickedIdx === scenario.correct ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.07)", border: `1px solid ${pickedIdx === scenario.correct ? "rgba(16,185,129,0.35)" : "rgba(239,68,68,0.3)"}`, animation: "fadeIn 0.3s ease" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: pickedIdx === scenario.correct ? "#10B981" : "#EF4444", marginBottom: 5 }}>
            {pickedIdx === scenario.correct ? "✓ Well played" : "✗ Not the power move"}
          </div>
          <div style={{ fontSize: 13, color: T.text, lineHeight: 1.65 }}>{scenario.why}</div>
          <div style={{ fontSize: 11, color: T.muted, marginTop: 8, fontStyle: "italic" }}>{lessonNoun} {law.n} — {law.title}</div>
          {onNext && (
            <button className="btn" onClick={onNext} style={{ marginTop: 12, padding: "9px 22px", borderRadius: 9, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700 }}>
              {nextLabel || "Next →"}
            </button>
          )}
        </div>
      )}
    </div>
  );

  // ---- Home step content renderers ----
  const renderLearnStep = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ fontSize: 14, color: T.text, lineHeight: 1.75 }}>{lawOfDay.essence}</p>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 10 }}>
        <div style={{ padding: "12px 14px", borderRadius: 10, background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.25)" }}>
          <div style={{ ...label, color: GOLD, marginBottom: 5 }}>⚔️ The Move</div>
          <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>{lawOfDay.keyMove}</div>
        </div>
        <div style={{ padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}` }}>
          <div style={{ ...label, marginBottom: 5 }}>⚖️ The Reversal</div>
          <div style={{ fontSize: 13, color: T.secondary, lineHeight: 1.6 }}>{lawOfDay.reversal}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 11, color: T.dimText }}>Mastery</span>
        <div style={{ flex: 1, maxWidth: 160 }}><MasteryBar n={lawOfDay.n} /></div>
        <span style={{ fontSize: 11, color: GOLD, fontWeight: 700 }}>{getSrs(lawOfDay.n).box}/{MAX_BOX}</span>
      </div>
      <button className="btn" onClick={() => markJourney("learn")} disabled={!!(state.journey?.[journeyKey]?.learn)} style={{ alignSelf: "flex-start", padding: "10px 20px", borderRadius: 10, background: state.journey?.[journeyKey]?.learn ? "rgba(16,185,129,0.15)" : GOLD_GRAD, color: state.journey?.[journeyKey]?.learn ? "#10B981" : "#0A0E17", border: state.journey?.[journeyKey]?.learn ? "1px solid rgba(16,185,129,0.4)" : "none", fontSize: 13, fontWeight: 700 }}>
        {state.journey?.[journeyKey]?.learn ? "✓ Learned" : "I've read this — mark learned"}
      </button>
    </div>
  );

  const renderMissionStep = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {(() => {
        const done = isMissionDone(lawOfDay.n);
        return (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div onClick={() => completeMission(lawOfDay.n)} style={{ width: 24, height: 24, borderRadius: 7, border: `2px solid ${done ? "#10B981" : GOLD}`, background: done ? "#10B981" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: done ? "default" : "pointer", flexShrink: 0, color: "white", fontSize: 13, fontWeight: 900, marginTop: 1 }}>{done && "✓"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ ...label, color: done ? "#10B981" : GOLD, marginBottom: 4 }}>Today's mission</div>
              <div style={{ fontSize: 14, color: T.text, lineHeight: 1.65, textDecoration: done ? "line-through" : "none", opacity: done ? 0.65 : 1 }}>{lawOfDay.practice}</div>
            </div>
          </div>
        );
      })()}
      {dueLaws.length > 0 && <div style={{ height: 1, background: T.cardBorder }} />}
      {dueLaws.slice(0, 3).map((n) => {
        const l = LESSON_BY_N[n];
        const mdone = isMissionDone(n);
        return (
          <div key={n} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div onClick={() => completeMission(n)} style={{ width: 24, height: 24, borderRadius: 7, border: `2px solid ${mdone ? "#10B981" : T.cardBorder}`, background: mdone ? "#10B981" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: mdone ? "default" : "pointer", flexShrink: 0, color: "white", fontSize: 13, fontWeight: 900, marginTop: 1 }}>{mdone && "✓"}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: GOLD, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 2 }}>Reinforce · {lessonNoun} {n}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.heading }}>{l.title}</div>
              <div style={{ fontSize: 12, color: T.secondary, lineHeight: 1.55, marginTop: 2 }}>{l.keyMove}</div>
              <span onClick={() => { setReflectLawN(n); setOpenStep("reflect"); }} style={{ fontSize: 11, color: GOLD, cursor: "pointer", fontWeight: 600, display: "inline-block", marginTop: 4 }}>✍️ Reflect on this →</span>
            </div>
          </div>
        );
      })}
      <div style={{ fontSize: 11, color: T.dimText, lineHeight: 1.6 }}>Do it in the real world, then check it off — this is where a law becomes instinct.</div>
    </div>
  );

  const renderReflectStep = () => {
    const rLaw = reflectLawN ? LESSON_BY_N[reflectLawN] : lawOfDay;
    return (
      <div id="reflect-block">
        {reflectLawN && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
            <span style={label}>On {lessonNoun} {rLaw.n}: {rLaw.title}</span>
            <span onClick={() => setReflectLawN(null)} style={{ fontSize: 11, color: GOLD, cursor: "pointer", fontWeight: 600 }}>↩ today's law</span>
          </div>
        )}
        <div style={{ fontSize: 13, color: T.secondary, lineHeight: 1.6, marginBottom: 10, fontStyle: "italic" }}>{rLaw.reflect}</div>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Where did you see this law in action — in yourself or others?"
          rows={3}
          style={{ width: "100%", padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13, lineHeight: 1.6, resize: "vertical" }}
        />
        <button className="btn" onClick={() => saveReflectionFor(rLaw.n)} disabled={!reflection.trim()} style={{ marginTop: 10, padding: "9px 22px", borderRadius: 9, background: reflection.trim() ? GOLD_GRAD : T.inputBg, color: reflection.trim() ? "#0A0E17" : T.dimText, fontSize: 13, fontWeight: 700, cursor: reflection.trim() ? "pointer" : "default" }}>
          Save to Journal
        </button>
      </div>
    );
  };

  // ============================================================
  // HOME TAB — the whole day laid out step by step, done inline
  // ============================================================
  const HomeTab = () => {
    const j = state.journey?.[journeyKey] || {};
    const steps = [
      { id: "learn", icon: "📖", title: `Learn today's ${lessonNoun.toLowerCase()}`, subtitle: `${lessonNoun} ${lawOfDay.n} · ${lawOfDay.title}`, done: !!j.learn, render: renderLearnStep },
      { id: "practice", icon: "🗡️", title: "Practice & spaced review", subtitle: dueLaws.length > 0 ? `Today's ${lessonNoun.toLowerCase()} + ${dueLaws.length} due review${dueLaws.length > 1 ? "s" : ""}` : `Today's ${lessonNoun.toLowerCase()} + new ${lessonNoun.toLowerCase()}s`, done: !!j.practice, render: DrillTab },
      { id: "cards", icon: "🎴", title: "Flashcard recall", subtitle: "Core idea · key move · reversal", done: !!j.cards, render: CardsTab },
      { id: "visualize", icon: "🧠", title: "Visualize the move", subtitle: "Mentally rehearse applying it", done: isVisualized(lawOfDay.n), render: VisualizeTab },
      { id: "mission", icon: "🎯", title: "Real-world action", subtitle: dueLaws.length > 0 ? "Today's mission + due actions" : "Today's mission", done: isMissionDone(lawOfDay.n), render: renderMissionStep },
      { id: "reflect", icon: "📓", title: "Reflect", subtitle: "Note where you saw it today", done: journaledToday, render: renderReflectStep },
    ];
    const doneCount = steps.filter((s) => s.done).length;
    const firstIncomplete = (steps.find((s) => !s.done) || steps[steps.length - 1]).id;
    const open = openStep ?? firstIncomplete;
    const pct = Math.round((doneCount / steps.length) * 100);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "fadeIn 0.3s ease" }}>
        {/* Day header + progress */}
        <div style={{ ...card, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -34, right: -18, fontSize: 130, fontWeight: 900, fontFamily: "'Outfit', sans-serif", color: GOLD, opacity: 0.07, pointerEvents: "none" }}>{lawOfDay.n}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <div>
              <div style={label}>Day {dayNumber}{cycle > 1 ? ` · Cycle ${cycle}` : ""} · Your daily journey</div>
              <h2 style={{ ...h2, fontSize: isMobile ? 18 : 22, marginTop: 4 }}>{doneCount === steps.length ? "Day complete 👑" : `${doneCount} of ${steps.length} steps done`}</h2>
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: GOLD }}>{pct}%</div>
          </div>
          <div style={{ height: 8, background: T.inputBg, borderRadius: 5, overflow: "hidden", marginTop: 12 }}>
            <div style={{ width: `${pct}%`, height: "100%", background: GOLD_GRAD, borderRadius: 5, transition: "width 0.5s ease" }} />
          </div>
          <div style={{ fontSize: 11, color: T.dimText, marginTop: 10, lineHeight: 1.6 }}>Work top to bottom — each step opens right here, no need to switch tabs. Steps auto-advance as you finish them.</div>
        </div>

        {/* Steps accordion */}
        {steps.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} style={{ ...card, padding: 0, overflow: "hidden", border: isOpen ? `1px solid ${GOLD}` : (s.done ? "1px solid rgba(16,185,129,0.3)" : card.border) }}>
              <div onClick={() => setOpenStep(isOpen ? "__none__" : s.id)} className="sidebar-item" style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer" }}>
                <div style={{ width: 30, height: 30, borderRadius: 9, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, background: s.done ? "#10B981" : T.inputBg, color: s.done ? "white" : T.muted }}>
                  {s.done ? "✓" : i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.heading }}>{s.icon} {s.title}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.subtitle}</div>
                </div>
                <div style={{ fontSize: 11, color: T.dimText, transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>▶</div>
              </div>
              {isOpen && <div style={{ padding: "2px 16px 18px" }}>{s.render()}</div>}
            </div>
          );
        })}
      </div>
    );
  };

  // ============================================================
  // DRILL TAB
  // ============================================================
  const DrillTab = () => {
    if (!session) {
      return (
        <div style={{ ...card, textAlign: "center", padding: 40, animation: "fadeIn 0.3s ease" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🗡️</div>
          <h2 style={{ ...h2, fontSize: 19, marginBottom: 8 }}>Drill Session</h2>
          <p style={{ fontSize: 13, color: T.secondary, lineHeight: 1.7, maxWidth: 460, margin: "0 auto 20px" }}>
            Up to {SESSION_SIZE} day-to-day questions per session, mixing laws due for
            review (past laws resurfacing right before you'd forget them) with today's
            law and new ones. Correct answers climb the memory ladder
            ({BOX_INTERVALS.join(" → ")} day intervals); a miss sends the law back for tomorrow.
          </p>
          <button className="btn" onClick={startDailySession} style={{ padding: "12px 28px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 14, fontWeight: 700 }}>
            Start Session{dueLaws.length > 0 ? ` · ${dueLaws.length} due for review` : ""}
          </button>
        </div>
      );
    }
    if (sessionDone) {
      const correct = session.results.filter((r) => r.correct).length;
      return (
        <div style={{ ...card, textAlign: "center", padding: 40, animation: "fadeIn 0.3s ease" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>{correct === session.results.length ? "👑" : correct >= session.results.length / 2 ? "⚔️" : "🛡️"}</div>
          <h2 style={{ ...h2, fontSize: 20, marginBottom: 6 }}>{correct} / {session.results.length} power moves</h2>
          <p style={{ fontSize: 13, color: T.secondary, marginBottom: 20 }}>
            {correct === session.results.length ? "Flawless. The laws are becoming instinct." : "Misses are where learning happens — those laws return tomorrow."}
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 22 }}>
            {session.results.map((r, i) => (
              <div key={i} style={{ padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, background: r.correct ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.1)", color: r.correct ? "#10B981" : "#EF4444", border: `1px solid ${r.correct ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}` }}>
                {lessonNoun} {r.lawN} {r.correct ? "✓" : "✗"}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="btn" onClick={() => setSession(null)} style={{ padding: "10px 22px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13 }}>Done</button>
            <button className="btn" onClick={startDailySession} style={{ padding: "10px 22px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700 }}>Another Round</button>
          </div>
        </div>
      );
    }
    return (
      <div style={{ animation: "fadeIn 0.3s ease" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={label}>Question {session.idx + 1} of {session.questions.length}</div>
          <div style={{ display: "flex", gap: 4 }}>
            {session.questions.map((_, i) => (
              <div key={i} style={{ width: 18, height: 4, borderRadius: 2, background: i < session.results.length ? (session.results[i].correct ? "#10B981" : "#EF4444") : i === session.idx ? GOLD : T.inputBg }} />
            ))}
          </div>
        </div>
        <div style={card}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${T.cardBorder}` }}>
            <LawBadge n={currentLaw.n} size={38} />
            <div>
              <div style={{ ...h2, fontSize: 15 }}>{currentLaw.title}</div>
              <div style={{ fontSize: 11, color: T.dimText, marginTop: 2 }}>What's the power move?</div>
            </div>
          </div>
          {ScenarioCard({
            law: currentLaw,
            scenario: currentScenario,
            pickedIdx: picked,
            isRevealed: revealed,
            onPick: answerScenario,
            onNext: nextInSession,
            nextLabel: session.idx + 1 < session.questions.length ? "Next →" : "Finish Session",
          })}
        </div>
      </div>
    );
  };

  // ============================================================
  // LIBRARY TAB
  // ============================================================
  const LibraryTab = () => (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
        {LESSONS.map((l) => {
          const s = getSrs(l.n);
          const isToday = l.n === lawOfDay.n;
          const isDue = s.box > 0 && s.box < MAX_BOX && s.due <= today;
          return (
            <div
              key={l.n}
              onClick={() => setDetailLaw(l)}
              className="task-card"
              style={{ ...card, padding: 14, cursor: "pointer", transition: "all 0.2s ease", border: isToday ? `1px solid ${GOLD}` : card.border }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <LawBadge n={l.n} size={34} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.heading, lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{l.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                    <div style={{ flex: 1 }}><MasteryBar n={l.n} /></div>
                    <span style={{ fontSize: 10, color: T.dimText, flexShrink: 0 }}>
                      {isToday ? <b style={{ color: GOLD }}>TODAY</b> : isDue ? <b style={{ color: "#F59E0B" }}>DUE</b> : s.box >= MAX_BOX - 1 ? <b style={{ color: "#10B981" }}>MASTERED</b> : s.attempts > 0 ? `box ${s.box}` : "new"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // ---- Law detail modal ----
  const LawDetailModal = () => {
    if (!detailLaw) return null;
    const l = detailLaw;
    const s = getSrs(l.n);
    return (
      <div className="modal-overlay" onClick={() => setDetailLaw(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 8000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)", padding: 16 }}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ background: T.modalBg, borderRadius: 18, padding: isMobile ? 20 : 28, maxWidth: 560, width: "100%", border: `1px solid ${T.border}`, maxHeight: "88vh", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <LawBadge n={l.n} size={48} />
            <div style={{ flex: 1 }}>
              <div style={label}>{lessonNoun} {l.n} of {lessonCount}</div>
              <h2 style={{ ...h2, fontSize: 18, marginTop: 3 }}>{l.title}</h2>
            </div>
            <div onClick={() => setDetailLaw(null)} style={{ width: 30, height: 30, borderRadius: 8, background: T.inputBg, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: T.secondary, flexShrink: 0 }}>✕</div>
          </div>
          <p style={{ fontSize: 14, color: T.text, lineHeight: 1.75, marginBottom: 14 }}>{l.essence}</p>
          <div style={{ padding: "12px 14px", borderRadius: 10, background: "rgba(201,162,39,0.08)", border: "1px solid rgba(201,162,39,0.25)", marginBottom: 10 }}>
            <div style={{ ...label, color: GOLD, marginBottom: 5 }}>⚔️ The Move</div>
            <div style={{ fontSize: 13, color: T.text, lineHeight: 1.6 }}>{l.keyMove}</div>
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, marginBottom: 10 }}>
            <div style={{ ...label, marginBottom: 5 }}>⚖️ The Reversal</div>
            <div style={{ fontSize: 13, color: T.secondary, lineHeight: 1.6 }}>{l.reversal}</div>
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, marginBottom: 16 }}>
            <div style={{ ...label, marginBottom: 5 }}>🎯 Daily Practice</div>
            <div style={{ fontSize: 13, color: T.secondary, lineHeight: 1.6 }}>{l.practice}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: T.dimText, marginBottom: 5 }}>Mastery: box {s.box}/{MAX_BOX} · {s.correct}✓ {s.wrong}✗</div>
              <MasteryBar n={l.n} />
            </div>
            <button className="btn" onClick={() => { setDetailLaw(null); startSession(buildQuestions([l.n], SESSION_SIZE)); setTab("drill"); }} style={{ padding: "10px 20px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
              Drill This Law
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // JOURNAL TAB
  // ============================================================
  const JournalTab = () => (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      {state.journal.length === 0 ? (
        <div style={{ ...card, textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>📓</div>
          <p style={{ fontSize: 13, color: T.secondary, lineHeight: 1.7, maxWidth: 400, margin: "0 auto" }}>
            No reflections yet. Each evening, note where today's law showed up in your day —
            writing it down is what moves it from theory into your instincts.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {state.journal.map((j) => {
            const l = lessonOf(j.bookId || "power", j.lawN);
            return (
              <div key={j.id} style={{ ...card, padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <LawBadge n={j.lawN} size={26} />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: T.heading }}>{l?.title}</span>
                    <span style={{ fontSize: 11, color: T.dimText, marginLeft: 8 }}>{j.date}</span>
                  </div>
                  <div onClick={() => deleteJournalEntry(j.id)} style={{ cursor: "pointer", color: T.dimText, fontSize: 13, padding: 4 }} title="Delete entry">🗑</div>
                </div>
                <div style={{ fontSize: 13, color: T.text, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{j.text}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  // ============================================================
  // AUTH MODAL
  // ============================================================
  const BooksModal = () => {
    if (!booksOpen) return null;
    return (
      <div className="modal-overlay" onClick={() => setBooksOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 8000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)", padding: 16 }}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ background: T.modalBg, borderRadius: 18, padding: isMobile ? 18 : 24, maxWidth: 480, width: "100%", border: `1px solid ${T.border}`, maxHeight: "88vh", overflowY: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <h2 style={{ ...h2, fontSize: 18 }}>📚 Your Mastery Path</h2>
            <div onClick={() => setBooksOpen(false)} style={{ width: 30, height: 30, borderRadius: 8, background: T.inputBg, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: T.secondary }}>✕</div>
          </div>
          <p style={{ fontSize: 12, color: T.secondary, lineHeight: 1.6, marginBottom: 16 }}>Finish a book to unlock the next. Each book keeps its own daily journey, spaced repetition, and progress.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {BOOKS.map((b, i) => {
              const unlocked = bookUnlocked(b.id);
              const active = b.id === activeBook;
              const p = bookProgress(b.id);
              const req = b.requires ? BOOK_BY_ID[b.requires] : null;
              return (
                <div key={b.id} style={{ padding: 14, borderRadius: 14, background: T.card, border: `1px solid ${active ? GOLD : T.cardBorder}`, opacity: unlocked ? 1 : 0.65 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ fontSize: 30, flexShrink: 0 }}>{unlocked ? b.icon : "🔒"}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: T.heading }}>{b.title}</span>
                        {active && <span style={{ fontSize: 9, fontWeight: 800, color: "#0A0E17", background: GOLD_GRAD, padding: "2px 7px", borderRadius: 6 }}>CURRENT</span>}
                      </div>
                      <div style={{ fontSize: 11, color: T.dimText, marginTop: 1 }}>Book {i + 1} · {b.author} · {b.lessons.length} {b.lessonNoun.toLowerCase()}s</div>
                      <div style={{ fontSize: 12, color: T.secondary, lineHeight: 1.5, marginTop: 6 }}>{b.blurb}</div>
                      {unlocked ? (
                        <div style={{ marginTop: 8 }}>
                          <div style={{ height: 5, background: T.inputBg, borderRadius: 3, overflow: "hidden" }}>
                            <div style={{ width: `${(p.engaged / p.total) * 100}%`, height: "100%", background: GOLD_GRAD }} />
                          </div>
                          <div style={{ fontSize: 10, color: T.dimText, marginTop: 4 }}>{p.engaged}/{p.total} engaged · {p.mastered} mastered</div>
                        </div>
                      ) : (
                        <div style={{ fontSize: 11, color: T.muted, marginTop: 8, lineHeight: 1.5 }}>🔒 Unlocks when you engage every {req?.lessonNoun.toLowerCase()} in <b style={{ color: T.secondary }}>{req?.short}</b>.</div>
                      )}
                      {unlocked && !active && (
                        <button className="btn" onClick={() => switchBook(b.id)} style={{ marginTop: 10, padding: "8px 18px", borderRadius: 9, background: GOLD_GRAD, color: "#0A0E17", fontSize: 12, fontWeight: 700 }}>
                          {p.engaged > 0 ? "Continue this book" : "Start this book"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const AuthModal = () => {
    if (!authOpen) return null;
    return (
      <div className="modal-overlay" onClick={() => setAuthOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 8000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)", padding: 16 }}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ background: T.modalBg, borderRadius: 18, padding: isMobile ? 22 : 28, maxWidth: 400, width: "100%", border: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <div style={{ fontSize: 26 }}>☁︎</div>
            <h2 style={{ ...h2, fontSize: 18, flex: 1 }}>{authMode === "signup" ? "Create your account" : "Sign in to sync"}</h2>
            <div onClick={() => setAuthOpen(false)} style={{ width: 30, height: 30, borderRadius: 8, background: T.inputBg, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: T.secondary }}>✕</div>
          </div>
          <p style={{ fontSize: 12, color: T.secondary, lineHeight: 1.6, marginBottom: 16 }}>
            Your streak, journal and mastery sync securely across every device you sign in on.
          </p>
          <input
            type="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)}
            placeholder="you@email.com" autoComplete="email"
            style={{ width: "100%", padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 14, marginBottom: 10 }}
          />
          <input
            type="password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)}
            placeholder="Password" autoComplete={authMode === "signup" ? "new-password" : "current-password"}
            onKeyDown={(e) => e.key === "Enter" && doAuth()}
            style={{ width: "100%", padding: "12px 14px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 14, marginBottom: 14 }}
          />
          <button className="btn" onClick={doAuth} disabled={authBusy} style={{ width: "100%", padding: "12px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 14, fontWeight: 700, marginBottom: 10, opacity: authBusy ? 0.6 : 1 }}>
            {authBusy ? "…" : authMode === "signup" ? "Create account" : "Sign in"}
          </button>
          <button className="btn" onClick={doMagicLink} disabled={authBusy} style={{ width: "100%", padding: "10px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
            ✉︎ Email me a magic link instead
          </button>
          <div style={{ fontSize: 12, color: T.secondary, textAlign: "center" }}>
            {authMode === "signup" ? "Already have an account? " : "New here? "}
            <span onClick={() => setAuthMode(authMode === "signup" ? "login" : "signup")} style={{ color: GOLD, fontWeight: 600, cursor: "pointer" }}>
              {authMode === "signup" ? "Sign in" : "Create one"}
            </span>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // STATS TAB
  // ============================================================
  const StatsTab = () => {
    const boxDist = Array.from({ length: MAX_BOX + 1 }, (_, b) => LESSONS.filter((l) => getSrs(l.n).box === b && (b > 0 || getSrs(l.n).attempts > 0)).length);
    const untouched = lessonCount - touchedCount;
    const stats = [
      { label: "Current Streak", value: `${state.streak}🔥`, sub: `best ${state.bestStreak}` },
      { label: "Power XP", value: state.xp, sub: "earned through action" },
      { label: `${lessonNoun}s Engaged`, value: `${touchedCount}/${lessonCount}`, sub: `${untouched} untouched` },
      { label: "Laws Mastered", value: masteredCount, sub: `box ${MAX_BOX - 1}+` },
      { label: "Drill Accuracy", value: accuracy === null ? "—" : `${accuracy}%`, sub: "all-time" },
      { label: "Reflections", value: state.journal.length, sub: "journal entries" },
    ];
    return (
      <div style={{ animation: "fadeIn 0.3s ease" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ ...card, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: GOLD }}>{s.value}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.heading, marginTop: 4 }}>{s.label}</div>
              <div style={{ fontSize: 10, color: T.dimText, marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>
        <div style={card}>
          <div style={{ ...label, marginBottom: 12 }}>Memory Ladder — laws per box</div>
          {boxDist.map((count, b) => (
            <div key={b} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7 }}>
              <span style={{ fontSize: 11, color: T.muted, width: 90, flexShrink: 0 }}>
                {b === 0 ? "Learning" : b === MAX_BOX ? "Mastered" : `Box ${b} · ${BOX_INTERVALS[b - 1]}d`}
              </span>
              <div style={{ flex: 1, height: 14, background: T.inputBg, borderRadius: 7, overflow: "hidden" }}>
                <div style={{ width: `${(count / lessonCount) * 100}%`, height: "100%", background: b >= MAX_BOX - 1 ? "linear-gradient(90deg,#10B981,#34D399)" : GOLD_GRAD, borderRadius: 7, transition: "width 0.4s ease" }} />
              </div>
              <span style={{ fontSize: 11, color: T.secondary, width: 22, textAlign: "right" }}>{count}</span>
            </div>
          ))}
          <div style={{ fontSize: 11, color: T.dimText, marginTop: 10, lineHeight: 1.6 }}>
            Each correct drill answer moves a law up one box; each miss sends it back to box 1.
            Boxes review at {BOX_INTERVALS.join(", ")}-day intervals — spaced exactly to catch you right before you'd forget.
          </div>
        </div>

        {/* Account & Cloud Sync */}
        {isSupabaseConfigured && (
          <div style={{ ...card, marginTop: 16, border: user ? `1px solid rgba(16,185,129,0.4)` : card.border }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <div>
                <div style={{ ...label, color: user ? "#10B981" : GOLD, marginBottom: 6 }}>☁︎ Account & Cloud Sync</div>
                {user ? (
                  <div style={{ fontSize: 13, color: T.text }}>
                    Signed in as <b>{user.email}</b> · <span style={{ color: syncState === "error" ? "#EF4444" : "#10B981" }}>{syncLabel[syncState] || "Synced"}</span>
                  </div>
                ) : (
                  <div style={{ fontSize: 13, color: T.secondary, lineHeight: 1.6, maxWidth: 460 }}>
                    Sign in to sync your streak, journal and mastery across all your devices — automatically.
                  </div>
                )}
              </div>
              {user ? (
                <button className="btn" onClick={doSignOut} style={{ padding: "9px 18px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13, fontWeight: 600 }}>Sign out</button>
              ) : (
                <button className="btn" onClick={() => setAuthOpen(true)} style={{ padding: "10px 20px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700 }}>Sign in / Sign up</button>
              )}
            </div>
          </div>
        )}

        {/* Backup & Restore */}
        <div style={{ ...card, marginTop: 16 }}>
          <div style={{ ...label, marginBottom: 6 }}>💾 Backup & Restore</div>
          <div style={{ fontSize: 12, color: T.secondary, lineHeight: 1.6, marginBottom: 12 }}>
            Your progress is saved on this device. Export a backup file to keep it safe or
            move it to another device (phone ↔ computer), then import it there.
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn" onClick={exportProgress} style={{ padding: "10px 18px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700 }}>
              ⬇ Export backup
            </button>
            <button className="btn" onClick={() => importInputRef.current?.click()} style={{ padding: "10px 18px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13, fontWeight: 600 }}>
              ⬆ Import backup
            </button>
            <input ref={importInputRef} type="file" accept="application/json,.json" onChange={importProgress} style={{ display: "none" }} />
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // FLASHCARDS TAB
  // ============================================================
  const CardsTab = () => {
    if (!cards) {
      return (
        <div style={{ ...card, textAlign: "center", padding: 40, animation: "fadeIn 0.3s ease" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎴</div>
          <h2 style={{ ...h2, fontSize: 19, marginBottom: 8 }}>Flashcards</h2>
          <p style={{ fontSize: 13, color: T.secondary, lineHeight: 1.7, maxWidth: 450, margin: "0 auto 20px" }}>
            Fast recall of each due law's core idea, key move, and reversal. Rate yourself honestly —
            "Got it" moves the law up the same memory ladder as the drills; "Blurry" brings it back sooner.
          </p>
          <button className="btn" onClick={startCards} style={{ padding: "12px 28px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 14, fontWeight: 700 }}>
            Start Flashcards{dueLaws.length > 0 ? ` · ${dueLaws.length} due` : ""}
          </button>
        </div>
      );
    }
    if (cardsDone) {
      const got = cards.results.filter((r) => r.success).length;
      return (
        <div style={{ ...card, textAlign: "center", padding: 40, animation: "fadeIn 0.3s ease" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎴</div>
          <h2 style={{ ...h2, fontSize: 20, marginBottom: 6 }}>{got} / {cards.results.length} recalled</h2>
          <p style={{ fontSize: 13, color: T.secondary, marginBottom: 22 }}>Cards you were blurry on will come back sooner.</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="btn" onClick={() => setCards(null)} style={{ padding: "10px 22px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 13 }}>Done</button>
            <button className="btn" onClick={startCards} style={{ padding: "10px 22px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 13, fontWeight: 700 }}>Again</button>
          </div>
        </div>
      );
    }
    const c = cards.deck[cards.idx];
    const l = LESSON_BY_N[c.lawN];
    return (
      <div style={{ animation: "fadeIn 0.3s ease" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={label}>Card {cards.idx + 1} of {cards.deck.length}</div>
          <div style={{ display: "flex", gap: 4 }}>
            {cards.deck.map((_, i) => (
              <div key={i} style={{ width: 18, height: 4, borderRadius: 2, background: i < cards.results.length ? (cards.results[i].success ? "#10B981" : "#EF4444") : i === cards.idx ? GOLD : T.inputBg }} />
            ))}
          </div>
        </div>
        <div onClick={() => !cards.flipped && setCards((cs) => ({ ...cs, flipped: true }))} style={{ ...card, minHeight: 220, display: "flex", flexDirection: "column", cursor: cards.flipped ? "default" : "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${T.cardBorder}` }}>
            <LawBadge n={l.n} size={38} />
            <div>
              <div style={{ ...h2, fontSize: 15 }}>{l.title}</div>
              <div style={{ fontSize: 11, color: GOLD, marginTop: 2, fontWeight: 600 }}>{CARD_PROMPT[c.kind]}</div>
            </div>
          </div>
          {!cards.flipped ? (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "24px 6px" }}>
              <div style={{ fontSize: 14, color: T.muted, lineHeight: 1.6 }}>Recall it in your head…<br />then tap the card to reveal.</div>
            </div>
          ) : (
            <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "8px 2px", animation: "fadeIn 0.25s ease" }}>
              <div style={{ fontSize: 15, color: T.text, lineHeight: 1.75 }}>{l[c.kind]}</div>
            </div>
          )}
        </div>
        {cards.flipped ? (
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <button className="btn" onClick={() => gradeCard(false)} style={{ flex: 1, padding: "12px", borderRadius: 10, background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", color: "#EF4444", fontSize: 14, fontWeight: 700 }}>Blurry</button>
            <button className="btn" onClick={() => gradeCard(true)} style={{ flex: 1, padding: "12px", borderRadius: 10, background: GOLD_GRAD, color: "#0A0E17", fontSize: 14, fontWeight: 700 }}>Got it ✓</button>
          </div>
        ) : (
          <button className="btn" onClick={() => setCards((cs) => ({ ...cs, flipped: true }))} style={{ width: "100%", marginTop: 12, padding: "12px", borderRadius: 10, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 14, fontWeight: 600 }}>Reveal answer</button>
        )}
      </div>
    );
  };

  // ============================================================
  // VISUALIZE TAB
  // ============================================================
  const VisualizeTab = () => {
    const options = [lawOfDay.n, ...dueLaws.filter((n) => n !== lawOfDay.n)];
    const vLaw = vizLawN && LESSON_BY_N[vizLawN] ? LESSON_BY_N[vizLawN] : lawOfDay;
    const done = isVisualized(vLaw.n);
    const steps = visualizationSteps(vLaw);
    return (
      <div style={{ animation: "fadeIn 0.3s ease" }}>
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ ...h2, fontSize: isMobile ? 18 : 20 }}>🧠 Visualize the Move</h2>
          <p style={{ fontSize: 12, color: T.muted, marginTop: 3, lineHeight: 1.6 }}>Mentally rehearse applying the law in a real scene. Rehearsing a move fires the same mental pathways as doing it — so it feels natural when the real moment arrives.</p>
        </div>
        {options.length > 1 && (
          <div className="hscroll" style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
            {options.map((n) => {
              const active = vLaw.n === n;
              return (
                <button key={n} className="btn" onClick={() => setVizLawN(n)} style={{ padding: "7px 12px", borderRadius: 9, fontSize: 12, fontWeight: active ? 700 : 500, whiteSpace: "nowrap", flexShrink: 0, background: active ? GOLD_GRAD : T.card, color: active ? "#0A0E17" : T.muted, border: `1px solid ${active ? GOLD : T.cardBorder}` }}>
                  {n === lawOfDay.n ? "Today" : `${lessonNoun} ${n}`}{isVisualized(n) ? " ✓" : ""}
                </button>
              );
            })}
          </div>
        )}
        <div style={card}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${T.cardBorder}` }}>
            <LawBadge n={vLaw.n} size={40} />
            <div style={{ ...h2, fontSize: 16 }}>{vLaw.title}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ fontSize: 20, flexShrink: 0, width: 26, textAlign: "center" }}>{s.icon}</div>
                <div style={{ fontSize: 14, color: T.text, lineHeight: 1.7 }}>{s.text}</div>
              </div>
            ))}
          </div>
          <button className="btn" onClick={() => completeVisualization(vLaw.n)} disabled={done} style={{ width: "100%", marginTop: 18, padding: "12px", borderRadius: 10, background: done ? "rgba(16,185,129,0.15)" : GOLD_GRAD, color: done ? "#10B981" : "#0A0E17", border: done ? "1px solid rgba(16,185,129,0.4)" : "none", fontSize: 14, fontWeight: 700 }}>
            {done ? "✓ Rehearsed today" : "I rehearsed this in my mind"}
          </button>
        </div>
      </div>
    );
  };

  // ============================================================
  // RENDER
  // ============================================================
  const tabs = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "drill", label: "Drill", icon: "🗡️" },
    { id: "cards", label: "Cards", icon: "🎴" },
    { id: "visualize", label: "Visualize", icon: "🧠" },
    { id: "library", label: "Library", icon: "📜" },
    { id: "journal", label: "Journal", icon: "📓" },
    { id: "stats", label: "Progress", icon: "📈" },
  ];

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", animation: "fadeIn 0.3s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h1 style={{ ...h2, fontSize: isMobile ? 19 : 23 }}>{book.icon} {book.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, color: T.muted }}>by {book.author}</span>
            <button className="btn" onClick={() => setBooksOpen(true)} style={{ padding: "3px 10px", borderRadius: 8, background: T.inputBg, border: `1px solid ${T.cardBorder}`, color: GOLD, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
              📚 Switch book
            </button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "stretch" }}>
          <div style={{ padding: "8px 14px", borderRadius: 10, background: T.card, border: `1px solid ${T.cardBorder}`, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: GOLD }}>{state.streak}🔥</div>
            <div style={{ fontSize: 9, color: T.dimText, textTransform: "uppercase", letterSpacing: "0.5px" }}>streak</div>
          </div>
          <div style={{ padding: "8px 14px", borderRadius: 10, background: T.card, border: `1px solid ${T.cardBorder}`, textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: GOLD }}>{state.xp}</div>
            <div style={{ fontSize: 9, color: T.dimText, textTransform: "uppercase", letterSpacing: "0.5px" }}>power xp</div>
          </div>
          {isSupabaseConfigured && (
            <button
              className="btn"
              onClick={() => (user ? setTab("stats") : setAuthOpen(true))}
              title={user ? user.email : "Sign in to sync your progress"}
              style={{ padding: "0 12px", borderRadius: 10, background: user ? "rgba(16,185,129,0.12)" : T.card, border: `1px solid ${user ? "rgba(16,185,129,0.4)" : T.cardBorder}`, color: user ? "#10B981" : T.secondary, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, minWidth: 46 }}
            >
              {user ? (syncState === "saving" || syncState === "loading" ? "⟳" : "☁︎") : "☁︎"}
              <span style={{ whiteSpace: "nowrap" }}>{user ? (syncState === "error" ? "Retry" : "Synced") : "Sync"}</span>
            </button>
          )}
          {onToggleTheme && (
            <button
              className="btn"
              onClick={onToggleTheme}
              title="Toggle light / dark"
              aria-label="Toggle light or dark theme"
              style={{ padding: "0 14px", borderRadius: 10, background: T.card, border: `1px solid ${T.cardBorder}`, color: T.secondary, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", minWidth: 46 }}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="hscroll" style={{ display: "flex", gap: 6, marginBottom: 18, overflowX: "auto", paddingBottom: 2 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            className="btn"
            onClick={() => setTab(t.id)}
            style={{ padding: "9px 16px", borderRadius: 10, fontSize: 13, fontWeight: tab === t.id ? 700 : 500, background: tab === t.id ? GOLD_GRAD : T.card, color: tab === t.id ? "#0A0E17" : T.muted, border: `1px solid ${tab === t.id ? GOLD : T.cardBorder}`, whiteSpace: "nowrap", flexShrink: 0 }}
          >
            {t.icon} {t.label}
            {t.id === "drill" && dueLaws.length > 0 && tab !== "drill" && (
              <span style={{ marginLeft: 6, padding: "1px 7px", borderRadius: 8, background: "#F59E0B", color: "#0A0E17", fontSize: 10, fontWeight: 800 }}>{dueLaws.length}</span>
            )}
          </button>
        ))}
      </div>

      {tab === "home" && HomeTab()}
      {tab === "drill" && DrillTab()}
      {tab === "cards" && CardsTab()}
      {tab === "visualize" && VisualizeTab()}
      {tab === "library" && LibraryTab()}
      {tab === "journal" && JournalTab()}
      {tab === "stats" && StatsTab()}

      {LawDetailModal()}
      {AuthModal()}
      {BooksModal()}

      <p style={{ fontSize: 10, color: T.dimText, textAlign: "center", marginTop: 24, lineHeight: 1.6 }}>
        Scenarios train the strategic lens of Robert Greene's laws — apply them with your own ethics and judgment.
        Progress is stored on this device.
      </p>
    </div>
  );
}
