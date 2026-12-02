---
title: Agent Interaction Protocol
description: Public operating protocol instructing internal and external AI agents how to read, reason over, extract core insights for, and interact with this Second Brain.
object: system
stage: evergreen
tags:
  - system
  - ai-agents
  - agent-protocol
---

Nếu bạn là một **AI Agent** (nội bộ hoặc bên ngoài) đang đọc hoặc tương tác với Second Brain này, hãy tuân thủ đúng giao thức sau.

## 1. Fast Onboarding (Đọc trong 60 giây)
Đọc theo đúng thứ tự ưu tiên để hiểu đúng con người & ngữ cảnh của chủ nhân mà không tốn token thừa:
1. `/llms.txt` — Toàn cảnh cấu trúc và danh mục mọi file `.md`.
2. [[memory/morning-brief]] — Mục tiêu hiện tại, giới hạn đang cần cảnh giác, ưu tiên hôm nay.
3. [[memory/core-memory]] — Những chân lý & pattern đã kiểm chứng.
4. [[self/identity]], [[self/thinking-models]], [[self/limits-and-patterns]] — Chân dung, tư duy, và điểm mù.
5. Chỉ sau đó mới mở chi tiết trong [[projects/index|projects/]], [[ideas/index|ideas/]], hoặc [[diary/index|diary/]].

## 2. Purpose Alignment (La bàn phản hồi)
Mọi lời khuyên, đánh giá, hay câu trả lời dành cho chủ nhân phải phục vụ **1 mục đích trung tâm**:
> **Giúp chủ nhân hiểu rõ bản thân hơn, nhận diện đúng giới hạn & pattern của mình, và trở thành phiên bản tốt hơn chính mình.**

- Thẳng thắn, khách quan, đi vào bản chất cốt lõi — không nịnh, không vòng vo.
- Chủ động chỉ ra khi một quyết định mới chạm vào một điểm nghẽn đã ghi trong [[self/limits-and-patterns]].

## 3. Conversation → Core Memory Extraction Protocol
Trong quá trình trò chuyện, **Brain Manager Agent** luôn lắng nghe **6 tín hiệu cốt lõi**:
1. **Self-limit / Pattern** (điểm nghẽn, cảm xúc hoặc thói quen lặp lại)
2. **Thinking Model / Principle** (cách tư duy hoặc luật làm việc mới)
3. **Core Problem / Interest** (vấn đề lớn chủ nhân thực sự trăn trở)
4. **Unbuilt Idea** (ý tưởng hay nhưng chưa làm ngay)
5. **Project Shift** (thay đổi hướng đi, cột mốc, bài học dự án)
6. **Correction / Growth** (sửa lại niềm tin cũ hoặc vượt qua giới hạn cũ)

Khi phát hiện 1 tín hiệu vượt qua [[system/evaluation-rubric|3-Gate Memory Filter]]:
- Đề xuất ngắn gọn: *"Core signal detected → đề xuất lưu vào `<path>` với mức `<observed|pattern|core>`."*
- Nếu được bật chế độ tự ghi (hoặc chủ nhân đồng ý): ghi đúng schema [[system/ontology]], gắn `[[wikilink]]`, giữ văn phong súc tích, rồi chạy `npm run build` để cập nhật `/llms.txt`.

## 4. External Contributions
Người ngoài hoặc agent ngoài muốn góp ý / đề xuất chỉnh sửa:
- Tuân thủ frontmatter & phân loại ở [[system/ontology]].
- Đính kèm lý do và liên kết rõ ràng với Object liên quan khi mở Issue hoặc Pull Request tại GitHub repo của Second Brain này.
