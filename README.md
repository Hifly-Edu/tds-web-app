# TDS · Trợ lý tuyển sinh The Dewey Schools

Web app cho đội tư vấn tuyển sinh: hồ sơ phụ huynh, 20 công cụ có bài viết sẵn, luyện vai với phụ huynh ảo, xuất Word/PDF/PowerPoint 15 trang, thư viện và trang Q&A.

## Đưa lên GitHub và Vercel

1. **GitHub:** tạo repo mới, chọn **Private**. Giải nén file zip, chọn **tất cả các file** rồi kéo vào trang *uploading an existing file*, rồi bấm **Commit changes**. Bản này không có thư mục con, mọi file nằm ngay ở trang đầu của repo.
2. **Vercel:** chọn *Add New > Project*, **Import** repo vừa tạo. Giữ nguyên các thiết lập mặc định (Framework Preset: *Other*).
3. Trước khi bấm Deploy, mở **Environment Variables** và thêm:

   | Tên | Giá trị | Bắt buộc |
   |---|---|---|
   | `APP_PASSWORD` | Mật khẩu vào app. Nên dài từ 16 ký tự, khó đoán | Có. Thiếu thì không ai đăng nhập được |

4. Bấm **Deploy**. Mở link, đăng nhập và thử: Luyện vai, Tải bài Trình bày (PPTX), và lướt qua vài công cụ.

Thêm hoặc đổi biến môi trường sau khi đã deploy thì phải vào *Deployments > Redeploy* mới có hiệu lực. Từ đó, mỗi lần sửa file trên GitHub, Vercel tự cập nhật app.

**Không ghi mật khẩu vào bất kỳ file nào trong repo.**

## Dùng miễn phí, không cần khoá API

- **Luyện vai** chạy ngay trong trình duyệt bằng bộ quy tắc trong `luyen-vai.js`: ba mẹ ảo trả lời, gợi ý và chấm điểm mà không gọi dịch vụ nào. Nội dung luyện không rời khỏi máy của tư vấn viên.
- **20 công cụ** dùng bài viết sẵn trong `mau.js`, tự điền theo Hồ sơ phụ huynh.
- **Tải bài Trình bày (PPTX)**, Word, PDF đều chạy, có lời nói mẫu ở phần Notes.

## Cách bảo vệ

- `middleware.js` chặn mọi trang và mọi file khi chưa đăng nhập. Chỉ trang đăng nhập và logo là xem được.
- Phiên đăng nhập kéo dài 7 ngày. Đổi `APP_PASSWORD` rồi Redeploy là mọi người phải đăng nhập lại.
- Mọi người dùng chung một mật khẩu. Khi có người nghỉ việc, hãy đổi mật khẩu.
- Hồ sơ phụ huynh lưu trên trình duyệt của từng người, không có trên máy chủ. Không nhập số điện thoại hay họ tên đầy đủ.

## Sửa nội dung

| Muốn sửa | Ở đâu |
|---|---|
| Số liệu trang chủ, học phí, chương trình, câu hỏi Thư viện, Q&A, danh sách công cụ | `app.js` (các khối `STATS`, `FEES`, `PROG`, `POD`, `QA`, `TOOLS` ở dạng danh sách) |
| Câu nói, phản ứng của ba mẹ ảo và gợi ý | `luyen-vai.js`, khối `TOPIC` (`q` câu hỏi, `more` hỏi thêm, `ok` khi yên tâm, `hint` gợi ý) |
| Câu chữ của 20 công cụ, câu trả lời cho từng nỗi lo | `mau.js` (`MONG`, `LO`, và từng mẫu trong `T`) |
| Màu sắc, bố cục, chữ trên trang | `index.html` |
| Ảnh | Thay file cùng tên |
| Thiết kế PowerPoint | `mau-trinh-bay-dewey.pptx`. Sửa bằng PowerPoint, giữ nguyên các mã như `{{T2}}`, `{{B2_1}}`, và giữ nguyên tên file |

Số liệu, học phí lấy từ website The Dewey Schools tháng 12/2026. Bảng học phí cần cập nhật khi trường đổi biểu phí. Số liệu trên trang 5 và bảng trang 8, 10 của file PowerPoint nằm ngay trong file mẫu, nên sửa ở đó.

## Cấu trúc

- `index.html`, `app.js`, `mau.js`, `luyen-vai.js`, `login.html` giao diện
- `middleware.js` đăng nhập và chặn khi chưa đăng nhập, chạy độc lập một file
- Bản này không kèm cổng gọi Claude, nên không cần khoá API
