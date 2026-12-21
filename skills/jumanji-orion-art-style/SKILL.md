---
name: jumanji-orion-art-style
description: Chuẩn thiết kế nhân vật và Sprite Sheet Animation phong cách Hi-Bit 2D Pixel Art Arcade cho dự án game Jumanji / Orion. Dùng skill này mỗi khi vẽ nhân vật mới (theo ảnh thật), bộ 12 frame animation (walk, idle, talk, escape, rps, hurt, ko) và 2 ảnh chân dung HUD (normal & injured) để giữ 100% đồng bộ phong cách với toàn bộ game.
---

# Jumanji / Orion — Chuẩn Thiết Kế Nhân Vật & Sprite Sheet Animation (Hi-Bit 2D Pixel Art)

Skill này tập trung **100% vào thiết kế nhân vật, chân dung HUD và Sprite Sheet Animation** cho dự án **Jumanji / Hành Trình Giải Cứu Orion** (dùng để tạo đồng bộ nhân vật cho các vùng **R1, R2, R3, R4**).

---

## 1. Phong Cách & Tỉ Lệ Nhân Vật (Locked Character Spec)
- **Thẩm mỹ gốc**: **Modern Hi-Bit 2D Pixel Art Arcade** (*Scott Pilgrim vs The World: The Game* / *Owlboy*).
- **Kỹ thuật vẽ**:
  - Cụm pixel sắc nét (**crisp pixel clusters**), scale bằng **nearest-neighbor** (không làm mờ/anti-alias).
  - Viền ngoài tối đậm (**bold dark outline** `#070514`, dày 1–2 px).
  - Tô bóng cel-shaded 3–4 sắc độ rõ ràng (shadow / midtone / highlight).
- **Tỉ lệ nhân vật**:
  - Chiều cao chuẩn đứng thẳng (`standH`): **~228–232 px** (trong sprite sheet gốc trước khi pack).
  - Đầu hơi to phong cách arcade beat-'em-up (~1/3 chiều cao), vai rộng vừa phải, bàn tay và giày sneaker rõ khối.
  - Giữ đúng đặc điểm nhận diện từ ảnh thật (kiểu tóc, kính râm/kính cận, khuôn mặt, vóc dáng).
- **Đồng phục & Phân biệt màu**:
  - **Áo polo màu đen** (`#181b26`, highlight `#2d3142`, viền cổ `#d8dee9`) — bắt buộc đồng nhất ở **tất cả** các frame và chân dung.
  - **Quần & Giày sneaker**: Mỗi nhân vật PHẢI dùng một màu quần (ví dụ: xám than, rêu olive, kaki be, nâu đất, xanh navy tối, đỏ đô...) và màu giày khác nhau để dễ phân biệt khi đứng chung đội hình, tuyệt đối **không để màu quần lem lên áo**.
- **Cấm tuyệt đối**: Không vẽ vector trơn, 3D render, anime mượt, bóng đổ xuống sàn trên nền chroma-key, chữ hay watermark.

---

## 2. Bộ Asset Bắt Buộc Cho Mỗi Nhân Vật Mới

Mỗi nhân vật (định danh bằng `{slug}`, ví dụ `nam`, `linh`, `minh`) cần đủ **3 file đầu ra**:
1. `{slug}_portrait.png` — Chân dung HUD bình thường (`1:1`, nền tối `#141126`).
2. `{slug}_portrait_injured.png` — Chân dung HUD bị thương (`1:1`, biểu cảm nhăn nhó, giọt mồ hôi, băng cá nhân/trầy nhẹ).
3. `{slug}_atlas.png` — **Sprite Sheet ngang gồm đúng 12 frame** tách nền trong suốt (`RGBA`) xếp từ trái sang phải theo thứ tự chuẩn của game.

---

## 3. Danh Sách Chính Xác 12 Frame Animation (`ANIM_FRAME_KEYS`)

Khi vẽ **Sprite Sheet** (12 ô bằng nhau xếp lưới `4 cột × 3 hàng` trên nền xanh lá `#00FF00` phẳng trước khi cắt ghép thành 1 dải ngang `{slug}_atlas.png`), các frame phải thể hiện đúng 12 trạng thái sau:

