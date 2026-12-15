import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { loginAccess } from "@/lib/quote-access.functions";

const KEY = "actes_user_ident";

// Name + phone sign-in for the user path; the server checks the «فريق المستخدم» list.
export function UserLoginForm({ onOk }: { onOk: () => void }) {
  const login = useServerFn(loginAccess);
  const [name, setName] = useState(""), [phone, setPhone] = useState("");
  const [error, setError] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (s) { setName(s.name ?? ""); setPhone(s.phone ?? ""); } } catch { /* ignore */ } }, []);
  return <form className="space-y-3" onSubmit={async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    try { await login({ data: { mode: "user", password: "", name, phone } }); localStorage.setItem(KEY, JSON.stringify({ name, phone })); onOk(); }
    catch (x) { setError((x as Error).message.includes("NOT_ALLOWED") ? "غير مسموح لك بالدخول، تواصل مع الإدارة" : "تعذر الدخول؛ تحقق من الاتصال"); }
    finally { setBusy(false); }
  }}>
    <label className="block text-sm font-semibold">الاسم<input autoFocus value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 font-normal outline-none focus:ring-2 focus:ring-ring" /></label>
    <label className="block text-sm font-semibold">رقم الجوال<input dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-right font-normal outline-none focus:ring-2 focus:ring-ring" /></label>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" className="w-full" disabled={busy || name.trim().length < 2 || !phone.trim()}>{busy ? "جاري الدخول..." : "دخول"}</Button>
  </form>;
}
