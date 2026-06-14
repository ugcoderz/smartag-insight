import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Sparkles, Send, User, TrendingUp, ShieldAlert,
  Clock, Database,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAdvisor, useCommodities } from "@/lib/api/hooks";
import { usePortal } from "@/lib/portal";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";

export const Route = createFileRoute("/advisor")({
  head: () => ({ meta: [{ title: "AI Advisor · SmartAg" }] }),
  component: AdvisorPage,
});

type Msg = {
  role: "user" | "ai";
  text: string;
  confidence?: number;
  commodity?: string | null;
};

const WELCOME: Msg = {
  role: "ai",
  text: `**Welcome to SmartAg AI Advisor**

This chat turns **live APMC mandi data** into selling decisions — prices, 7-day forecasts, mandi rankings, and risk.

**How to use it**
1. Type your question below, or pick a **Suggested query** on the right.
2. **Name your crop** in the message (e.g. *Wheat*, *Brinjal*, *Garlic*) — context updates automatically.
3. Review the reply — prices in **₹/quintal**, recommended mandi, sell/hold timing, and risk notes.

**What you can ask**
- Where should I sell? Which mandi pays best?
- What is the price forecast for the next week?
- Should I sell now or wait a few days?
- What are the main risks right now?

Answers use current dataset records and ML engines — not generic crop advice.`,
};

const GOV_WELCOME: Msg = {
  role: "ai",
  text: `**Policy AI Advisor — Government Mode**

Ask questions about **regional market conditions**, procurement timing, buffer stock, MSP interventions, and supply redirection across monitored mandis.

**Example queries**
- Which districts need onion supply intervention this week?
- Where should tomato procurement be redirected from Salem?
- Summarize price risk for Wheat across Tamil Nadu mandis.
- What markets show arrival surges above 40%?

Responses are grounded in live Agmarknet data and ML engines.`,
};

const SUGGESTED_PROMPTS_GOV = [
  "Which districts need supply intervention for onion?",
  "Summarize regional risk for Wheat this week",
  "Where should tomato arrivals be redirected?",
  "Compare top 5 mandis by demand index for Maize",
  "Draft talking points for weekly market review",
];

const SUGGESTED_PROMPTS_FARMER = [
  "Where should I sell my brinjal crop?",
  "Compare top mandis for Wheat",
  "What's the 7-day price forecast for Garlic?",
  "Should I sell Mustard now or wait 3 days?",
  "What are the biggest risks for Maize right now?",
];

