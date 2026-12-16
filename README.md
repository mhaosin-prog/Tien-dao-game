# Tu Tiên – Tiên Đạo Chi Lộ

Demo game tu tiên pixel art, nhìn từ trên xuống, chơi ngang màn hình trên điện thoại hoặc máy tính. Không cần cài đặt hay build, chỉ cần HTML, CSS và JavaScript thuần.

## Cách chơi

| Hành động | Điện thoại | Bàn phím |
|---|---|---|
| Di chuyển | Cần điều khiển bên trái | W A S D / phím mũi tên |
| Đánh | Nút **Đánh** | J / Space |
| Ngự Kiếm Quyết | Nút **Ngự kiếm** | L / U |
| Chạy | Nút **Chạy** (bật/tắt) | Giữ Shift |
| Phóng | Nút **Phóng** | K / Q |
| Tu luyện | Nút **Tu luyện** | E |
| Thu phóng | Chụm hai ngón | Con lăn chuột |

**Ngự Kiếm Quyết** tự ghim con quái gần nhất trong tầm. Trong lúc vận công (khoảng 0,8 giây), kéo cần hoặc bấm phím hướng để tự chỉnh hướng bắn. Chiêu tốn 30 thể lực và hồi trong 2,5 giây.

## Chạy thử trên máy

Mở trực tiếp file `index.html` bằng trình duyệt là chơi được.

Nếu muốn chạy giống khi đăng lên mạng, mở một máy chủ tĩnh trong thư mục này:

```bash
python3 -m http.server 8000
# rồi mở http://localhost:8000
```

## Đăng lên GitHub Pages

1. Tạo repository mới trên GitHub, rồi tải toàn bộ nội dung thư mục này lên. `index.html` phải nằm ở gốc repository.
2. Vào **Settings → Pages**.
3. Ở mục **Source**, chọn **Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, rồi bấm **Save**.
4. Đợi một lát, game sẽ có địa chỉ dạng `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

GitHub phân biệt chữ hoa và chữ thường trong tên file. Nếu đổi tên ảnh, hãy sửa đúng đường dẫn tương ứng trong `js/assets.js`. Nếu thiếu ảnh, game sẽ báo tên file không tải được.

## Cấu trúc thư mục

```
index.html              khung trang, nạp CSS và các file JS
css/style.css           giao diện: nút, cần điều khiển, menu
js/
  manifest.js           mã băm từng ảnh (tự sinh bởi tools/manifest.py)
  assets.js             nạp và giải nén sẵn ảnh, kích thước khung sprite
  core.js               canvas, camera, trạng thái nhân vật
  map-home.js           bản đồ Gia Viên, va chạm, camera
  map-wild.js           bản đồ Hoang Dã dựng từ tileset
  scene.js              chuyển cảnh, tên vùng
  player.js             hành động và vẽ nhân vật
  boar.js               AI và vẽ heo rừng
  skill.js              kỹ năng Ngự Kiếm Quyết
  input.js              bàn phím, cần ảo, nút bấm
  ui.js                 toàn màn hình, thông báo, menu đặt tên
  main.js               vòng lặp game
  (fx, sfx, root, stats, charpanel, version: hiệu ứng, âm thanh, linh căn, chỉ số, bảng nhân vật, báo phiên bản mới)
assets/
  sprites/              sprite nhân vật, WebP không mất dữ liệu (mỗi sheet 3 hàng: xuống, lên, ngang × 4 khung)
  enemies/boar.webp     sprite heo rừng (khung 210×168)
  elements/, items/     tám thuộc tính linh căn, biểu tượng vật phẩm
  maps/                 ảnh bản đồ Gia Viên và tileset Hoang Dã
```

Các file JS dùng chung biến toàn cục nên **thứ tự nạp trong `index.html` phải giữ nguyên**. Muốn thêm file mới thì đặt thẻ `<script>` sau những file mà nó cần dùng.

## Thêm hoặc sửa ảnh

Sau khi thêm, sửa hay xoá bất kỳ file nào trong `assets/`, chạy `python3 tools/manifest.py`. Lệnh này ghi lại mã băm của từng ảnh vào `js/manifest.js`, để trình duyệt chỉ tải lại ảnh nào thật sự đổi.

## Thêm sprite mới

Mỗi sprite sheet gồm 3 hàng: hướng xuống, hướng lên, hướng ngang (hướng sang phải, khi đi sang trái game tự lật ảnh). Mỗi hàng có 4 khung, và mỗi khung cao 280 px. Độ rộng khung khai báo trong `js/assets.js` (ví dụ `SCW=292` cho kỹ năng).
