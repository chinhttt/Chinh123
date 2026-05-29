# 🐾 Stitch Care - Cẩm Nang Chăm Sóc Thú Cưng

**Stitch Care** là một ứng dụng web đơn trang (Single Page Application - SPA) được thiết kế hiện đại, tinh tế và tối ưu trải nghiệm người dùng, dành riêng cho cộng đồng yêu thích và chăm sóc thú cưng. Dự án tuân thủ nghiêm ngặt hệ thống thiết kế **Warm Paws Narrative** nhằm đem lại cảm giác ấm áp, an tâm và chuyên nghiệp.

---

## ✨ Các Tính Năng Nổi Bật

1. 🚀 **Kiến trúc SPA Mượt Mà:** Sử dụng cơ chế định tuyến Hash-based Routing (`#home`, `#article/{id}`, `#bookmarks`) giúp di chuyển giữa các màn hình tức thì không cần tải lại trang.
2. 🔍 **Bộ Tìm Kiếm Blur & Tìm Kiếm Tức Thì:** Hộp thoại tìm kiếm phủ mờ sang trọng, tự động tìm kiếm theo tiêu đề, danh mục, nội dung bài viết và **tự động đánh dấu (highlight)** cụm từ khớp.
3. 💬 **Hệ Thống Bình Luận Chuyên Sâu (Lưu Local):** 
   - Hỗ trợ phản hồi lồng nhau (Nested Replies).
   - Nút thích bình luận hữu ích ("Hữu ích") kèm cơ chế chống spam thích.
   - Tự động tạo Avatar màu sắc đại diện theo chữ cái đầu của tên.
   - Toàn bộ dữ liệu được lưu trữ tự động trong `localStorage`.
4. 📌 **Trang Bài Viết Đã Lưu (Bookmarks):** Cho phép người dùng đánh dấu lưu lại các cẩm nang hay để đọc lại bất kỳ lúc nào, hiển thị danh mục đã lưu trực quan.
5. 💌 **Đăng Ký Bản Tin & Pháo Hoa Confetti:** Biểu mẫu đăng ký nhận tài liệu PDF chăm sóc pet miễn phí, đi kèm hiệu ứng pháo hoa chúc mừng tuyệt đẹp vẽ trực tiếp trên HTML5 Canvas.
6. 🌙 **Giao Diện Tối (Dark Mode) Cao Cấp:** Hỗ trợ chuyển đổi nhanh giao diện tối/sáng chỉ với 1 click chuột và ghi nhớ trạng thái lựa chọn của người dùng cho các lần truy cập sau.
7. 📱 **Tương Thích Thiết Bị Di Động:** Thiết kế Grid linh hoạt cùng Menu Slide-out (Drawer) điều hướng mượt mà trên điện thoại và máy tính bảng.

---

## 📂 Cấu Trúc Thư Mục Dự Án

Dự án được cấu trúc chuẩn hóa, chia tách mã nguồn rõ ràng để bạn có thể import và quản lý dễ dàng trên GitHub:

```text
stitch_c_m_nang_ch_m_s_c_th/
├── assets/
│   ├── css/
│   │   └── styles.css      # Toàn bộ mã CSS tùy chỉnh, hiệu ứng & keyframe animations
│   └── js/
│       └── app.js          # Cơ sở dữ liệu bài viết và logic xử lý SPA (Router, Comments, Search, Bookmarks)
├── index.html              # Tệp cấu trúc giao diện chính (Điểm khởi đầu của trang web)
├── DESIGN.md               # Đặc tả chi tiết về hệ màu sắc & Typography của dự án
├── .gitignore              # Tệp cấu hình bỏ qua các tệp rác hệ thống khi đẩy lên Git
├── LICENSE                 # Giấy phép mã nguồn mở MIT
└── README.md               # Hướng dẫn chi tiết dự án (Tệp này)
```

---

## 🛠️ Hướng Dẫn Chạy Dự Án Dưới Local

Vì trang web được xây dựng thuần bằng HTML, CSS và JavaScript, bạn có hai cách cực kỳ đơn giản để chạy dự án:

### Cách 1: Mở trực tiếp (Mức độ đơn giản)
1. Truy cập thư mục dự án trên máy của bạn.
2. Nhấp đúp chuột vào tệp `index.html` để mở trực tiếp trên trình duyệt Web (Chrome, Safari, Edge, Firefox).

### Cách 2: Khởi chạy Máy chủ cục bộ (Khuyên dùng để tối ưu hiệu năng)
Mở cửa sổ Terminal tại thư mục dự án và chạy lệnh sau để chạy máy chủ Python:
```bash
python3 -m http.server 8000
```
Sau đó truy cập đường dẫn sau trên trình duyệt:
👉 **[http://localhost:8000](http://localhost:8000)**

---

## 🚀 Hướng Dẫn Đẩy Lên GitHub & Deploy GitHub Pages (Miễn Phí)

Trang web đã được tối ưu hóa hoàn toàn để hiển thị trực tuyến miễn phí thông qua dịch vụ **GitHub Pages** chỉ trong vài bước:

### Bước 1: Tạo Git Repository & Đẩy mã nguồn lên GitHub
1. Truy cập [github.com](https://github.com) và tạo một Repository mới (ví dụ tên: `stitch-care-handbook`).
2. Mở Terminal tại thư mục dự án trên máy tính của bạn và thực hiện các lệnh sau:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Stitch Care SPA completed"
   git branch -M main
   git remote add origin https://github.com/TÊN_TÀI_KHOẢN_CỦA_BẠN/stitch-care-handbook.git
   git push -u origin main
   ```

### Bước 2: Kích hoạt GitHub Pages để xuất bản trang web trực tuyến
1. Trên trang kho chứa (Repository) của bạn trên GitHub, nhấn vào mục ⚙️ **Settings** (Cài đặt).
2. Cuộn menu bên trái xuống và chọn mục **Pages**.
3. Tại phần **Build and deployment** -> **Branch**:
   - Chọn nhánh **`main`**.
   - Chọn thư mục là **`/ (root)`**.
4. Nhấn nút **Save** (Lưu).
5. Đợi khoảng 1-2 phút, GitHub sẽ cung cấp cho bạn một đường dẫn trang web trực tuyến công khai có định dạng:
   👉 **`https://TÊN_TÀI_KHOẢN_CỦA_BẠN.github.io/stitch-care-handbook/`**

*Bất kỳ ai trên thế giới giờ đây cũng có thể truy cập cẩm nang chăm sóc thú cưng Stitch Care của bạn!*

---

## 📝 Giấy Phép
Dự án được phân phối dưới giấy phép mã nguồn mở **MIT License**. Bạn hoàn toàn có thể tự do phát triển thêm hoặc chia sẻ.
