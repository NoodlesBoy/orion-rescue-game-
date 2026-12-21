---
name: jumanji-orion-art-style
description: Chuẩn phong cách hình ảnh Hi-Bit 2D Pixel Art Arcade cho dự án game Jumanji / Hành Trình Giải Cứu Orion. Dùng skill này mỗi khi vẽ thêm nhân vật (theo ảnh thật), chân dung, sprite sheet, bối cảnh Stage (16:9), địa danh hoặc icon để giữ 100% đồng bộ phong cách với toàn bộ game.
---

# Jumanji / Orion — Chuẩn Phong Cách Hình Ảnh (Hi-Bit 2D Pixel Art Arcade)

Skill này khóa chặt phong cách đồ họa chủ đạo của dự án **Jumanji / Hành Trình Giải Cứu Orion** để bất kỳ ai (hoặc AI agent nào) tạo thêm nhân vật cho các vùng **R2, R3, R4**, thêm bối cảnh mới hoặc icon đều giữ nguyên chất lượng và ngôn ngữ hình ảnh thống nhất.

---

## 1. Phong Cách Chủ Đạo (Locked Art Direction)
- **Thẩm mỹ gốc**: **Modern Hi-Bit 2D Pixel Art Arcade**, lấy cảm hứng từ *Scott Pilgrim vs The World: The Game*, *Owlboy* và *Metal Slug* HD.
- **Kỹ thuật nét**:
  - Cụm pixel sắc nét (**crisp pixel clusters**), tuyệt đối dùng **nearest-neighbor** khi scale.
  - Viền ngoài tối đậm (**bold dark outline** `#070514` hoặc `#090612`, độ dày 1–2 pixel).
  - Đánh khối sáng tối theo mảng cel-shaded pixel 3–4 sắc độ rõ ràng (shadow / midtone / highlight), dùng dithering nhẹ có kiểm soát.
- **Cấm tuyệt đối (Negative Rules)**:
  - KHÔNG vẽ vector trơn mượt, gradient mờ kiểu web hiện đại, anime mượt không pixel, 3D render, hay ảnh chân thực (photorealism).
  - KHÔNG tự ý thêm chữ UI, watermark, thanh máu, hay khung viền thừa vào ảnh nền hoặc sprite.

---

## 2. Bảng Màu Chủ Đạo (Official Palette)
| Nhóm màu | Mã Hex tham chiếu | Mục đích sử dụng |
|---|---|---|
| **Viền & Bóng tối** | `#070514`, `#090612`, `#14194d` | Viền nhân vật, bóng đổ nền, chiều sâu không gian |
| **Vũ trụ Orion** | `#0d0a1a`, `#18142b`, `#2cf6ff`, `#7cf2ff` | Bầu trời đêm, hiệu ứng sao băng, viền neon HUD |
| **Vàng Arcade** | `#ffffff` → `#fff5a8` → `#ffe26a` → `#ff7b00` | Tiêu đề, huy hiệu, ánh sáng chiến thắng |
| **Áo đồng phục Team** | `#181b26`, `#2d3142`, cổ `#d8dee9` | Áo polo đen đồng phục của toàn bộ nhân vật |
| **Nguy hiểm / Sát thương** | `#ff2e55`, `#ff6b8b`, `#ff9e00` | Đảo núi lửa, tia sét, trạng thái bị thương |

---

## 3. Quy Chuẩn Cho Từng Loại Asset

### A. Nhân vật mới (từ ảnh chụp thật — cho Vùng R2, R3, R4)
1. **Tỉ lệ & Dáng**: Tỉ lệ arcade beat-'em-up 2D hơi chibi khỏe khoắn (đầu chiếm ~1/3 chiều cao tổng, vai rộng vừa phải, bàn tay & giày rõ nét).
2. **Nhận diện khuôn mặt**: Giữ đúng đặc điểm nhận diện từ ảnh gốc (kiểu tóc, kính râm/kính cận, râu/nụ cười, dáng người cao/thấp).
3. **Đồng phục bắt buộc**:
   - Mặc **áo polo màu đen** (`#181b26`, có cổ bẻ rõ nét).
   - **QUAN TRỌNG**: Màu **quần** và **giày sneaker** của mỗi nhân vật phải **khác biệt rõ rệt** với các nhân vật còn lại (tránh trùng màu quần xanh jean giống nhau) và **không được lem màu lên áo polo đen**.
