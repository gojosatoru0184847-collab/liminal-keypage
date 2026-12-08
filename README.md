# LIMINAL · Trang lấy key

Trang tĩnh hiển thị key nhận từ URL dạng `?key=...`, dùng để gửi key cho người dùng sau khi họ vượt link/kiểm tra.

## Cách dùng

Gửi link:

```
https://ten-mien-cua-ban.com/?key=KEY_CAN_GUI
```

- Trang tự điền key vào ô và bật nút **COPY**.
- Key có ký tự đặc biệt (`+`, `&`, khoảng trắng...) thì phải URL-encode, ví dụ `LIMINAL+KEY` → `LIMINAL%2BKEY`.
- Không có `?key=` thì trang hiện "Chưa nhận được key" và nút COPY bị khóa.

## Cấu trúc

| File | Mô tả |
|---|---|
| `index.html` | Trang lấy key (HTML + CSS + JS nằm chung) |
| `avatar.jpg` | Ảnh đại diện LIMINAL |
| `vietnam.gif` | Cờ Việt Nam |
| `nhac.mp3` | Nhạc nền |
| `css/khung/khung-doki.png` | Khung avatar |
| `tienich/GetCookie.zip` | Tiện ích Chrome Get Cookie |
| `tienich/index.html` | Trang hướng dẫn cài tiện ích |
| `docs/index.html` | Chuyển hướng về trang chính |
| `docs/api/` | Tài liệu API demo cũ, không dùng cho trang key |

## Chạy thử trên máy

```bash
cd codelaykey
python3 -m http.server 8080
# mở http://127.0.0.1:8080/?key=TEST-123
```

## Deploy

Upload **toàn bộ thư mục** lên hosting tĩnh (Cloudflare Pages, Netlify, Vercel, hosting cPanel...), giữ nguyên cấu trúc thư mục. Không cần backend/PHP cho trang key.

## Đổi thông tin

Sửa trực tiếp trong `index.html`:

- **Zalo**: tìm `https://zalo.me/84363194767`
- **Nhóm Zalo**: tìm `https://zalo.me/g/0cxqzl9v5cgaskppyfqh`
- **Tên/thương hiệu**: các chỗ `LIMINAL`, `Hoàng Lâm`
- **Nhạc nền**: thay file `nhac.mp3`

## Ghi chú

- Trang chỉ hiển thị key, không tự kiểm tra key đúng/sai. Việc tạo key và giới hạn lượt dùng nằm ở server/key system bạn dùng.
- Nếu hosting chặn file `.mp3` hoặc `.zip`, kiểm tra lại cấu hình MIME.
- `docs/api/` là tài liệu mẫu "Product Manager API" còn sót lại từ source cũ, có thể xóa nếu không dùng.