| STT | Key trong game | Mô tả động tác & tư thế | Mục đích sử dụng trong game |
|---|---|---|---|
| 1 | `walk0` | Bước chân trái lên, tay đánh tự nhiên (hướng 3/4 phải) | Chu kỳ đi bộ / chạy trên đảo & màn chọn nhân vật |
| 2 | `walk1` | Chân thu qua trụ (passing pose), người nhích lên 2–3 px | Chu kỳ đi bộ |
| 3 | `walk2` | Bước chân phải lên, đổi tay ngược lại | Chu kỳ đi bộ |
| 4 | `walk3` | Chân thu qua trụ (passing pose) hoàn thành vòng lặp | Chu kỳ đi bộ |
| 5 | `idle_alt` | Đứng thẳng tự tin, hơi nhún nhịp thở / vươn vai | Đứng nghỉ / chờ lượt / tạo dáng trên bệ xem trước |
| 6 | `talk` | Một tay giơ lên ra hiệu nói chuyện, miệng mở nhẹ | Tương tác trò chuyện giữa các nhân vật |
| 7 | `escape1` | Tay vung cao / vẫy gọi cầu cứu hoặc ăn mừng (nhịp 1) | Hoạt ảnh hò reo, mở khóa thuyền, cầu cứu |
| 8 | `escape2` | Đổi góc tay vẫy / nhún người (nhịp 2, thân hơi thấp hơn) | Kết hợp `escape1` tạo vòng lặp vẫy tay/ăn mừng |
| 9 | `rps` | Đưa tay ra phía trước nắm đấm / vung tay (oẳn tù tì / quyết tâm) | Mini-animation oẳn tù tì & cổ vũ |
| 10 | `hurt_walk0` | Khom người ôm bụng/vai, bước khập khiễng (nhịp 1) | Đi bộ khi bị thương (`HP ≤ 6`) hoặc nguy kịch (`HP ≤ 3`) |
| 11 | `hurt_walk1` | Khom người bước chân còn lại, vẻ mặt mệt mỏi (nhịp 2) | Kết hợp `hurt_walk0` thành dáng đi bị thương |
| 12 | `ko` | Ngã nằm ngang/gục xuống đất, mắt choáng (`X X` hoặc nhắm nghiền) | Trạng thái gục hẳn khi hết máu (`HP = 0`) |

> **Lưu ý quan trọng về tỉ lệ giữa các frame:**
> - Giữ kích thước đầu và thân **đồng đều 100%** giữa toàn bộ 11 frame đứng/đi (`walk0..hurt_walk1`) — không để frame đầu bị to hay nhỏ hơn các frame sau.
> - Frame `ko` nằm ngang nên chiều cao thấp hơn (~175 px) nhưng tổng chiều dài cơ thể vẫn khớp tỉ lệ nhân vật.
> - Tất cả sprite đều quay mặt **hướng 3/4 sang phải** (khi nhân vật đi sang trái, engine game sẽ tự lật ngang `scale(-1, 1)`).

---

## 4. Prompt Mẫu Copy-Paste Tạo Nhân Vật & Sprite Sheet

### Bước 1: Tạo Master Sprite Đứng Chuẩn (từ ảnh thật để chốt khuôn mặt)
```text
Modern Hi-Bit 2D Pixel Art Arcade full-body character sprite in the exact style of Scott Pilgrim vs The World: The Game and Owlboy.
Based on the uploaded reference photo, capture the person's exact hairstyle, glasses/facial features, and likeness in crisp 2D arcade proportions (head ~1/3 height, bold #070514 pixel outlines, clean 3-tone cel-shaded pixel clusters).
Outfit: Black polo shirt (#181b26) with crisp collar, paired with [MÀU QUẦN RIÊNG BIỆT, vd: olive cargo pants] and [MÀU GIÀY SNEAKER, vd: white-red retro sneakers].
Pose: Standing confident three-quarter arcade idle stance facing right.
Background: Solid flat #00FF00 chroma-key green background with NO floor shadow, NO text, NO UI, NO other characters.
```

