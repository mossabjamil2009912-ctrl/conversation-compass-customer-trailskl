import { describe, expect, it } from "vitest";
import { decodeCopyValue, orderTables, parseBackup, prepareMerge } from "../../scripts/actes-backup";

describe("ACTES insert-only backup migration", () => {
  it("adds missing records without updating or deleting matching records", () => {
    const { sql } = prepareMerge([{ name: "catalog_items", columns: ["key", "name"], rows: [["existing", "new name"], ["missing", "added name"]] }]);
    expect(sql).toContain("ON CONFLICT DO NOTHING;");
    expect(sql).not.toMatch(/ON CONFLICT[^;]*DO UPDATE|\bDELETE\s+FROM\b|\bTRUNCATE\b/);
    expect(sql).toContain("EXCEPT SELECT to_jsonb(t) FROM public.catalog_items t");
    expect(sql).toContain("RAISE EXCEPTION 'Existing records changed in catalog_items'");
  });
  it("decodes COPY data without executing the dump's schema commands", () => {
    const tables = parseBackup("DROP TABLE public.customers;\nCOPY public.customers (id, name) FROM stdin;\n1\tO'Reilly\\nYafa\n\\.\n");
    expect(tables[0]?.rows[0]).toEqual(["1", "O'Reilly\nYafa"]);
    expect(prepareMerge(tables).sql).toContain("O''Reilly\nYafa");
    expect(prepareMerge(tables).sql).not.toContain("DROP TABLE");
    expect(decodeCopyValue(String.raw`\N`)).toBeNull();
    expect(decodeCopyValue(String.raw`\\N`)).toBe(String.raw`\N`);
  });
  it("imports parent rows before records referencing them", () => {
    expect(orderTables([
      { name: "quotes", columns: [], rows: [] },
      { name: "customers", columns: [], rows: [] },
      { name: "user_team", columns: [], rows: [] },
    ]).map((table) => table.name)).toEqual(["customers", "user_team", "quotes"]);
  });
  it("does not retain access credentials in migration files", () => {
    const { sql, credentialsOmitted } = prepareMerge([{ name: "acts_service_requests", columns: ["id", "review_token"], rows: [["request", "private-test-token"]] }]);
    expect(sql).not.toContain("private-test-token");
    expect(sql).toContain("INSERT INTO public.acts_service_requests (id)");
    expect(credentialsOmitted).toBe(1);
  });
  it("rewrites only asset references with a transferred equivalent", () => {
    const { sql, assetReferencesRewritten } = prepareMerge([{ name: "catalogs", columns: ["file_path"], rows: [["/old/file.pdf"], ["/private/file.pdf"]] }], { "/old/file.pdf": "/new/file.pdf" });
    expect(sql).toContain("/new/file.pdf");
    expect(sql).not.toContain("/old/file.pdf");
    expect(sql).toContain("/private/file.pdf");
    expect(assetReferencesRewritten).toBe(1);
  });
});