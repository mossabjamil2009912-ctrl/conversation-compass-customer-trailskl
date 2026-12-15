import { createFileRoute } from "@tanstack/react-router";
import { CustomerExperience } from "@/components/CustomerExperience";
import logo from "@/assets/actes-logo.png";

export const Route = createFileRoute("/customer")({
  head: () => ({ meta: [
    { title: "أكتس — احسب عرض سعر منظومتك" },
    { name: "description", content: "احسب عرض سعر منظومة الطاقة الشمسية المناسبة لك من أكتس." },
    { property: "og:title", content: "أكتس — احسب عرض سعر منظومتك" },
    { property: "og:description", content: "احسب عرض سعر منظومة الطاقة الشمسية المناسبة لك من أكتس." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CustomerPage,
});

function CustomerPage() {
  return <div dir="rtl" className="flex min-h-screen flex-col bg-background lg:h-screen lg:overflow-hidden">
    <header className="flex shrink-0 items-center justify-center border-b border-border px-4 py-3">
      <span className="logo-fx"><img src={logo} alt="ACTES أكتس" className="h-10 w-auto" /></span>
    </header>
    <div className="min-h-0 flex-1"><CustomerExperience publicEntry /></div>
  </div>;
}