4. **Nền tách sprite**: Vẽ trên nền đơn sắc tương phản cao (`#00FF00` xanh lá thuần hoặc `#FF00FF` hồng cánh sen thuần, không đổ bóng lên nền) để dễ tách nền trong suốt `.png`.
5. **Chân dung HUD (`portrait`)**: Kích thước vuông `1:1`, cận mặt + cổ áo polo đen, nhìn chếch 3/4 hoặc thẳng, biểu cảm tự tin (`normal`) và biểu cảm nhăn nhó/xước nhẹ (`injured`).

### B. Bối cảnh Stage & Địa danh (`16:9` — `1344×756`)
- **Tỷ lệ khung hình**: `16:9` ngang (`1344×756` hoặc tương đương 16:9 HD pixel art).
- **Bố cục an toàn**:
  - Đối với **nền Stage có nhân vật đứng**: Giữ khoảng **35%–45% phía dưới** thông thoáng, ít vật cản để đặt nhân vật đi lại.
  - Đối với **ảnh Địa danh / Kỳ quan** (như Đài phun nước, Sư tử phun nước, Tháp Pisa): Chủ thể chính phải chiếm **65%–75% khung hình**, căn giữa với khoảng thở đủ ở cả 4 cạnh, **không bao giờ bị cắt hay lẹm đỉnh/đáy**.

### C. Icon / Huy hiệu (`1:1`)
- Vuông `1:1`, mọi chi tiết quan trọng và chữ nằm gọn trong **vùng tròn an toàn 70% ở tâm** (tránh bị cắt góc khi dùng làm avatar nhóm WhatsApp/Zalo hoặc badge trong game).

---

## 4. Prompt Mẫu Copy-Paste Để Tạo Ảnh Chuẩn Style

### Mẫu 1: Vẽ nhân vật mới theo ảnh thật (Full-body Sprite)
```text
Modern Hi-Bit 2D Pixel Art Arcade full-body character sprite in the exact style of Scott Pilgrim vs The World: The Game and Owlboy.
Based on the uploaded reference photo, capture the person's exact hairstyle, glasses/facial features, and likeness in crisp 2D arcade proportions (head ~1/3 height, bold #070514 pixel outlines, clean 3-tone cel-shaded pixel clusters).
Outfit: Black polo shirt (#181b26) with crisp collar, paired with [CHỌN MÀU QUẦN KHÁC BIỆT, vd: olive cargo pants / burgundy chinos / khaki shorts] and [MÀU GIÀY SNEAKER, vd: white-red retro sneakers].
Pose: Standing confident three-quarter arcade idle stance facing slightly right.
Background: Solid flat #00FF00 chroma-key green background with NO floor shadow, NO text, NO UI, NO other characters.
```

### Mẫu 2: Vẽ Chân Dung HUD (`portrait` 1:1)
```text
1:1 square Modern Hi-Bit 2D Pixel Art Arcade character portrait icon (Scott Pilgrim vs The World style), matching the uploaded reference photo's exact face, hair, and glasses.
Wearing a black polo shirt (#181b26). Crisp pixel clusters, bold #070514 dark outline, vibrant 16-bit shading.
Expression: [Confident smile / Injured with band-aid and sweat drop].
Background: Solid dark cosmic indigo (#141126), NO text, NO frame border, NO watermark.
```

### Mẫu 3: Vẽ Bối Cảnh Stage 16:9 (`1344×756`)
```text
16:9 widescreen (1344x756) Modern Hi-Bit 2D Pixel Art Arcade background illustration (Scott Pilgrim vs The World / Owlboy HD pixel art aesthetic, crisp pixel clusters, bold dark outlines, vibrant palette, NO text, NO UI, NO watermarks, NO characters).
Subject: [MÔ TẢ BỐI CẢNH / ĐỊA DANH].
Composition: Keep the main focal structure completely uncropped with comfortable margins on all 4 sides, and keep the lower foreground floor open and unobstructed for 2D arcade characters to walk on.
```

---

## 5. Checklist Kiểm Tra Nhanh Trước Khi Đưa Vào Game (QA)
- [ ] Nhìn gần thấy rõ từng cụm pixel sắc nét (không bị mờ/nhòe kiểu AI tranh sơn dầu hay vector).
- [ ] Nhân vật mặc đúng **áo polo đen**, màu quần & giày tách biệt rõ ràng, không lem màu áo.
- [ ] Không có chữ rác, watermark hay thanh UI dính trong ảnh.
- [ ] Ảnh địa danh/vật thể không bị cắt mất đỉnh hoặc chân đế.
