import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, Download, Eye, FileText, Loader2, Mic, Square, Volume2, X } from "lucide-react";
import type { ReactNode } from "react";
import { PdfView } from "@/components/PdfView";
import { findCatalogFile } from "@/lib/catalogs.functions";
import { useBackLayer } from "@/lib/use-back-layer";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import logo from "@/assets/actes-logo.png";
import { fixVoiceText } from "@/lib/voice-fix";

type Msg = { role: "user" | "assistant"; content: string; file?: { title: string; url: string | null } };

const SUGGEST = ["كم قدرة لوح سنتك؟", "كم MPPT في سوليس 50؟", "سعة بطارية فيدوس 16؟"];

// Short spoken version (no tables/markdown) so the phone voice starts fast.
function speechText(t: string) {
  return t.split("\n").filter((l) => !l.trim().startsWith("|")).join(" ")
    .replace(/[*#_`>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 260);
}

/** Floating smart assistant for the catalogs: short, direct answers from the catalogs. */
export function CatalogAssistant({ launcher, side = "left" }: { launcher?: (open: () => void) => ReactNode; side?: "left" | "right" } = {}) {
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<{ title: string; url: string } | null>(null);
  useBackLayer(open, () => { setViewing(null); setOpen(false); });
  useBackLayer(Boolean(open && viewing), () => setViewing(null));
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [rec, setRec] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const srRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);
  useEffect(() => { if ("speechSynthesis" in window) window.speechSynthesis.getVoices(); }, []);

  function stopAudio() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(null);
  }
  function speak(text: string, idx: number) {
    stopAudio();
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("ar"));
    const u = new SpeechSynthesisUtterance(speechText(text));
    if (voices[0]) { u.voice = voices[0]; u.lang = voices[0].lang; } else u.lang = "ar";
    u.rate = 1.1;
    u.onend = () => setPlaying((p) => (p === idx ? null : p));
    u.onerror = () => setPlaying((p) => (p === idx ? null : p));
    setPlaying(idx);
    window.speechSynthesis.speak(u);
  }

  // Device speech recognition: talk instead of typing (where the browser supports it).
  function toggleRec() {
    if (rec) { srRef.current?.stop(); return; }
    stopAudio();
    const W = window as unknown as Record<string, unknown>;
    const SR = (W["SpeechRecognition"] || W["webkitSpeechRecognition"]) as
      | (new () => { lang: string; interimResults: boolean; continuous: boolean;
          onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onend: () => void; onerror: () => void; start: () => void; stop: () => void })
      | undefined;
    if (!SR) { setMsgs((m) => [...m, { role: "assistant", content: "المتصفح لا يدعم الإدخال الصوتي، اكتب سؤالك." }]); return; }
    const r = new SR();
    r.lang = "ar-YE"; r.interimResults = false; r.continuous = false;
    let got = "";
    r.onresult = (e) => { got = Array.from(e.results).map((x) => x[0]?.transcript ?? "").join(" "); };
    r.onerror = () => {};
    r.onend = () => { setRec(false); srRef.current = null; if (got.trim()) void send(fixVoiceText(got), true); };
    try { r.start(); srRef.current = r; setRec(true); } catch { setRec(false); }
  }

  async function send(text: string, voice = false) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const f = await findCatalogFile({ data: { text: q } }).catch(() => null);
      if (f) {
        const reply: Msg = f.kind === "one"
          ? { role: "assistant", content: f.url ? `تفضل، هذا كتالوج **${f.title}**:` : `كتالوج **${f.title}** — الملف غير مرفوع بعد.`, file: { title: f.title, url: f.url } }
          : f.kind === "ask"
            ? { role: "assistant", content: `حدد القدرة المطلوبة (بالكيلوواط) لأرسل لك الكتالوج المناسب. المتوفر:\n${f.options.map((o) => `- ${o}`).join("\n")}` }
            : { role: "assistant", content: f.options.length ? `عذراً، لا يوجد كتالوج بقدرة ${f.kw}. المتوفر:\n${f.options.map((o) => `- ${o}`).join("\n")}` : "عذراً، لا يوجد كتالوج لهذه العلامة حالياً." };
        setMsgs((m) => [...m, reply]);
        return;
      }
      const r = await fetch("/api/public/catalog-assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      if (voice) {
        const at = next.length - 1;
        void fetch("/api/public/catalog-fix-question", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ q }) })
          .then((x) => x.json() as Promise<{ q?: string }>)
          .then((j) => { const f = j.q?.trim(); if (f) setMsgs((m) => m.map((x, i) => (i === at && x.role === "user" ? { ...x, content: f } : x))); })
          .catch(() => {});
      }
      if (!r.ok || !r.body) throw new Error();
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let out = "";
      setMsgs((m) => [...m, { role: "assistant", content: "" }]);
      setBusy(false);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        out += dec.decode(value, { stream: true });
        const t = out;
        setMsgs((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: t }; return c; });
      }
      if (voice && out) speak(out, next.length);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: navigator.onLine ? "عذراً، حدث خطأ. حاول مرة أخرى." : "المساعد يحتاج اتصالاً بالإنترنت." }]);
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    if (launcher) return <>{launcher(() => setOpen(true))}</>;
    return (
      <button onClick={() => setOpen(true)} aria-label="المساعد الذكي"
        className="fixed bottom-5 left-5 z-40 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-[3px] border-foreground bg-card p-1.5 shadow-lg ring-2 ring-primary/40 ring-offset-2 ring-offset-background transition-transform hover:scale-105">
        <span className="logo-fx h-full w-full"><img src={logo} alt="ACTES" className="h-full w-full object-contain" /></span>
      </button>
    );
  }

  return (
    <div dir="rtl" className={`fixed inset-x-[40px] bottom-3 z-50 flex h-[min(calc(78vh+76px),calc(100dvh-24px))] flex-col overflow-hidden rounded-2xl border-[3px] border-[#d71920] [border-block-end-color:#1d4ed8] [border-inline-start-color:#1d4ed8] bg-background text-foreground shadow-2xl sm:inset-x-auto ${side === "right" ? "sm:right-5" : "sm:left-5"} sm:w-[324px]`}>
      <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
        <div className="flex items-center gap-2 font-semibold">
          <span className="logo-fx"><img src={logo} alt="" className="h-7 w-7 rounded-full bg-card object-contain p-0.5" /></span>
          <span className="truncate">{viewing ? viewing.title : "المساعد الذكي"}</span>
        </div>
        {viewing && (
          <button onClick={() => setViewing(null)} aria-label="رجوع للمحادثة" className="ml-1 rounded-lg p-1 opacity-80 hover:opacity-100">
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
        <button onClick={() => { stopAudio(); setOpen(false); }} aria-label="إغلاق" className="rounded-lg p-1 opacity-80 hover:opacity-100">
          <X className="h-5 w-5" />
        </button>
      </div>
      {viewing && <div className="flex min-h-0 flex-1 flex-col"><PdfView url={viewing.url} autoRotate={false} /></div>}
      <div className={`flex-1 space-y-3 overflow-y-auto p-3 ${viewing ? "hidden" : ""}`}>
        {msgs.length === 0 && (
          <div className="space-y-3 pt-4 text-center">
            <p className="text-sm text-muted-foreground">اسأل عن أي منتج أو مواصفة — إجابة مختصرة من الكتالوجات.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {SUGGEST.map((s) => (
                <button key={s} onClick={() => void send(s)} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs hover:border-primary">{s}</button>
              ))}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-start" : "justify-end"}`}>
            <div className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground" : "border border-border bg-card"}`}>
              {m.role === "assistant" ? (
                <>
                  <div className="prose-sm [&_strong]:font-bold [&_table]:my-1 [&_table]:w-full [&_td]:border [&_td]:border-border [&_td]:px-1.5 [&_th]:border [&_th]:border-border [&_th]:px-1.5 [&_ul]:list-disc [&_ul]:pr-4">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content || "…"}</ReactMarkdown>
                  </div>
                  {m.file && (
                    <div className="mt-2 rounded-xl border border-border bg-background p-2">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold"><FileText className="h-4 w-4 shrink-0 text-primary" /><span className="line-clamp-2">{m.file.title}</span></div>
                      {m.file.url ? (
                        <div className="flex gap-2">
                          <button onClick={() => setViewing({ title: m.file!.title, url: m.file!.url! })} className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-primary px-2 py-1.5 text-xs text-primary-foreground"><Eye className="h-3.5 w-3.5" />فتح</button>
                          <a href={m.file.url.includes("?") ? `${m.file.url}&download=${encodeURIComponent(m.file.title + ".pdf")}` : m.file.url} download className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-border px-2 py-1.5 text-xs"><Download className="h-3.5 w-3.5" />تحميل</a>
                        </div>
                      ) : <p className="text-xs text-muted-foreground">الملف غير مرفوع بعد</p>}
                    </div>
                  )}
                  {m.content && (
                    <button onClick={() => (playing === i ? stopAudio() : speak(m.content, i))} aria-label="استماع" className="mt-1 text-muted-foreground hover:text-primary">
                      {playing === i ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    </button>
                  )}
                </>
              ) : m.content}
            </div>
          </div>
        ))}
        {busy && <div className="flex justify-end"><Loader2 className="h-5 w-5 animate-spin text-primary" /></div>}
        <div ref={endRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void send(input); }} className={`${viewing ? "hidden" : "flex"} items-center gap-2 border-t border-border p-2`}>
        <button type="button" onClick={toggleRec} aria-label="تحدث" className={`rounded-full p-2.5 ${rec ? "bg-destructive text-destructive-foreground" : "bg-muted text-foreground"}`}>
          {rec ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={rec ? "أستمع…" : "اكتب سؤالك…"}
          className="min-w-0 flex-1 rounded-full border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary" />
        <button type="submit" disabled={!input.trim() || busy} aria-label="إرسال" className="rounded-full bg-primary p-2.5 text-primary-foreground disabled:opacity-40">
          <ArrowUp className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
