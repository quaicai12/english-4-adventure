# English 4 Adventure

Ứng dụng ôn Tiếng Anh lớp 4 từ hai chương trình English Island 4 và Word Quest của thầy Phong. Phiên bản này dành cho trình duyệt PC, Android và iPhone.

## Đưa lên GitHub Pages
1. Tạo repository công khai mới (ví dụ `english-4-adventure`).
2. Giải nén toàn bộ file ZIP. Tải **nội dung bên trong** vào thư mục gốc của nhánh `main` (có `index.html`, `.nojekyll`, thư mục `assets`, `audio`).
3. Trên GitHub, mở **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root)**, rồi Save.
4. Khi GitHub Pages hoàn tất, mở URL HTTPS được GitHub hiển thị. Có thể gửi URL đó cho học sinh.

Không cần backend, npm hay API key. Các file sử dụng đường dẫn tương đối, thích hợp với project Pages có tên repo trong URL.

## Sử dụng trên điện thoại
- Trên iPhone mở URL HTTPS bằng Safari, không mở trực tiếp HTML bằng ứng dụng Files.
- Chạm nút nghe để cho phép phát âm thanh. Có thể thêm trang vào Màn hình chính qua menu Chia sẻ của Safari.
- Trên Android dùng Chrome.
- Voice MP3 của English Island được tải theo gói nhỏ khi cần, và phát âm bằng giọng hệ thống dự phòng nếu trình duyệt hoặc mạng gặp lỗi.
- Service worker lưu phần cốt lõi và những gói âm thanh đã tải. Lần đầu vẫn cần mạng.
- Điểm và tiến độ lưu trên từng trình duyệt; không tự đồng bộ qua thiết bị hay chuyển từ bản HTML cũ.
- Word Quest trên điện thoại mặc định không bật nhạc nền và đồng hồ câu hỏi. Các tính năng dựa trên nhận diện giọng nói trong môi trường cũ được chuyển sang câu nghe/từ vựng tương đương nếu không có dịch vụ tương thích.
- Đã thử luồng học từ, luyện tập ngẫu nhiên, tạo bản đồ và chiến đấu trên Chromium. Cần xác nhận thêm bằng iPhone và Android thật.

Nguồn: nội dung giảng dạy của thầy Phong, Tiếng Anh 4 – Global Success. 

## Word Quest – nâng cấp đồ họa
- 4 bối cảnh, 36 hình nhân vật/quái/vật phẩm và 16 biểu tượng kỹ năng pixel-art gốc mới, tối ưu PNG/JPEG.
- Giao diện màn hình chính, chọn nhân vật, bản đồ, chiến đấu và câu hỏi được làm mới. Giữ nguyên cơ chế chơi, dữ liệu câu hỏi và khóa lưu tiến độ; trang phục dùng bộ lọc màu trên hình mới.


## Word Quest v8 · 27/12/2026
- 46 thẻ (giữ 32 thẻ cũ, thêm 14); bộ bài khởi đầu đa dạng hơn.
- 11 lựa chọn câu hỏi chuyên biệt: nhìn hình, đếm hình, số, thứ tự A–Z, ngữ âm, số nhiều, đọc hiểu, điền chữ, nghe nghĩa, nghe hình, điền từ.
- Tái sử dụng bản ghi âm lớp 4 nếu có; giọng trình duyệt dự phòng. Không hiện chữ đáp án khi nghe chọn hình.
- Giữ tiến trình đã lưu và các nội dung gốc. Khi dạng bài không có trong Unit đã chọn, trò chơi báo đổi dạng câu hỏi.
- Kiểm thử: `node tests/wordquest-visual.test.cjs` và `node tests/wordquest-variety.test.cjs`.
