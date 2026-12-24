# Game Portfolio — Phạm Xuân Hoàng

Trang web tổng hợp danh sách game thương mại & dự án tiêu biểu của **Phạm Xuân Hoàng** (Senior Unity Developer & Game Development Team Lead).

## Tính năng
- Khu **Featured** ở đầu trang cho các game có trường `featured` trong `games.js` (ảnh nằm trong `assets/featured/`).
- Hiển thị **Icon game**, **Tên game**, **Studio**, **Thể loại**, **Lượt tải**.
- Bấm vào từng game sẽ tự động mở **link Store** (Google Play / App Store). Nếu không có link Store sẽ tự động mở **link YouTube Demo**.
- Hỗ trợ lọc theo Studio (`DCD Games`, `Topebox`, `Gameloft`) và chuyển đổi ngôn ngữ **VI / EN**.

## Cách cập nhật danh sách game
Chỉ cần sửa file `games.js` và điền thông tin từng game:
- `icon`: Link ảnh icon trên Store (hoặc ảnh local trong `assets/icons/`)
- `storeUrl`: Link Google Play / App Store
- `youtubeUrl`: Link YouTube Demo (dùng khi không có `storeUrl`)
- `downloads`: Lượt tải (VD: `"1M+"`, `"500K+"`)

## Cách đưa lên mạng miễn phí (GitHub Pages)
1. Push thư mục này lên một repo GitHub public (VD: `game-portfolio`).
2. Vào **Settings → Pages → Deploy from a branch → main / root**.
3. Lấy link `https://<github-username>.github.io/game-portfolio/` gắn thẳng vào CV PDF.
