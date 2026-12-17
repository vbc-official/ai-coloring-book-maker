#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
