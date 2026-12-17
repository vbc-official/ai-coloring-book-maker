---
name: ai-coloring-book-maker
description: "Generate clean black-and-white vector line-art pages and KDP-ready coloring book themes. Tạo bộ tranh nét đen trắng sạch đẹp theo chủ đề để in sách tô màu cho trẻ em và người lớn."
metadata:
  title: "AI Coloring Book Maker"
  group: "Global Bilingual"
  target_users: "Educators, Parents, KDP Publishers / Giáo viên, Phụ huynh"
  menu_categories: ["Design", "Education", "Lifestyle"]
  version: "1.0.0"
---

# AI Coloring Book Maker

Produce crisp, pure black-and-white coloring book pages, cohesive multi-page themes, and print-ready Amazon KDP / classroom PDF specifications with zero muddy grayscale shading.
Tạo bộ tranh tô màu nét đen trắng thuần túy, đồng bộ theo chủ đề cho lớp học hoặc xuất bản sách KDP, đảm bảo nét kín dễ tô và không bị lem xám khi in ấn.

**Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When parents or teachers need custom printable coloring pages for kids (animals, alphabet, STEM, holidays).
- Khi phụ huynh hoặc giáo viên cần tạo bộ tranh tô màu theo chủ đề học tập cho trẻ em (con vật, chữ cái, lễ hội).
- When KDP self-publishers are building a 25-50 page themed coloring book for toddlers, kids, or adults.
- Khi tác giả xuất bản sách (KDP) muốn lên danh sách chủ đề và prompt tạo tranh nét đồng nhất cho 25-50 trang sách.
- When existing AI line-art fails because of grayscale gradients, broken lines, or tiny uncolorable noise.
- Khi ảnh AI tạo ra bị dính bóng xám, nét đứt đoạn hoặc quá nhiều chi tiết vụn khiến trẻ nhỏ không tô được.
- **Example Triggers / Ví dụ yêu cầu:**
  - *"Plan a 10-page dinosaur coloring book for ages 4-7 with clean KDP prompts."*
  - *"Tạo bộ prompt vẽ tranh tô màu chủ đề làng quê Việt Nam khổ A4, nét đen trắng không đổ bóng."*
  - *"Fix my coloring page prompt so the output has pure white background and closed outlines."*

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Required / Bắt buộc | Smart Default / Mặc định thông minh |
| --- | --- | --- |
| Target age group / Độ tuổi người tô | Yes / Có | Ages 4-8 (Kids Bold & Easy) |
| Book or worksheet theme / Chủ đề bộ tranh | Yes / Có | Friendly Woodland Animals / Cozy Scenes |
| Number of pages / Số lượng trang | No / Không | 10-page starter outline (scalable to 30) |
| Trim size / Khổ giấy in | No / Không | `8.5 x 11 in` (US Letter / KDP Standard) or `A4` |
| Page complexity / Độ chi tiết nét | No / Không | Matched automatically to age group |

- If the user specifies a theme without age group, ask once or default to `Ages 4-8` and clearly note the line-weight preset used.
- Nếu người dùng chỉ nêu chủ đề mà chưa rõ độ tuổi, mặc định chọn nhóm `4-8 tuổi (Nét to, dễ tô)` và ghi chú rõ để dễ điều chỉnh.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Calibrate Complexity by Age Tier (Phân tầng độ khó theo độ tuổi):**
   - **Toddlers (Ages 2-4):** Extra-thick bold outlines (`4-6 pt`), 1-2 large central objects, zero background clutter.
   - **Kids (Ages 4-8):** Thick clean outlines (`2.5-4 pt`), clear closed shapes, simple cheerful background elements.
   - **Tweens & Adults (Ages 9+ / Stress Relief):** Fine crisp linework (`1-2 pt`), intricate botanical, architectural, or mandala patterns with balanced negative space.
2. **Enforce Pure Black-and-White Line Art Rules (Khóa quy tắc nét đen trắng thuần túy):**
   - Require `pure black ink on pure white background`, `closed vector-style outlines`, `no grayscale`, `no shading`, `no cross-hatching`, `no gradients`, `no 3D rendering`.
   - Use negative prompts explicitly excluding `gray, shading, watercolor, soft shadows, photorealistic, filled black areas`.
   - Lưu ý: Mọi vùng tô màu cần được khép kín đường viền (`closed shapes`) để khi in ra hoặc tô kỹ thuật số không bị lem màu.
3. **Structure a Cohesive Page List (Lập danh sách trang theo mạch chủ đề):**
   - Plan a balanced progression (e.g., Cover concept + Title/Belongs-To page + 10-30 distinct scene prompts) so pages do not look repetitive.
   - Vary framing (close-up character, wide habitat scene, pattern page) while keeping stroke thickness identical.
