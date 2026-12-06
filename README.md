# Ôn tập Kế toán tài chính

Ứng dụng Windows để ôn tập môn **Kế toán tài chính** (IFRS – giáo trình Kieso, chuẩn mực và chế độ kế toán Việt Nam). Nội dung chia theo chương; có trắc nghiệm chấm điểm ngay và bài tập theo đề dạng trắc nghiệm (có thể làm tự luận để AI chấm).

Thực hiện bởi **[@nhuyng2701](https://github.com/nhuyng2701)**.

## Tính năng

- **12 chuyên đề/chương**: Pháp lý KTTC Việt Nam, BCTC & chuẩn mực, khuôn mẫu lý thuyết, hệ thống thông tin kế toán, báo cáo thu nhập, BCTHTC & BCLCTT, giá trị thời gian của tiền, doanh thu, tiền & phải thu, hàng tồn kho (2 chương), công bố thông tin.
- Mỗi chương có 4 tab: **Lý thuyết** (tóm tắt), **Tài liệu gốc** (xem PDF), **Trắc nghiệm**, **Bài tập**.
- **217 câu trắc nghiệm**: chấm điểm thang 10 ngay khi nộp, hiện đáp án và giải thích.
- **57 bài tập theo đề** (236 câu trắc nghiệm dựa trên số liệu đề bài) kèm lời giải tham khảo; vẫn có thể làm tự luận để AI chấm.
- **AI chấm bài** bằng API key của **Claude (Anthropic)**, **Gemini (Google)**, **Groq** hoặc **Grok (xAI)**. Có tự thử lại khi máy chủ quá tải và tự chuyển mô hình khi hết hạn mức miễn phí.
- **Thi tổng hợp** nhiều chương, có đồng hồ đếm giờ; lưu **lịch sử điểm**; tìm kiếm không dấu.

## Dùng trên iPhone / iPad (bản web)

1. Mở **https://nhuyng2701.github.io/on-tap-ke-toan-tai-chinh/** bằng **Safari**.
2. Bấm nút **Chia sẻ** → **Thêm vào Màn hình chính** → **Thêm**.
3. Mở ứng dụng từ biểu tượng **Kế toán TC** trên màn hình chính. Sau lần mở đầu, lý thuyết và trắc nghiệm dùng được cả khi không có mạng; chấm bài bằng AI cần Internet.

Tài liệu PDF: slide, bài tập và văn bản pháp lý mở được ngay trong tab **Tài liệu gốc** (file đã mở được lưu lại để đọc khi không có mạng). Riêng giáo trình Kieso không đăng công khai: bấm **Chọn file** để nạp từ ứng dụng Tệp/iCloud Drive, file chỉ lưu trên thiết bị đó. Bản web cũng dùng được trên Android và máy tính bất kỳ (Chrome, Edge, Safari).

## Tải và cài đặt trên Windows

1. Vào mục **[Releases](../../releases)** và tải file `KeToanTaiChinh-Setup-vX.Y.Z.exe`.
2. Chạy file vừa tải. Nếu Windows SmartScreen cảnh báo, bấm **More info → Run anyway** (trình cài đặt chưa có chữ ký số).
3. Chọn thư mục cài đặt (mặc định `%LOCALAPPDATA%\Programs\KeToanTaiChinh`, không cần quyền quản trị), tick **Tạo shortcut trên Desktop** nếu muốn, rồi bấm **Cài đặt**.

Cập nhật bản mới: tải và chạy trình cài đặt mới, ứng dụng được cài đè vào thư mục cũ, điểm và bài làm được giữ nguyên. Gỡ cài đặt: **Settings → Apps → Kế toán tài chính**.

**Yêu cầu:** Windows 10/11 có Microsoft Edge (có sẵn) hoặc Google Chrome. Không cần cài thêm gì.

> **Tài liệu PDF:** repo kèm sẵn 21 file slide, bài tập và văn bản pháp lý trong `app/docs/`. **Giáo trình Kieso** (bản quyền nhà xuất bản Wiley) không được đăng: hãy chép các chương bạn có vào `app/docs/`, đúng tên như liệt kê trong `app/docs/README.txt`.

## Chấm bài bằng AI

Vào **Cài đặt AI** → chọn nhà cung cấp → dán API key → **Lưu** → **Kiểm tra kết nối**.

| Nhà cung cấp | Lấy key tại |
|---|---|
| Claude (Anthropic) | console.anthropic.com → API Keys |
| Gemini (Google) | aistudio.google.com/apikey |
| Grok (xAI) | console.x.ai |
| Groq | console.groq.com (có gói miễn phí) |

API key chỉ lưu trên máy của bạn (`%LOCALAPPDATA%\KeToanTaiChinhApp`) và chỉ gửi tới máy chủ của nhà cung cấp tương ứng. Chi phí gọi API tính vào tài khoản của bạn.

## Cấu trúc mã nguồn

```
app/
  index.html, styles.css, app.js   giao diện, điều hướng, trắc nghiệm, gọi AI
  data/ch00.js … ch11.js           nội dung từng chương (lý thuyết, trắc nghiệm, bài tập)
  data/exmcq.js                    câu trắc nghiệm soạn từ từng bài tập
  docs/                            nơi đặt PDF tài liệu gốc
src/
  Launcher.cs, build.bat           trình khởi chạy KeToanTaiChinh.exe (mở app trong cửa sổ Edge/Chrome)
  Setup.cs, build-setup.ps1        trình cài đặt KeToanTaiChinh-Setup-vX.Y.Z.exe (nhúng sẵn ứng dụng)
Chay ung dung.bat                  cách mở dự phòng nếu .exe bị chặn
Tao shortcut Desktop.bat           tạo biểu tượng trên Desktop
```

**Cập nhật bản web:** commit thay đổi lên `main`, tăng `VERSION` trong `app/sw.js`, rồi chạy `src\publish-web.bat`. Script này tách thư mục `app/` sang nhánh `gh-pages`, nơi GitHub Pages phục vụ trang web.

Ứng dụng là HTML/CSS/JavaScript thuần, không cần Node hay máy chủ. Muốn biên dịch lại `KeToanTaiChinh.exe` thì chạy `src\build.bat` (dùng `csc.exe` của .NET Framework có sẵn trên Windows).

**Thêm hoặc sửa nội dung:** mỗi chương là một lệnh `CHAPTERS.push({...})` trong `app/data/chXX.js`, gồm `theory` (các mục lý thuyết), `quiz` (`q`, `o`, `a` là chỉ số đáp án đúng, `e` là giải thích) và `exercises` (`q`, `sol`).

## Lưu ý

Phần lý thuyết là **bản tóm tắt** soạn theo giáo trình và chuẩn mực, nên đối chiếu với tài liệu gốc. Một số đề bài tự luận chỉ ghi số liệu tóm tắt; đề đầy đủ nằm trong file PDF bài tập.

## Giấy phép

Mã nguồn và nội dung tóm tắt phát hành theo giấy phép [MIT](LICENSE). Slide, bài tập và văn bản pháp lý PDF trong `app/docs/` được đăng với sự cho phép của chủ sở hữu và không thuộc giấy phép MIT. Giáo trình Kieso thuộc bản quyền nhà xuất bản Wiley và không nằm trong repo này.
