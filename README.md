# AI Coloring Book Maker

> **EN:** Generate clean black-and-white vector line-art pages and KDP-ready coloring book themes | **VI:** Tạo bộ tranh nét đen trắng sạch đẹp theo chủ đề để in sách tô màu cho trẻ em và người lớn
> **Target Users / Đối tượng:** Educators, Parents, KDP Publishers / Giáo viên, Phụ huynh | **Group:** Global Bilingual | **Categories:** `Design, Education, Lifestyle`

Generate clean black-and-white vector line-art pages and KDP-ready coloring book themes. Tạo bộ tranh nét đen trắng sạch đẹp theo chủ đề để in sách tô màu cho trẻ em và người lớn.

---

## When to Use / Khi nào sử dụng

- When parents or teachers need custom printable coloring pages for kids (animals, alphabet, STEM, holidays).
- Khi phụ huynh hoặc giáo viên cần tạo bộ tranh tô màu theo chủ đề học tập cho trẻ em (con vật, chữ cái, lễ hội).
- When KDP self-publishers are building a 25-50 page themed coloring book for toddlers, kids, or adults.
- Khi tác giả xuất bản sách (KDP) muốn lên danh sách chủ đề và prompt tạo tranh nét đồng nhất cho 25-50 trang sách.
- When existing AI line-art fails because of grayscale gradients, broken lines, or tiny uncolorable noise.

## Workflow / Quy trình thực hiện

1. **Calibrate Complexity by Age Tier (Phân tầng độ khó theo độ tuổi):**
2. **Enforce Pure Black-and-White Line Art Rules (Khóa quy tắc nét đen trắng thuần túy):**
3. **Structure a Cohesive Page List (Lập danh sách trang theo mạch chủ đề):**
4. **Apply Print & KDP Margin Specs (Thiết lập lề in ấn & KDP chuẩn):**
5. **Deliver Prompts + Post-Processing Guide (Xuất prompt & hướng dẫn làm sạch nét):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-coloring-book-maker/SKILL.md](./skills/ai-coloring-book-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-coloring-book-maker/references/templates.md](./skills/ai-coloring-book-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-coloring-book-maker.git
```

### Antigravity (Plugin)
Copy `ai-coloring-book-maker/` into your plugins directory / Chép thư mục `ai-coloring-book-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-coloring-book-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-coloring-book-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-coloring-book-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-coloring-book-maker/SKILL.md` and bilingual templates in `skills/ai-coloring-book-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When parents or teachers need custom printable coloring pages for kids (animals, alphabet, STEM, holidays)"*
- *"Khi phụ huynh hoặc giáo viên cần tạo bộ tranh tô màu theo chủ đề học tập cho trẻ em (con vật, chữ cái, lễ hội)"*
- *"When KDP self-publishers are building a 25-50 page themed coloring book for toddlers, kids, or adults"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
