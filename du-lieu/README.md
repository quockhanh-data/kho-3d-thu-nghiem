# Dữ liệu theo kệ

Mỗi file `ke-*.json` là danh sách vật tư của một kệ. Thêm kệ mới bằng cách tạo file cùng cấu trúc và thêm tên file vào `danh-sach.json`. Mã vật tư phải duy nhất trên toàn bộ các file. Các trường `rack`, `level`, `bin`, `binRow` xác định vị trí; giữ nguyên định dạng và vị trí khi cập nhật.

`vat-tu.json` ở thư mục gốc là bản lưu tương thích cũ, không phải nguồn dữ liệu đang dùng. Các thay đổi lưu qua giao diện nằm trên từng trình duyệt, có thể ghi đè thông tin cùng mã từ dữ liệu chung.

## V4 — nửa kệ đầu, ảnh 10–23

Các mũi tên chỉ hai ngăn liền kề theo chiều từ trái sang phải khi nhìn vào kệ. Cần một mốc số cột hoặc ảnh nối tới ngăn đã định vị để nhập `bin` và `binRow`.

- Ảnh 18, 20, 22: `09P119` (75×100×12) → `09P120` (80×100×12) → `09P135` (130×170×15).
- Ảnh đối chiếu mới xác nhận hàng dưới cột 9 là `09P158`, ngay bên trái `09P157` ở cột 10. Hàng dưới cột 1–12 đã được xác nhận theo thứ tự: 09P169, 09P168, 09P164, 09P163, 09P162, 09P161, 09P160, 09P159, 09P158, 09P157, 09P120.1, 09P121.
- Ảnh 19, 21, 23: `09P157` (50×60×7) → `09P120.1` (chịu nhiệt 80×100×10) → `09P121` (chịu nhiệt 85×100×9).
- Ảnh 11: ngăn có nhãn 120×140×12 ở bên trái `09P161` (100×120×12). Danh mục khớp với `09P162` nếu đó là phốt ben, nhưng mã bị cắt khỏi ảnh.
- Ảnh 12, 13, 15, 16, 17: lần lượt đọc được `09P116.2` (70×100×10), `09P160` (80×100×10), `09P159` (67×83×12), `09P118` (75×95×12), `09P158` (50×59×12).
- Ảnh 14: nhãn nhòe, có vẻ là `09P117` (72×95×10), khớp danh mục.
- Ảnh 10: ô nhãn chính để trống. Ảnh này không xác nhận mã `09P164`.

## V4 — nửa kệ còn lại, 20 ảnh

- Đã nhập 09P125–09P131 và 09P134. Các ảnh chụp chồng nhau cho thấy 09P126 → 09P127 → 09P128 → 09P129 → 09P130 → 09P131 theo chiều từ trái sang phải.
- Đoạn từ 09P131 đến 09P134 cần ảnh nối. Mép phải ảnh 15 có nhãn bị cắt. Danh mục có 09P132 và 09P133, nhưng loạt ảnh chưa xác nhận mã trên hộp đó hay số hộp thiếu.
- Ảnh 17 và 18 chụp cùng một hộp. Ảnh 2, 3, 5, 7, 9, 11, 16–20 có ô nhãn chính để trắng. Ảnh 13 có chữ viết tay. Theo xác nhận, hộp này để trống mã và không gắn nhãn.

Các vị trí V4 đã được gắn tạm theo thứ tự ảnh và các nhãn liền kề. Số cột tuyệt đối và các hộp không nhãn cần đối chiếu với kệ thật.
