# Kế hoạch Thiên Cơ Thành

Chốt ngày 01/01/2027.

## Đã chốt
- Vào từ cầu đá phía bắc Thanh Vân Trấn, có lính gác. Mở từ Luyện Khí Tầng 4.
- Trong thành không động thủ. Bản đồ cỡ bằng trấn cũ (2720×1530).
- Sáu nơi: Phù Các, Trận Các, Thiên Bảo Các (đấu giá), Tán Tu Phường (chợ người chơi, đóng cửa tới khi có server), bia đá quảng trường (sau này là bảng xếp hạng), tửu lâu.
- Chợ người chơi, bảng xếp hạng và lưu tài khoản làm chung một đợt sau.

## Xong, không cần ảnh (v21.5)
- [x] Luật đấu giá, sáu đối thủ, hàng mỗi ngày: `js/dau-gia.js`
- [x] Màn hình đấu giá: `js/dau-gia-ui.js`, `css/dau-gia.css`
- [x] Hàng và giá của Phù Các, Trận Các: `js/cua-hang.js` (`phusu`, `transu`)
- [x] Lời chào, hỏi thăm, trò chuyện của bảy người, lời lính gác: `js/thanh-data.js`
- [x] Nút thử trong bảng Quản Trị

## Chờ ảnh (11 bảng)
- [ ] 1. Bản đồ: dựng lưới đi lại, vật che, biển tên, cổng, đường lên cầu
- [ ] 2. Nền trong Thiên Bảo Các: `assets/ui/dau-gia.webp`
- [ ] 3 tới 6. Phù Sư, Trận Sư, Chưởng Quỹ, lính gác
- [ ] 7 tới 9. Ba người dân đi dạo
- [ ] 10, 11. Chân dung: `assets/ui/cd-*.webp`, `assets/ui/dg-*.webp`, rồi bật `DG_ANH=1`

## Làm sau khi có bản đồ
- [ ] Lính gác chặn người dưới Tầng 4 (lời đã có ở `THN_CHAN`, `THN_QUA`)
- [ ] Đưa bảy người vào thiện cảm và bảng Nhân Mạch
- [ ] Nhiệm vụ ngắn dẫn tới thành khi lên Tầng 4
- [ ] Bản đồ nhỏ, bản đồ lớn, tên vùng
