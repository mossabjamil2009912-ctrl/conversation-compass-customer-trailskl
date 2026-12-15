import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Lock, Headphones, ShieldCheck, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sectionLabels, type CrmSection } from "@/lib/crm-sections";
import { FrontendRedirect } from "@/components/FrontendRedirect";
import { loginAccess } from "@/lib/quote-access.functions";
import { UserLoginForm } from "@/components/UserLoginForm";
import logo from "@/assets/actes-logo.png";
import { enterRememberedAdmin, rememberedAdmin } from "@/lib/remembered-admin";

export function AccessLogin({ onOk }: { onOk: (mode: "user" | "admin", password: string, section: CrmSection) => void }) {
  const login = useServerFn(loginAccess);
  const [section, setSection] = useState<CrmSection | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [holding, setHolding] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const WRONG = "تعذر الدخول؛ تحقق من كلمة المرور والاتصال";
  const submit = async (sec: CrmSection) => {
    setBusy(true); setError("");
    try { const result = await login({ data: { mode: "admin", password } }); onOk(result.mode, password, sec); }
    catch { setError(WRONG); }
    finally { setBusy(false); }
  };
  const cancelHold = () => { if (holdTimer.current) clearTimeout(holdTimer.current); holdTimer.current = null; setHolding(false); };
  const startHold = () => {
    if (section !== "admin" || !password || busy) return;
    cancelHold(); setHolding(true);
    holdTimer.current = setTimeout(() => { holdTimer.current = null; setHolding(false); void submit("admin"); }, 3000);
  };
  return <main dir="rtl" className="flex min-h-screen items-center justify-center bg-background p-6">
    <FrontendRedirect />
    <div className="w-full max-w-sm space-y-6">
      <div className="flex flex-col items-center gap-3">
        <span className="logo-fx"><img src={logo} alt="ACTES أكتس" className="h-20 w-auto" /></span>
      </div>
      <div className="grid gap-3">
        {(['sales', 'service', 'user', 'admin'] as const).map((item) => {
          const Icon = item === 'sales' ? ShoppingCart : item === 'service' ? Headphones : item === 'user' ? User : ShieldCheck;
          return <Button key={item} variant={section === item ? 'default' : 'outline'} className="h-14 justify-start px-5" aria-pressed={section === item} disabled={busy} onClick={async () => {
            setSection(item); setPassword(''); setError('');
            if (item === 'admin' || item === 'user') return;
            setBusy(true);
            try {
              const saved = await enterRememberedAdmin((p) => login({ data: { mode: 'admin', password: p } }));
              if (saved) onOk('admin', saved, item);
            } catch { setError('تعذر الدخول؛ تحقق من الاتصال ثم حاول مجدداً'); }
            finally { setBusy(false); }
          }}><Icon />{sectionLabels[item]}</Button>;
        })}
      </div>
      {section === 'user' && !busy && <UserLoginForm onOk={() => onOk('user', '', 'user')} />}
      {section && section !== 'user' && !busy && <form className="space-y-3" onSubmit={async (e) => {
        e.preventDefault();
        // Administrator entry opens only with a 3-second press on the button.
        if (section === "admin") { setError(WRONG); return; }
        await submit(section);
      }}>
        <label htmlFor="access-password" className="block text-sm font-semibold">كلمة مرور المسؤول</label>
        <div className="relative"><Lock className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" /><input id="access-password" type="password" autoComplete="current-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} className="h-10 w-full rounded-md border border-input bg-background pr-9 pl-3 outline-none focus:ring-2 focus:ring-ring" /></div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="relative w-full overflow-hidden select-none" disabled={busy || !password}
          onPointerDown={startHold} onPointerUp={cancelHold} onPointerLeave={cancelHold} onPointerCancel={cancelHold} onContextMenu={(e) => e.preventDefault()}>
          {holding && <span aria-hidden="true" className="absolute inset-y-0 right-0 bg-primary-foreground/25 animate-[actes-hold_3s_linear_forwards]" />}
          <span className="relative">{busy ? "جاري الدخول..." : "دخول"}</span>
        </Button>
      </form>}
      {busy && <p role="status" className="text-center text-sm text-muted-foreground">جاري الدخول...</p>}
    </div>
  </main>;
}
