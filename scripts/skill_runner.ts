import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-coloring-book-maker",
  "title": "AI Coloring Book Maker - Generate clean black-and-white vector line-art pages and KDP-ready coloring book themes | Tạo bộ tranh nét đen trắng sạch đẹp theo chủ đề để in sách tô màu cho trẻ em và người lớn",
  "description": "Generate clean black-and-white vector line-art pages and KDP-ready coloring book themes. Tạo bộ tranh nét đen trắng sạch đẹp theo chủ đề để in sách tô màu cho trẻ em và người lớn. Target: Educators, Parents, KDP Publishers / Giáo viên, Phụ huynh.",
  "prompts": [
    "When parents or teachers need custom printable coloring pages for kids (animals, alphabet, STEM, holidays)",
    "Khi phụ huynh hoặc giáo viên cần tạo bộ tranh tô màu theo chủ đề học tập cho trẻ em (con vật, chữ cái, lễ hội)",
    "When KDP self-publishers are building a 25-50 page themed coloring book for toddlers, kids, or adults"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