function AdvisorPage() {
  const shell = usePageShell({
    title: "AI Advisor",
    subtitle: "Gemini + live APMC intelligence — prices, forecasts, mandi rankings, and risk",
  });
  const { isGovPortal } = usePortal();
  const [messages, setMessages] = useState<Msg[]>([isGovPortal ? GOV_WELCOME : WELCOME]);
  const [input, setInput] = useState("");
  const [commodity, setCommodity] = useState("Wheat");
  const advisor = useAdvisor();
  const { data: commodities } = useCommodities();
  const scrollRef = useRef<HTMLDivElement>(null);

  const cropList = commodities ?? [];

  useEffect(() => {
    setMessages([isGovPortal ? GOV_WELCOME : WELCOME]);
  }, [isGovPortal]);

  useEffect(() => {
    if (commodities?.length) {
      setCommodity((prev) =>
        commodities.some((c) => c.name === prev) ? prev : commodities[0].name,
      );
    }
  }, [commodities]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, advisor.isPending]);

  const send = async (text: string) => {
    if (!text.trim() || advisor.isPending) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    try {
      const result = await advisor.mutateAsync({ message: text, commodity });
      if (result.commodity) {
        setCommodity(result.commodity);
      }
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: result.reply,
          confidence: result.confidence,
          commodity: result.commodity,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: "Backend unavailable. Start the API with `npm run backend` and ensure datasets are in `/datasets`.",
        },
      ]);
    }
  };

  return (
    <AppShell title={shell.title} subtitle={shell.subtitle}>
      {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
      <div className="grid min-h-[calc(100vh-15rem)] gap-4 xl:grid-cols-[1fr_280px] xl:items-stretch">

        {/* ── Chat panel ──────────────────────────────────────── */}
        <div className="flex h-full min-h-[520px] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-elevated">

          <div className="flex shrink-0 items-center gap-3 border-b border-border bg-muted/30 px-5 py-3">
            <div className="grid h-7 w-7 place-items-center rounded-md gradient-ai text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold">SmartAg AI Advisor</div>
              <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.518_0.174_158)] animate-pulse" />
                  Online · Gemini + ML engines
                </span>
                {commodity && (
                  <Badge variant="outline" className="h-4 px-1.5 text-[9px] font-bold border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]">
                    {commodity}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5">
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}
                >
                  {m.role === "ai" && (
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md gradient-ai text-white mt-0.5">
                      <Sparkles className="h-3 w-3" />
                    </div>
                  )}
                  {m.role === "user" ? (
                    <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-[oklch(0.29_0.088_158)] px-4 py-2.5 text-[13px] text-white leading-relaxed">
                      {m.text}
                    </div>
                  ) : (
                    <div className="max-w-[82%] rounded-2xl rounded-tl-sm border border-border bg-muted/30 px-4 py-3">
                      <div className="text-[13px] leading-relaxed text-foreground prose prose-sm max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-table:text-[12px] prose-th:font-bold prose-td:py-1">
                        <ReactMarkdown>{m.text}</ReactMarkdown>
                      </div>
                      {(m.confidence != null || m.commodity) && (
                        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-border/60 pt-2">
                          {m.commodity && (
                            <span className="text-[10px] font-semibold text-muted-foreground">
                              Context: {m.commodity}
                            </span>
                          )}
                          {m.confidence != null && (
                            <span className="text-[10px] font-semibold text-[oklch(0.29_0.088_158)]">
                              {m.confidence}% confidence
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                  {m.role === "user" && (
                    <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border bg-muted text-muted-foreground mt-0.5">
                      <User className="h-3 w-3" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {advisor.isPending && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 pl-10">
                <div className="flex gap-1">
                  {[0, 120, 240].map((delay) => (
                    <span
                      key={delay}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-[oklch(0.29_0.088_158)]"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
                <span className="text-[11px] text-muted-foreground">Analysing live mandi data…</span>
              </motion.div>
            )}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex shrink-0 gap-2 border-t border-border bg-card p-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about prices, mandis, forecasts, or risk…"
              disabled={advisor.isPending}
              className="h-9 text-[13px] bg-muted/40 border-transparent"
            />
            <Button
              type="submit"
              disabled={advisor.isPending || !input.trim()}
              className="h-9 w-9 shrink-0 p-0 gradient-ai text-white"
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>

        {/* ── Right panel ─────────────────────────────────────── */}
        <div className="flex h-full min-h-[520px] flex-col gap-3">

          {/* Suggested prompts */}
          <div className="shrink-0 rounded-lg border border-border bg-card shadow-card">
            <div className="border-b border-border px-4 py-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Suggested queries
              </div>
            </div>
            <div className="p-3 space-y-1.5">
              {(isGovPortal ? SUGGESTED_PROMPTS_GOV : SUGGESTED_PROMPTS_FARMER).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  disabled={advisor.isPending}
                  className="w-full rounded-md border border-border bg-muted/30 px-3 py-2 text-left text-[12px] font-medium text-foreground transition-colors hover:bg-muted hover:border-border/80 disabled:opacity-50"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3">
          {/* Data sources */}
          <div className="shrink-0 rounded-lg border border-border bg-card shadow-card">
            <div className="border-b border-border px-4 py-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Data sources
              </div>
            </div>
            <div className="space-y-2.5 p-4">
              {[
                { icon: Database, label: "APMC price records", value: cropList.length ? `${cropList.length} crops` : "Live dataset" },
                { icon: TrendingUp, label: "Forecast engine", value: "GradientBoosting" },
                { icon: ShieldAlert, label: "Risk indices", value: "Vol · Weather · Transport" },
                { icon: Clock, label: "Horizon", value: "7-day outlook" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5 text-[12px]">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="flex-1 text-muted-foreground">{label}</span>
                  <span className="font-semibold text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="shrink-0 px-1 text-[10px] leading-relaxed text-muted-foreground/70">
            Recommendations use live APMC data and probabilistic models. Validate against local mandi conditions before acting.
          </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
