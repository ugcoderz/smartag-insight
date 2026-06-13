import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, Send, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { AppShell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/advisor")({
  head: () => ({ meta: [{ title: "AI Advisor · SmartAg" }] }),
  component: AdvisorPage,
});

type Msg = { role: "user" | "ai"; text: string };

const SEED: Msg[] = [
  { role: "user", text: "Where should I sell my onion?" },
  {
    role: "ai",
    text:
      "**Recommended market:** Chennai Koyambedu\n\n**Expected price:** ₹2,800/quintal · **Confidence:** 91%\n\n**Why this market right now:**\n\n- Demand index increased 14% w/w\n- Competitor arrivals are 22% below 4-week avg\n- Weather stable across the Madurai → Chennai corridor\n- Spot buyers reporting tightness on Grade A bulbs\n\n**Suggested action:** Move 60% inventory by Day +1, hold remainder for Day +3 price peak.",
  },
];

const PROMPTS = ["Predict next week price", "Compare markets", "Should I wait?", "What risks exist?"];

function AdvisorPage() {
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setPending(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text:
            "Based on the latest mandi feeds, **Chennai Koyambedu** remains your strongest exit with an expected ₹2,580–₹2,650/q over the next 5 days.\n\n- AI confidence: **87%**\n- Risk level: **Low**\n- Best action: split-sell 70/30 across today and Day +3.",
        },
      ]);
      setPending(false);
    }, 900);
  };

  return (
    <AppShell title="SmartAg AI Advisor" subtitle="Ask anything about markets, crops, prices and risk.">
      <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
        <div className="flex h-[70vh] flex-col rounded-xl border border-border bg-card shadow-elevated">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3">
            <div className="grid h-7 w-7 place-items-center rounded-md gradient-ai text-white"><Sparkles className="h-3.5 w-3.5" /></div>
            <div className="text-sm font-semibold">SmartAg Advisor</div>
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Online
            </span>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "ai" && <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md gradient-ai text-white"><Sparkles className="h-3.5 w-3.5" /></div>}
                <div className={m.role === "user"
                  ? "max-w-[75%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                  : "max-w-[80%] text-sm leading-relaxed text-foreground prose prose-sm prose-headings:font-semibold prose-p:my-1 prose-ul:my-1"}>
                  {m.role === "user" ? m.text : <ReactMarkdown>{m.text}</ReactMarkdown>}
                </div>
                {m.role === "user" && <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-muted"><User className="h-3.5 w-3.5" /></div>}
              </motion.div>
            ))}
            {pending && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
                Thinking…
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-border p-3">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about prices, markets, risks…" />
            <Button type="submit" className="gradient-ai text-white" disabled={pending}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-elevated">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggested prompts</div>
            <div className="mt-3 flex flex-col gap-2">
              {PROMPTS.map((p) => (
                <button key={p} onClick={() => send(p)} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-left text-sm hover:bg-muted">
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-elevated">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Context</div>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              <li>Crop: <span className="text-foreground">Tomato</span></li>
              <li>Region: <span className="text-foreground">Madurai</span></li>
              <li>Inventory: <span className="text-foreground">20 t</span></li>
              <li>Window: <span className="text-foreground">7 days</span></li>
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
