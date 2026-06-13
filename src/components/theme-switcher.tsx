import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  THEME_ACCENTS,
  THEME_MODES,
  type ThemeAccent,
  type ThemeMode,
  useTheme,
} from "@/lib/theme";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const MODE_ICONS = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { mode, accent, resolvedMode, setMode, setAccent } = useTheme();
  const ModeIcon = MODE_ICONS[mode === "system" ? "system" : resolvedMode];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Theme settings"
          className={cn(
            "inline-flex items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground backdrop-blur-sm transition-all hover:bg-accent hover:text-foreground",
            compact ? "h-8 w-8" : "h-8 gap-1.5 px-2.5 text-[11px] font-semibold",
          )}
        >
          <ModeIcon className="h-3.5 w-3.5" />
          {!compact && <span>Theme</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-0">
        <div className="border-b border-border px-4 py-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold">
            <Palette className="h-3.5 w-3.5 text-primary" />
            Appearance
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Switch light/dark mode and accent color
          </p>
        </div>

        <div className="p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Mode
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {THEME_MODES.map((m) => {
              const Icon = MODE_ICONS[m.id];
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as ThemeMode)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-lg border px-2 py-2 text-[10px] font-semibold transition-all",
                    active
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-border bg-muted/30 text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border p-3">
          <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            Accent color
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {THEME_ACCENTS.map((a) => {
              const active = accent === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAccent(a.id as ThemeAccent)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-all",
                    active
                      ? "border-primary/40 bg-primary/8 text-foreground"
                      : "border-border bg-muted/20 text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <span
                    className="h-4 w-4 shrink-0 rounded-full ring-1 ring-black/10"
                    style={{ background: a.swatch }}
                  />
                  <span className="flex-1 truncate">{a.label}</span>
                  {active && <Check className="h-3 w-3 shrink-0 text-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ThemeSettingsPanel() {
  const { mode, accent, setMode, setAccent } = useTheme();

  return (
    <div className="space-y-4">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
          Display mode
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {THEME_MODES.map((m) => {
            const Icon = MODE_ICONS[m.id];
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as ThemeMode)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-[11px] font-semibold transition-all",
                  mode === m.id
                    ? "border-primary/40 bg-primary/10 text-primary shadow-glow-green"
                    : "border-border bg-muted/30 text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
          Accent palette
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {THEME_ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setAccent(a.id as ThemeAccent)}
              className={cn(
                "relative overflow-hidden rounded-xl border p-3 text-left transition-all",
                accent === a.id
                  ? "border-primary/40 ring-2 ring-primary/20"
                  : "border-border hover:border-primary/25",
              )}
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: a.swatch }}
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold">{a.label}</span>
                <span
                  className="h-5 w-5 rounded-full ring-1 ring-black/10"
                  style={{ background: a.swatch }}
                />
              </div>
              {accent === a.id && (
                <Check className="absolute right-3 top-3 h-3.5 w-3.5 text-primary" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