4. **Apply Print & KDP Margin Specs (Thiết lập lề in ấn & KDP chuẩn):**
   - Standardize on `8.5 x 11 in` (`215.9 x 279.4 mm`) at `300 DPI` (`2550 x 3300 px`), or `A4` (`2480 x 3508 px`) for local classroom printing.
   - Keep artwork inside a `0.5 in` (`12.7 mm`) safe margin (`0.625 in` inner gutter margin for 30+ page KDP books).
   - Recommend **single-sided printing** (blank or light patterned back page) to prevent marker bleed-through.
5. **Deliver Prompts + Post-Processing Guide (Xuất prompt & hướng dẫn làm sạch nét):**
   - Provide copy-pasteable positive + negative prompts per page plus a quick Threshold/Vectorize tip (e.g., PNG to SVG or Levels adjustment to force `#000000` & `#FFFFFF`).
   - Suggest adding a simple 1-line caption or vocabulary word at the bottom of kids' educational pages when appropriate.
   - **Common Line-Art Failures to Avoid (Lỗi thường gặp khi tạo tranh tô màu):**
     - Prompting "sketch" or "pencil drawing" which produces gray smudges and broken lines.
     - Leaving out negative exclusions (`shading, gradients, 3d render`), causing muddy gray fills that waste printer ink.
     - Overpacking toddler pages with tiny leaves, grass blades, or pebbles that kids ages 3-5 cannot color inside.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

- **1. Book Concept & Age Spec:** Target age, line thickness tier, trim size (`8.5x11 in` or `A4`), margin rules.
- **2. Page-by-Page Scene Plan:** Numbered list of distinct scenes/illustrations.
- **3. Master Style Wrapper + Negative Prompt:** Reusable prefix/suffix that locks stroke weight and pure B&W output.
- **4. Ready-to-Run Page Prompts:** Complete prompts for requested pages (or starter batch of 5-10).
- **5. Print & KDP Pre-Flight Tips:** Single-sided layout, `300 DPI` threshold cleanup, and PDF export settings.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Line weight and detail density strictly match the target age group (bold for kids, intricate for adults).
- [ ] Every prompt explicitly forbids grayscale, shading, gradients, and soft shadows.
- [ ] Outlines are described as closed, clean, and high-contrast (`#000000` on `#FFFFFF`).
- [ ] Print specs include `300 DPI`, safe margins (`>= 0.5 in`), and single-sided bleed-through protection.
- [ ] Includes post-processing threshold/contrast tip to eliminate off-white paper noise before PDF export.
- [ ] Reference templates checked in [references/templates.md](./references/templates.md).

### Age Tier Quick Matrix (Bảng phân tầng độ tuổi)
- **Ages 2-4 (Toddlers):** `4-6 pt` bold outlines, 1 main subject, zero background clutter, `10-15` coloring regions per page.
- **Ages 4-8 (Kids):** `2.5-4 pt` clean outlines, 1-2 characters + simple setting, `20-40` coloring regions per page.
- **Ages 9-12 (Tweens):** `1.5-2.5 pt` crisp outlines, fuller scenes and patterns, `40-80` regions per page.
- **Adults (Mindfulness):** `1-1.5 pt` fine symmetrical/botanical linework, `100+` intricate regions with balanced white breathing room.

### KDP & Classroom Production Workflow (Quy trình đóng gói PDF chuẩn)
- **Resolution Target:** Upscale or export every page at `2550 x 3300 px` (`8.5 x 11 in` at `300 DPI`) or `2480 x 3508 px` (`A4` at `300 DPI`).
- **Single-Sided Paging:** Place coloring artwork on odd-numbered right-hand pages and leave even-numbered left-hand pages blank (or with a light gray `"This page intentionally left blank / Trang giữ trống chống lem mực"` note).
- **Line Cleanup:** Run a quick `Threshold` or `Levels` pass (black point `40`, white point `220`) to turn faint gray artifacts into pure `#FFFFFF` paper.
- **Vector Conversion (Optional):** For crispest commercial print, trace high-contrast PNGs in Inkscape/Illustrator (`Black and White Logo` preset) and export PDF/X-1a.
- **Book Structure:** Title Page -> Copyright / Belongs-To Page -> 24-50 Coloring Pages -> Optional "Thank You / Review" Page.
- **Margin Safety Check:** Always preview the final PDF with visible `0.5 in` trim guides so no tail, ear, or border touches the cutter edge.
- **Consistent Stroke Weight:** Keep the exact same Master Style Wrapper on every page of a book so Page 1 and Page 30 look drawn by one illustrator.
- **Color-Test Page:** Include one blank `"Test Your Colors / Thử màu tại đây"` swatch grid page at the front of marker-friendly books.
