import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const sql = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0001_restrict_transformador_video_visibility.sql"),
  "utf8",
).replace(/--[^\n]*/g, "").replace(/\s+/g, " ").trim();
const statements = sql.split(";").map((statement) => statement.trim()).filter(Boolean);
const adminCheck = "(SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))";

describe("Transformador video visibility", () => {
  it("limits authenticated reads to active videos or verified administrators", () => {
    expect(statements[0]).toBe(
      `ALTER POLICY "Authenticated can read videos" ON public.transformador_videos TO authenticated USING ( active = true OR ${adminCheck} )`,
    );
  });

  it("preserves administrator-only creation, editing and deletion", () => {
    expect(statements.slice(1)).toEqual([
      'DROP POLICY "Admins manage videos" ON public.transformador_videos',
      `CREATE POLICY "Admins insert videos" ON public.transformador_videos FOR INSERT TO authenticated WITH CHECK (${adminCheck})`,
      `CREATE POLICY "Admins update videos" ON public.transformador_videos FOR UPDATE TO authenticated USING (${adminCheck}) WITH CHECK (${adminCheck})`,
      `CREATE POLICY "Admins delete videos" ON public.transformador_videos FOR DELETE TO authenticated USING (${adminCheck})`,
    ]);
  });

  it("leaves anonymous reads and private file protection unchanged", () => {
    expect(sql).not.toContain('"Public can read active videos"');
    expect(sql).not.toContain("storage.objects");
    expect(statements).toHaveLength(5);
  });
});