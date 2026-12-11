# Quán Hủ Tiếu LUCKY

Trang web giới thiệu **Quán Hủ Tiếu LUCKY**, được thiết kế tối ưu cho khả năng tiếp cận (Accessibility) — thân thiện với người cao tuổi, người khiếm thị, khiếm thính và người hạn chế vận động.

## Thông tin quán

- **Tên quán:** Quán Hủ Tiếu LUCKY
- **Địa chỉ:** 126B Nguyễn Trung Trực, Phường Long An, Tỉnh Tây Ninh
- **Giờ mở cửa:** Từ 06:00 sáng đến khi hết (thường khoảng 07:00 sáng)
- **Thực đơn:**
  - Hủ tiếu Sườn: 45.000đ
  - Hủ tiếu Hải sản: 40.000đ
  - Hủ tiếu Thập cẩm: 40.000đ
  - Hủ tiếu Giò heo: 45.000đ
  - Hủ tiếu Lòng heo: 45.000đ

## Tính năng thân thiện với người khiếm khuyết

- **Điều chỉnh cỡ chữ:** Chuẩn / Lớn (`A+`) / Rất lớn (`A++`), tự động lưu cài đặt.
- **Chế độ tương phản cao:** Nền đen chữ trắng/vàng chuẩn WCAG AAA.
- **Giãn chữ dễ đọc & Giảm chuyển động:** Hỗ trợ người khó đọc hoặc nhạy cảm với chuyển động.
- **Đọc to nội dung (Text-to-Speech):** Đọc giới thiệu quán và từng món ăn bằng giọng tiếng Việt.
- **Soạn đơn nhanh không cần nói:** Hữu ích cho người khiếm thính hoặc khó nói — chọn món, sao chép nội dung hoặc đưa màn hình tại quầy.
- **Điều hướng hoàn toàn bằng bàn phím:** Phím `Tab`, `Shift + Tab`, `Enter`, khung focus đậm rõ và hỗ trợ trình đọc màn hình (`aria-live`, landmarks).

## Hướng dẫn đưa lên GitHub và triển khai lên Vercel

### Bước 1: Tạo repository trên GitHub
1. Đăng nhập [GitHub](https://github.com) và bấm **New repository**.
2. Đặt tên repository (ví dụ: `hu-tieu-lucky`), chọn **Public** hoặc **Private**, **không** tích chọn thêm README/gitignore (vì dự án đã có sẵn).
3. Bấm **Create repository** và sao chép URL dạng `https://github.com/<ten-tai-khoan>/hu-tieu-lucky.git`.

### Bước 2: Push code từ ổ `E:\hu-tieu-lucky` lên GitHub
Mở PowerShell hoặc Git Bash tại `E:\hu-tieu-lucky` và chạy:

```powershell
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/hu-tieu-lucky.git
git push -u origin main
```

### Bước 3: Deploy lên Vercel
1. Truy cập [Vercel](https://vercel.com) và đăng nhập bằng tài khoản **GitHub** của bạn.
2. Bấm **Add New...** -> **Project**.
3. Chọn repository `hu-tieu-lucky` vừa push rồi bấm **Import**.
4. Giữ nguyên cấu hình mặc định (Framework Preset: **Other**, Root Directory: `./`), bấm **Deploy**.
5. Sau vài giây, Vercel sẽ cấp cho bạn đường dẫn web trực tuyến (dạng `https://hu-tieu-lucky.vercel.app`) và tự động cập nhật mỗi khi bạn `git push` thay đổi mới lên GitHub!
