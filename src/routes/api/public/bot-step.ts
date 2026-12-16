import { createFileRoute } from "@tanstack/react-router";
import { timingSafeEqual } from "node:crypto";
import { botQuoteSchema, botQuoteTurn, quoteWhatsApp } from "@/lib/customer-quote-bot";

export const Route = createFileRoute("/api/public/bot-step")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const got = Buffer.from(request.headers.get("x-bot-secret") ?? ""),
          expected = Buffer.from(process.env["BOT_INGEST_SECRET"] ?? "");
        if (!expected.length || got.length !== expected.length || !timingSafeEqual(got, expected))
          return new Response("Unauthorized", { status: 401 });
        const raw = await request.text();
        if (new TextEncoder().encode(raw).length > 32768)
          return new Response("Request too large", { status: 413 });
        let input;
        try {
          input = botQuoteSchema.parse(JSON.parse(raw));
        } catch {
          return Response.json({ error: "طلب غير صالح" }, { status: 400 });
        }
        try {
          const { liveCustomerQuote } = await import("@/lib/customer-quote.server");
          const result = await botQuoteTurn(input, liveCustomerQuote);
          return Response.json(
            { ...result, wa_payload: quoteWhatsApp(result.step, "", result.draft, result.error) },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch (error) {
          console.error(
            "Customer bot step failed",
            error instanceof Error ? error.message : "Unknown error",
          );
          return Response.json(
            { error: "تعذر تحميل مسار العملاء؛ حاول مرة أخرى دون فقد إجاباتك" },
            { status: 503, headers: { "Cache-Control": "no-store" } },
          );
        }
      },
    },
  },
});
