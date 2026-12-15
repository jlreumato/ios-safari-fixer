import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0000_restrict_transformador_file_reads.sql"),
  "utf8",
);
const sql = migration.replace(/--[^\n]*/g, "").replace(/\s+/g, " ").trim();

describe("private Transformador file access", () => {
  it("excludes anonymous readers", () => {
    expect(sql).toContain('ON storage.objects TO authenticated USING');
    expect(sql).not.toMatch(/\bTO\s+(?:public|anon)\b/i);
  });

  it("requires the file owner or a verified administrator in this bucket", () => {
    expect(sql).toContain("bucket_id = 'transformador' AND ( owner_id = (SELECT auth.uid()::text) OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)) )");
  });

  it("changes only the selected read policy", () => {
    expect(sql.match(/;/g)).toHaveLength(1);
    expect(sql.startsWith('ALTER POLICY "Transformador videos readable"')).toBe(true);
    expect(sql).not.toMatch(/\b(?:INSERT|UPDATE|DELETE|DROP|CREATE)\b/i);
  });
});