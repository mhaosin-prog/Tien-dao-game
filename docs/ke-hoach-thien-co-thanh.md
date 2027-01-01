# Kế hoạch Thiên Cơ Thành

Chốt ngày 01/01/2027.

## Đã chốt
- Vào từ cầu đá phía bắc Thanh Vân Trấn, có lính gác. Mở từ Luyện Khí Tầng 4.
- Trong thành không động thủ. Bản đồ cỡ bằng trấn cũ (2720×1530).
- Sáu nơi: Phù Các, Trận Các, Thiên Bảo Các (đấu giá), Tán Tu Phường (chợ người chơi, đóng cửa tới khi có server), bia đá quảng trường (sau này là bảng xếp hạng), tửu lâu.
- Chợ người chơi, bảng xếp hạng và lưu tài khoản làm chung một đợt sau.

## Đại Hội Đấu Giá (chốt lại tối 01/01/2027, thay cho phiên NPC mỗi ngày)
- Chỉ người chơi tranh với nhau, không có NPC trả giá.
- Mỗi tuần một lần, 19:30 tối thứ Bảy. 19:15 báo trước, chỉ báo cho người đang mở game.
- 10 món: 9 món thường, món quý nhất bán cuối.
- Hàng do người chơi gửi, người gửi tự đặt giá khởi điểm trong khung game cho phép. Nhà đấu giá ngẫu nhiên đưa thêm vật quý.
- Gửi quá 10 món thì chọn món giá trị cao, phần còn lại dời sang tuần sau. Thiếu thì nhà đấu giá bù cho đủ.
- Bán được thì thu phí 20%. Không ai mua thì trả lại đồ, không thu phí.
- Người chơi tự nhập giá, thấp nhất là giá hiện tại cộng một bước. Nhập từ gấp 3 lần giá hiện tại trở lên thì hỏi lại.
- Đang dẫn giá thì giữ linh thạch, bị vượt thì trả ngay. Có người trả giá thì đếm lại từ đầu.
- Mua được tin tức về món sắp đấu giá ở tửu lâu, mỗi lần một món. Làm sau khi xong bản đồ.
- Phải có lưu tài khoản trên server trước, nếu không nạp lại bản lưu cũ là nhân đôi được đồ.
- Thứ tự: thành, Phù Các, Trận Các, người dân; rồi lưu tài khoản và Đại Hội. Trong lúc chờ, Thiên Bảo Các treo biển "sắp mở".

## Xong, không cần ảnh (v21.5)
- [x] Bản thử với sáu đối thủ NPC: `js/dau-gia.js`. Dùng lại cách định giá hàng và nhịp gõ búa, bỏ NPC khi làm Đại Hội
- [x] Màn hình đấu giá: `js/dau-gia-ui.js`, `css/dau-gia.css`
- [x] Hàng và giá của Phù Các, Trận Các: `js/cua-hang.js` (`phusu`, `transu`)
- [x] Lời chào, hỏi thăm, trò chuyện của bảy người, lời lính gác: `js/thanh-data.js`
- [x] Nút thử trong bảng Quản Trị

## Chờ ảnh (11 bảng)
- [x] 1. Bản đồ (v21.7): lưới đi lại, vật che, biển tên, qua cầu, bản đồ nhỏ và lớn, cảnh động. Mã ở `js/thanh.js`, dữ liệu ở `js/thanh-map-data.js`
- [x] 2. Nền trong Thiên Bảo Các: `assets/ui/dau-gia.webp`
- [x] 3 tới 6. Phù Sư, Trận Sư, Chưởng Quỹ, lính gác
- [x] 7 tới 9. Ba người dân đi dạo
- [x] 10, 11. Chân dung: `assets/ui/cd-*.webp` (bảng 11 chỉ còn ba người dân)

## Làm sau khi có bản đồ
- [x] Lính gác chặn người dưới Tầng 4 (lời đã có ở `THN_CHAN`, `THN_QUA`)
- [x] Đưa bảy người vào thiện cảm và bảng Nhân Mạch
- [x] Nhiệm vụ ngắn dẫn tới thành khi lên Tầng 4 (v22.0, cuối chương năm, `js/chuong-bon.js`)
- [x] Bản đồ nhỏ, bản đồ lớn, tên vùng

## Tài khoản (v22.1)
- [x] Đăng nhập Google, nhân vật lưu ở `luu/{uid}/{ô}`: `js/tai-khoan.js`, luật `tools/firebase-rules.json`
- [ ] Chủ game bật Google trong Firebase và dán luật mới
- [ ] Thử thật với hai máy

## Đại Hội Đấu Giá (v22.2)
- [x] Luật chơi, máy chủ: `js/dai-hoi.js`; màn hình: `js/dai-hoi-ui.js`, `css/dai-hoi.css`; luật: `tools/firebase-rules.json`. Bản NPC (`dau-gia.js`) đã bỏ
- [x] Gửi đồ, rút về, trả giá, giữ và trả linh thạch, phí 20%, báo trước 15 phút, tin tức ở Tuý Tiên Lâu, phiên thử trong Quản Trị
- [ ] Chủ game dán luật mới, thử thật với hai máy. Khai trương 19:30 thứ Bảy 09/01/2027
- Không gửi được: đan phương Nhị Phẩm, Tàng Bảo Đồ, món trị giá dưới 200. Nhân vật khôi phục từ mã không gửi đồ được