### Bước 2: Tạo Sprite Sheet 12 Animation (lưới 4×3 dựa trên Master Sprite)
```text
Using the exact same character design, proportions, face, black polo shirt (#181b26), [MÀU QUẦN], and [MÀU GIÀY] from the approved master character sprite, generate a clean 4-column x 3-row (12-frame) Modern Hi-Bit 2D Pixel Art Arcade sprite sheet on a solid flat #00FF00 chroma-key green background.
Keep the character's head size, body scale, and pixel outline thickness (#070514) 100% consistent across every single cell, with NO grid lines, NO labels, NO text, NO floor shadows, and generous empty green spacing between cells so frames do not touch.

Row 1 (4 frames - Walk Cycle facing right):
- Cell 1: walk0 (left leg forward stride, arms swinging)
- Cell 2: walk1 (passing stride, upright)
- Cell 3: walk2 (right leg forward stride, opposite arm forward)
- Cell 4: walk3 (passing stride completing walk loop)

Row 2 (4 frames - Idle, Talk & Action facing right):
- Cell 5: idle_alt (confident standing idle pose)
- Cell 6: talk (talking pose with one hand gesturing, mouth slightly open)
- Cell 7: escape1 (both arms raised cheering / waving up)
- Cell 8: escape2 (arms lowered slightly / crouching bounce celebrating)

Row 3 (4 frames - RPS, Injured Walk & K.O.):
- Cell 9: rps (fist-pump / rock-paper-scissors forward hand pose)
- Cell 10: hurt_walk0 (hunched bruised limping walk step 1, grimacing)
- Cell 11: hurt_walk1 (hunched bruised limping walk step 2, fatigued)
- Cell 12: ko (knocked out lying flat horizontally on the ground, dizzy expression)
```

### Bước 3: Tạo 2 Chân Dung HUD (`portrait` 1:1)
```text
1:1 square Modern Hi-Bit 2D Pixel Art Arcade character portrait icon (Scott Pilgrim vs The World style), matching the exact character face, hair, glasses, and black polo shirt (#181b26) from the reference.
Crisp pixel clusters, bold #070514 dark outline, vibrant 16-bit shading.
Expression: [Normal: confident friendly smile / Injured: wincing with a small band-aid on cheek and blue sweat drop].
Background: Solid dark cosmic indigo (#141126), NO text, NO frame border, NO watermark.
```

---

## 5. Hướng Dẫn Đóng Gói Thành `{slug}_atlas.png` Đưa Vào Game
1. **Tách nền xanh `#00FF00`**: Chroma-key sạch nền xanh thành kênh alpha trong suốt (`RGBA`), khử viền xanh (defringe) quanh mép pixel tối `#070514`.
2. **Cắt từng frame & chuẩn hóa chiều cao**: Trim sát bounding box từng frame, chuẩn hóa chiều cao đứng `standH ≈ 228–232 px` (sử dụng **nearest-neighbor**).
3. **Ghép dải ngang 12 frame**: Xếp 12 frame thành 1 hàng ngang duy nhất (`walk0` → `walk1` → `walk2` → `walk3` → `idle_alt` → `talk` → `escape1` → `escape2` → `rps` → `hurt_walk0` → `hurt_walk1` → `ko`), cách nhau `2 px` trong suốt, lưu thành `assets/anims/{slug}_atlas.png`.
4. **Khai báo tọa độ**: Đo `x, y, w, h` và `anchorX` (tâm chân nhân vật theo trục ngang `0..1`) của 12 frame để điền vào `ATLAS_META` và thêm nhân vật vào `ROSTER` trong `game.js`.

---

## 6. Checklist QA Nhân Vật Trước Khi Đưa Vào Game
- [ ] Cả 12 frame có cùng kích thước đầu & tỉ lệ cơ thể (không có frame nào bị phóng to bất thường).
- [ ] Áo polo giữ nguyên màu đen `#181b26` trên mọi frame, màu quần & giày không bị lem lên áo.
- [ ] Nền tách sạch hoàn toàn, không còn viền xanh `#00FF00` hay bóng sàn dính chân.
- [ ] 2 ảnh portrait (`normal` & `injured`) đồng bộ khuôn mặt và kiểu tóc với sprite toàn thân.

---

## 7. Ảnh Tham Khảo Chuẩn Đính Kèm (`references/`)

Khi gửi skill này cho người khác hoặc AI agent tạo nhân vật mới, hãy đính kèm thư mục `references/` làm ảnh mẫu đối chiếu (style & layout reference):

- **Sprite Sheet 12 frame mẫu (Mr. Quốc)**: `references/quoc_atlas.png`
- **Chân dung HUD bình thường & bị thương (Mr. Quốc)**: `references/quoc_portrait.png`, `references/quoc_portrait_injured.png`
- **Sprite Sheet & Chân dung mẫu #2 (Mr. Tùng — minh họa khác màu quần/giày cùng đồng phục polo đen)**: `references/tung_atlas.png`, `references/tung_portrait.png`

![Sprite Sheet 12 Frame Mẫu - Mr. Quốc](references/quoc_atlas.png)
![Chân dung bình thường](references/quoc_portrait.png)
![Chân dung bị thương](references/quoc_portrait_injured.png)
![Sprite Sheet Mẫu #2 - Mr. Tùng](references/tung_atlas.png)
![Chân dung Mẫu #2](references/tung_portrait.png)

