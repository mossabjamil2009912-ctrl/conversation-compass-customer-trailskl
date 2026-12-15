import { createFileRoute } from "@tanstack/react-router";
import { JoinEngineers } from "@/components/EngineerForm";

export const Route = createFileRoute("/acts_/join")({
  head: () => ({ meta: [
    { title: "ACTES — انضم إلى بوابة المهندسين" },
    { name: "description", content: "سجّل بياناتك المهنية للانضمام إلى مهندسي أكتس للطاقة الشمسية." },
    { property: "og:title", content: "ACTES — انضم إلى بوابة المهندسين" },
    { property: "og:description", content: "التسجيل في بوابة مهندسي أكتس للطاقة الشمسية." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: JoinEngineers,
});
