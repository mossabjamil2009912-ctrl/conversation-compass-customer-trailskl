import { createFileRoute } from "@tanstack/react-router";

// Short SMS link: /s/<8-char code> → redirect to a 1-hour signed URL of that customer's «ملف المنظومة».
export const Route = createFileRoute("/s/$code")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        if (!/^[a-z0-9]{8}$/.test(params.code)) return new Response("Not found", { status: 404 });
        const { supabaseAdmin: sb } = await import("@/lib/db.server");
        const path = `${params.code}/system.pdf`;
        const { data: meta } = await sb.from("study_sms").select("kind").eq("code", params.code).maybeSingle();
        const { STUDY_TITLES } = await import("@/lib/study-sms");
        const title = STUDY_TITLES[(meta?.kind ?? "system") as keyof typeof STUDY_TITLES] ?? "ملف المنظومة";
        const bucket = sb.storage.from("study-files");
        const [v, d] = await Promise.all([bucket.createSignedUrl(path, 3600), bucket.createSignedUrl(path, 3600, { download: "ACTES-system.pdf" })]);
        if (!v.data?.signedUrl || !d.data?.signedUrl) return new Response("الملف غير موجود", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
        const esc = (u: string) => u.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} - أكتس</title><style>body{margin:0;background:#e5e5e7;font-family:system-ui,Tahoma,sans-serif}header{position:fixed;top:0;inset-inline:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12)}b{color:#d71920;font-size:17px}header a{background:#d71920;color:#fff;text-decoration:none;font-weight:700;padding:9px 18px;border-radius:9px}#v{padding:62px 6px 12px;display:flex;flex-direction:column;align-items:center;gap:8px}canvas{width:100%;max-width:900px;height:auto;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15)}#m{text-align:center;color:#555;padding:40px 12px}#m a{color:#d71920;font-weight:700}</style></head><body><header><b>أكتس ACTES</b><a href="${esc(d.data.signedUrl)}">تحميل</a></header><div id="v"><div id="m">جارٍ فتح ${title}...</div></div><script src="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"></script><script>(async()=>{const m=document.getElementById("m"),v=document.getElementById("v");try{const L=window.pdfjsLib;L.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";const doc=await L.getDocument({url:"${esc(v.data.signedUrl)}",cMapUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",cMapPacked:true,standardFontDataUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/",disableFontFace:true,useSystemFonts:false}).promise;m.remove();const r=Math.min(window.devicePixelRatio||1,2.5);for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const w=Math.min(v.clientWidth-12,900);const s0=pg.getViewport({scale:1});const vp=pg.getViewport({scale:(w/s0.width)*r});const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;v.appendChild(c);await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise}}catch(e){m.innerHTML='تعذر عرض الملف هنا. <a href="${esc(v.data.signedUrl)}">فتح الملف</a>'}})()</script></body></html>`;
        return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
      },
    },
  },
});
