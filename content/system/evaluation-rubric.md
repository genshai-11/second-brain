---
title: Evaluation Rubric & 3-Gate Memory Filter
description: Quality gates that decide what enters Core Memory, how self-patterns are promoted, and how ideas and notes are evaluated.
object: system
stage: evergreen
tags:
  - system
  - evaluation
---

Bộ lọc này giúp Second Brain **sắc bén theo thời gian** thay vì phình to thành bãi rác ghi chú.

## 1. The 3-Gate Memory Filter (Conversation → Memory)
Trước khi ghi một insight từ hội thoại hoặc nhật kí vào `self/` hoặc `memory/core-memory.md`, Brain Manager Agent phải kiểm tra đủ **3 cổng**:

1. **Gate 1 — Durability (Độ bền):** *30 ngày nữa điều này còn giúp chủ nhân ra quyết định tốt hơn hoặc tránh lặp lại sai lầm cũ không?*
   - Nếu **Không** (chỉ là chuyện vụn/cảm xúc thoáng qua) → chỉ giữ trong `diary/YYYY-MM-DD.md`.
   - Nếu **Có** → qua Gate 2.
2. **Gate 2 — Object Routing (Đúng địa chỉ):** Thuộc chính xác Object nào theo [[system/ontology]]?
   - Điểm nghẽn / thói quen cản trở → `self/limits-and-patterns.md`
   - Cách phân tích / heuristic → `self/thinking-models.md`
   - Luật sống / làm việc → `self/principles.md`
   - Mối quan tâm / bài toán lớn → `self/interests-problems.md`
   - Ý tưởng chưa làm → `ideas/<slug>.md`
   - Thay đổi dự án → `projects/<slug>.md`
3. **Gate 3 — Confidence Promotion (Độ tin cậy):**
   - `observed` — Mới xuất hiện 1 lần (ghi vào file `self/*` tương ứng, **chưa** đẩy lên `core-memory.md` trừ khi chủ nhân xác nhận rõ đây là nguyên tắc nền tảng).
   - `pattern` — Lặp lại ≥ 2 lần ở các ngày/bối cảnh khác nhau → gắn bằng chứng (ngày + link `[[diary/...]]`).
   - `core` — Đã kiểm chứng rõ ràng hoặc chủ nhân chốt thành kim chỉ nam → đưa vào [[memory/core-memory]] và đủ điều kiện xuất hiện trong [[memory/morning-brief]].

## 2. Idea Evaluation Rubric (`ideas/`)
Chấm nhanh 3 tiêu chí từ **1 đến 5**:
- **Impact (1–5):** Làm xong có tạo bước nhảy rõ rệt cho mục tiêu của mình không?
- **Effort (1–5):** Mức độ tốn công/thời gian *(số càng thấp càng nhẹ)*.
- **Excitement (1–5):** Mức độ tò mò & năng lượng thật sự khi nghĩ về nó.
- **Promotion rule:** Chỉ chuyển từ `ideas/` → `projects/` khi dự án hiện tại còn đủ băng thông *và* ý tưởng có `Impact ≥ 4` hoặc `Excitement = 5` kèm bước thử nghiệm đầu tiên ≤ 1 tuần.

## 3. Note Maturity Rubric (`notes/`)
- `seedling`: Ý sơ khai, chưa nhiều liên kết.
- `budding`: Ý rõ ràng, có ví dụ thực tế và ≥ 2 `[[wikilinks]]`.
- `evergreen`: Đã được kiểm chứng qua thời gian, cô đọng, liên kết vào ít nhất 1 [[maps/index|Map of Content]].
