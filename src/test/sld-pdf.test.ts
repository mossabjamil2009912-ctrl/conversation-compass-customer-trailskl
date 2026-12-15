import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { buildSld } from "@/lib/sld-pdf";
import type { SystemSpec } from "@/lib/pvsyst-calc";

const SPEC: SystemSpec = { kw: 10, invCount: 1, three: false, panels: 16, panelW: 720, batKwh: 16 };

describe("buildSld display options", () => {
  it("defaults to landscape (width > height) and switches to portrait (height > width)", async () => {
    const landscape = await PDFDocument.load(await buildSld("Test", SPEC, new Date("2026-01-01")));
    const lp = landscape.getPage(0);
    expect(lp.getWidth()).toBeGreaterThan(lp.getHeight());

    const portrait = await PDFDocument.load(await buildSld("Test", SPEC, new Date("2026-01-01"), {}, { orientation: "portrait" }));
    const pp = portrait.getPage(0);
    expect(pp.getHeight()).toBeGreaterThan(pp.getWidth());
    expect(pp.getWidth()).toBe(lp.getHeight());
    expect(pp.getHeight()).toBe(lp.getWidth());
  });

  it("generates distinct PDFs for dark and light themes", async () => {
    const dark = await buildSld("Test", SPEC, new Date("2026-01-01"), {}, { theme: "dark" });
    const light = await buildSld("Test", SPEC, new Date("2026-01-01"), {}, { theme: "light" });
    expect(Buffer.compare(Buffer.from(dark), Buffer.from(light))).not.toBe(0);
  });
});