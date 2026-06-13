import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark" | "system";
export type ThemeAccent = "emerald" | "blue" | "amber" | "violet";

export const THEME_MODES: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

export const THEME_ACCENTS: {
  id: ThemeAccent;
  label: string;
  swatch: string;
}[] = [
  { id: "emerald", label: "Emerald", swatch: "oklch(0.45 0.12 160)" },
  { id: "blue", label: "Ocean", swatch: "oklch(0.48 0.16 250)" },
  { id: "amber", label: "Harvest", swatch: "oklch(0.62 0.14 68)" },
  { id: "violet", label: "Indigo", swatch: "oklch(0.50 0.18 285)" },
];

const MODE_KEY = "smartag_theme_mode";
const ACCENT_KEY = "smartag_theme_accent";

function readStoredMode(): ThemeMode {
  if (typeof localStorage === "undefined") return "light";
  const v = localStorage.getItem(MODE_KEY);
  return v === "dark" || v === "system" ? v : "light";
}

function readStoredAccent(): ThemeAccent {
  if (typeof localStorage === "undefined") return "emerald";
  const v = localStorage.getItem(ACCENT_KEY);
  return v === "blue" || v === "amber" || v === "violet" ? v : "emerald";
}

function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(mode: ThemeMode, accent: ThemeAccent) {
  const root = document.documentElement;
  const dark = mode === "dark" || (mode === "system" && systemPrefersDark());
  root.classList.toggle("dark", dark);
  root.dataset.accent = accent;
  root.style.colorScheme = dark ? "dark" : "light";
}

interface ThemeContextType {
  mode: ThemeMode;
  accent: ThemeAccent;
  resolvedMode: "light" | "dark";
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: ThemeAccent) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: "light",
  accent: "emerald",
  resolvedMode: "light",
  setMode: () => {},
  setAccent: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);
  const [accent, setAccentState] = useState<ThemeAccent>(readStoredAccent);
  const [resolvedMode, setResolvedMode] = useState<"light" | "dark">(() =>
    readStoredMode() === "dark" || (readStoredMode() === "system" && systemPrefersDark())
      ? "dark"
      : "light",
  );

  useLayoutEffect(() => {
    applyTheme(mode, accent);
    setResolvedMode(
      mode === "dark" || (mode === "system" && systemPrefersDark()) ? "dark" : "light",
    );
  }, [mode, accent]);

  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      applyTheme("system", accent);
      setResolvedMode(mq.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode, accent]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    localStorage.setItem(MODE_KEY, next);
  }, []);

  const setAccent = useCallback((next: ThemeAccent) => {
    setAccentState(next);
    localStorage.setItem(ACCENT_KEY, next);
  }, []);

  const value = useMemo(
    () => ({ mode, accent, resolvedMode, setMode, setAccent }),
    [mode, accent, resolvedMode, setMode, setAccent],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
