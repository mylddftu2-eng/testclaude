# HSK5 cùng Boya — web học tiếng Trung HSK3 → HSK4 → HSK5

Trang web tĩnh (HTML/CSS/JS thuần, không cần cài đặt) dành cho người học giáo trình **博雅汉语 (Boya)**: ôn chắc HSK3, học kỹ HSK4 rồi lên **HSK5**.

## Cách dùng
- Mở trực tiếp file `index.html` bằng trình duyệt, **hoặc**
- Đưa lên GitHub Pages rồi cài lên màn hình chính điện thoại như một ứng dụng (xem bên dưới).

## Cài lên màn hình chính điện thoại (PWA)
Trang đã có manifest, biểu tượng và service worker nên cài được như app, mở toàn màn hình và **dùng được khi không có mạng**.

1. **Đưa lên mạng bằng GitHub Pages** (cần làm 1 lần, trên trình duyệt):
   - Repo đang *private*: GitHub Pages miễn phí chỉ dùng cho repo *public*. Vào **Settings → General → Danger Zone → Change visibility → Public** (hoặc dùng gói GitHub Pro để giữ private).
   - Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch**, chọn nhánh chứa code (ví dụ `main` sau khi gộp, hoặc `claude/admiring-cori-alqitx`), thư mục `/ (root)` → **Save**.
   - Sau 1–2 phút trang có địa chỉ dạng `https://<tên-tài-khoản>.github.io/testclaude/`.
2. **Cài lên điện thoại:**
   - **iPhone (Safari):** mở địa chỉ trên → nút **Chia sẻ** ⬆️ → **Thêm vào MH chính** (Add to Home Screen) → Thêm.
   - **Android (Chrome):** mở địa chỉ trên → menu **⋮** → **Cài đặt ứng dụng** / **Thêm vào màn hình chính**.
3. Mở app từ biểu tượng **学 HSK Boya**. Khi cập nhật code, mở app lúc có mạng để nhận bản mới.

> Tiến độ học lưu trong chính app trên điện thoại. Muốn chuyển từ máy tính sang điện thoại, dùng **Cài đặt → Xuất / Nhập tiến độ**.

Tiến độ được lưu trong trình duyệt (localStorage). Dùng **Cài đặt → Xuất tiến độ** để sao lưu hoặc chuyển sang máy khác.

## Tính năng
| Mục | Nội dung |
|---|---|
| 🏠 Hôm nay | Lịch học ~60 phút/ngày, việc cần làm của tuần, chuỗi ngày học, đếm ngược ngày thi |
| 🗺️ Lộ trình | 32 tuần / 5 giai đoạn: ôn HSK3 → học HSK4 → về đích HSK4 → HSK5 → luyện đề; ghi số bài Boya từng tuần |
| 🃏 Thẻ từ | Lặp lại ngắt quãng (kiểu SM-2), ~800 từ HSK3/HSK4/HSK5 kèm câu ví dụ, chiều Trung→Việt và Việt→Trung |
| 📝 Luyện đề | 8 dạng bài giống đề thi: nghe đúng/sai, nghe hội thoại, chọn câu đáp, chọn từ điền chỗ trống, sắp xếp câu ABC, đọc hiểu, sắp xếp từ thành câu, nhìn pinyin viết chữ; thi thử mini HSK3/4/5 có chấm điểm thang 300 |
| 字 Mặt chữ | Quiz chữ↔nghĩa, nghe→chữ, 24 nhóm chữ dễ nhầm, 26 bộ thủ, luyện viết theo thứ tự nét (Hanzi Writer) |
| 💬 Giao tiếp | 10 chủ đề mẫu câu, 5 hội thoại nhập vai, luyện nghe; đọc bằng giọng tiếng Trung của trình duyệt |
| 📐 Ngữ pháp | 36 cấu trúc HSK3–HSK5, lọc theo cấp + bài sắp xếp câu |
| 📚 Từ vựng | Tra cứu, lọc theo trạng thái; thêm/nhập hàng loạt từ mới của từng bài Boya |

## Ghi chú
- Phát âm dùng Web Speech API: cần trình duyệt có giọng tiếng Trung (Chrome, Edge, Safari đều có).
- Luyện viết tải thư viện Hanzi Writer từ CDN: lần đầu cần Internet, những chữ đã mở sẽ được lưu để dùng offline.
- Trang không chép nội dung giáo trình Boya; bạn tự thêm từ mới của từng bài trong mục **Từ vựng → Thêm từ Boya**.
