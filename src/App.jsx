import { useState, useEffect, useCallback } from "react";
import PowerLawsView from "./laws/PowerLawsView.jsx";

// ============================================================
// THE 48 LAWS OF POWER — STANDALONE APP SHELL
// Provides theme tokens, mobile detection and a toast system,
// then hands off to the PowerLawsView trainer.
// ============================================================

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";

const THEMES = {
  dark: {
    bg: "#0A0E17",
    surface: "rgba(15,23,42,0.95)",
    card: "rgba(255,255,255,0.03)",
    cardBorder: "rgba(255,255,255,0.06)",
    inputBg: "rgba(255,255,255,0.06)",
    border: "rgba(255,255,255,0.1)",
    text: "#E2E8F0",
    heading: "#F8FAFC",
    secondary: "#94A3B8",
    muted: "#64748B",
    dimText: "#475569",
    modalBg: "#1E293B",
  },
  light: {
    bg: "#F0F2F5",
    surface: "#FFFFFF",
    card: "#FFFFFF",
    cardBorder: "#D5DAE0",
    inputBg: "#F0F2F5",
    border: "#C8CED6",
    text: "#1E293B",
    heading: "#0F172A",
    secondary: "#64748B",
    muted: "#8494A7",
    dimText: "#8494A7",
    modalBg: "#FFFFFF",
  },
};

const GLOBAL_CSS = `
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.35); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(148,163,184,0.55); }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes toastIn { from { opacity: 0; transform: translateX(100%); } to { opacity: 1; transform: translateX(0); } }
  @keyframes toastOut { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(100%); } }

  input, textarea { font-family: 'Plus Jakarta Sans', sans-serif; }
  input:focus, textarea:focus { outline: none; }

  .btn { cursor: pointer; transition: all 0.15s ease; border: none; font-family: 'Plus Jakarta Sans', sans-serif; }
  .btn:hover:not(:disabled) { filter: brightness(1.08); }
  .btn:active:not(:disabled) { transform: translateY(1px); }

  .task-card { transition: transform 0.15s ease, box-shadow 0.15s ease; }
  .task-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.25); }

  .modal-overlay { animation: fadeIn 0.2s ease; }
  .modal-content { animation: scaleIn 0.25s ease; }

  /* Horizontal strips (tab bar) — momentum scroll, no visible scrollbar */
  .hscroll { -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  .hscroll::-webkit-scrollbar { display: none; }

  /* Comfortable tap targets on touch devices */
  @media (hover: none) and (pointer: coarse) {
    .btn { touch-action: manipulation; }
  }
`;

let toastIdCounter = 0;

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("laws_theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const T = THEMES[theme];

  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Keep the browser chrome / theme-color in sync
  useEffect(() => {
    document.documentElement.style.background = T.bg;
    document.body.style.background = T.bg;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0E17" : "#F0F2F5");
  }, [T.bg, theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("laws_theme", next);
    } catch {
      /* localStorage unavailable */
    }
  };

  // ---- Toast system ----
  const [toasts, setToasts] = useState([]);
  const toast = useCallback((message, type = "success") => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 300);
    }, 3000);
  }, []);

  return (
    <>
      <link href={FONT_LINK} rel="stylesheet" />
      <style>{GLOBAL_CSS}</style>
      <div
        style={{
          minHeight: "100vh",
          background: T.bg,
          color: T.text,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          transition: "background 0.3s, color 0.3s",
        }}
      >
        {/* Subtle dot texture */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            opacity: 0.03,
            backgroundImage:
              theme === "dark"
                ? "radial-gradient(circle at 1px 1px, white 1px, transparent 0)"
                : "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, padding: isMobile ? "16px 14px calc(40px + env(safe-area-inset-bottom))" : "32px 24px 60px" }}>
          <PowerLawsView T={T} isMobile={isMobile} toast={toast} theme={theme} onToggleTheme={toggleTheme} />
        </div>
      </div>

      {/* Toasts */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 10000, display: "flex", flexDirection: "column", gap: 8 }}>
        {toasts.map((t) => (
          <div
            key={t.id}
            style={{
              padding: "12px 18px",
              borderRadius: 10,
              background:
                t.type === "error" ? "#DC2626" : t.type === "warning" ? "#D97706" : t.type === "info" ? "#2563EB" : "#059669",
              color: "white",
              fontSize: 13,
              fontWeight: 500,
              maxWidth: 340,
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
              animation: t.exiting ? "toastOut 0.3s ease forwards" : "toastIn 0.3s ease",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </>
  );
}
