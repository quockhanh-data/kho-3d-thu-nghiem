# Dữ liệu theo kệ

Mỗi file `ke-*.json` là danh sách vật tư của một kệ. Thêm kệ mới bằng cách tạo file cùng cấu trúc và thêm tên file vào `danh-sach.json`. Mã vật tư phải duy nhất trên toàn bộ các file. Các trường `rack`, `level`, `bin`, `binRow` xác định vị trí; giữ nguyên định dạng và vị trí khi cập nhật.

`vat-tu.json` ở thư mục gốc là bản lưu tương thích cũ, không phải nguồn dữ liệu đang dùng. Các thay đổi lưu qua giao diện nằm trên từng trình duyệt, có thể ghi đè thông tin cùng mã từ dữ liệu chung.
