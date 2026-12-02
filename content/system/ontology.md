---
title: Object Ontology & Schema
description: Canonical map of every first-class object in this Second Brain, where it lives, its required frontmatter, and its lifecycle.
object: system
stage: evergreen
tags:
  - system
  - ontology
---

Mọi thông tin trong Second Brain phải thuộc đúng **1 trong 8 Object** dưới đây. Không tạo thư mục tự phát ngoài hệ thống này trừ khi cập nhật lại bản đồ này trước.

## 1. Canonical Object Map

| Folder | `object` | Purpose | Lifecycle / Status |
| :--- | :--- | :--- | :--- |
| `memory/` | `memory` | Bộ nhớ tinh lọc (`core-memory.md`) & la bàn sáng (`morning-brief.md`) | `observed` → `pattern` → `core` |
| `self/` | `self` | **Object trung tâm:** bản sắc, mô hình tư duy, giới hạn, nguyên tắc, vấn đề cốt lõi | `observed` → `pattern` → `core` |
| `projects/` | `project` | Các dự án thực tế đang/sẽ/đã làm | `incubating` → `active` → `shipped` / `archived` |
| `ideas/` | `idea` | Ý tưởng chưa làm — ủ & đánh giá trước khi thành project | `raw` → `incubating` → `promoted` / `parked` |
| `plans/` | `plan` | Kế hoạch thực thi & danh sách to-do dạng `- [ ]` | `active` → `done` |
| `diary/` | `diary` | Nhật kí hàng ngày (`YYYY-MM-DD.md`) — nguyên liệu thô để extract | Chronological log |
| `notes/` | `note` | Tri thức nguyên tử (1 ý / 1 file) | `seedling` → `budding` → `evergreen` |
| `library/` | `library` | Đúc kết từ sách, paper, video, repo bên ngoài | `seedling` → `budding` → `evergreen` |
| `system/` | `system` | Luật chơi, schema, rubric đánh giá, giao thức AI agent | `evergreen` |

## 2. Standard Frontmatter Schema

Mọi file Markdown công khai cần có phần frontmatter gọn, thống nhất:

```yaml
---
title: Concise, Descriptive Title
description: One-sentence summary (powers hover previews AND /llms.txt)
object: self | memory | project | idea | plan | diary | note | library | system
stage: seedling # seedling | budding | evergreen
status: active # optional — for projects, ideas, plans
confidence: observed # optional — observed | pattern | core (for self & memory)
tags:
  - topic
---
```

## 3. Data Flow (Từ thô → Cốt lõi)
1. **Capture:** Viết thô vào `diary/YYYY-MM-DD.md` (Obsidian) hoặc trò chuyện với AI.
2. **Extract:** Tách ra đúng Object: giới hạn/tư duy → `self/`, ý tưởng → `ideas/`, dự án → `projects/`, kiến thức → `notes/`.
3. **Distill:** Insight nào vượt qua [[system/evaluation-rubric|3-Gate Filter]] → thăng hạng vào `memory/core-memory.md`.
4. **Remind:** Mỗi ngày tổng hợp lại thành 1 trang đọc 2 phút tại [[memory/morning-brief]].
