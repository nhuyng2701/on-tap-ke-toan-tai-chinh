/* Câu hỏi trắc nghiệm soạn từ đề và lời giải của từng bài tự luận.
   Mỗi bài: mảng [câu hỏi, [phương án], chỉ số đáp án đúng, giải thích].
   Câu hỏi dựa vào dữ liệu của đề bài hiển thị ngay phía trên. */
const EXMCQ = {
  c0e1: [
    ['Văn bản nào ở cấp cao nhất trong khung pháp lý kế toán Việt Nam?', ['Thông tư 200/2014/TT-BTC', 'Luật Kế toán 88/2015/QH13', 'Nghị định 174/2016/NĐ-CP', 'Chuẩn mực kế toán VAS 01'], 1, 'Cấp 1 là Luật Kế toán do Quốc hội ban hành; các văn bản cấp dưới phải phù hợp với Luật.'],
    ['Nghị định 174/2016/NĐ-CP thuộc cấp nào?', ['Cấp 1 – Luật', 'Cấp 3 – Chuẩn mực kế toán', 'Cấp 2 – Nghị định hướng dẫn của Chính phủ', 'Cấp 4 – Chế độ kế toán'], 2, 'Nghị định do Chính phủ ban hành, hướng dẫn Luật Kế toán (cấp 2).'],
    ['Việt Nam có bao nhiêu chuẩn mực kế toán (VAS) được ban hành giai đoạn 2001–2005?', ['16', '26', '41', '38'], 1, 'Bộ Tài chính ban hành 26 chuẩn mực kế toán Việt Nam trong 5 đợt (2001–2005).'],
    ['Quan hệ giữa chuẩn mực kế toán và chế độ kế toán là:', ['Chế độ kế toán quy định nguyên tắc; chuẩn mực cụ thể hóa thành tài khoản, sổ sách', 'Hai loại văn bản độc lập, không liên quan', 'Chuẩn mực quy định nguyên tắc ghi nhận, đo lường, trình bày; chế độ kế toán cụ thể hóa thành tài khoản, chứng từ, sổ, mẫu BCTC', 'Chế độ kế toán có hiệu lực cao hơn chuẩn mực'], 2, 'Chuẩn mực đặt nguyên tắc; chế độ kế toán (TT 200, TT 133, TT 99…) cụ thể hóa để áp dụng.'],
    ['Văn bản nào là chế độ kế toán dành cho doanh nghiệp nhỏ và vừa?', ['Thông tư 133/2016/TT-BTC', 'Thông tư 200/2014/TT-BTC', 'Nghị định 41/2018/NĐ-CP', 'Luật Kế toán 2015'], 0, 'TT 133/2016 áp dụng cho DNNVV; TT 200/2014 (nay TT 99/2025) áp dụng cho DN nói chung.']
  ],
  c0e2: [
    ['Theo VAS 01, tài sản là:', ['Mọi nguồn lực DN đang sử dụng, kể cả đi thuê ngắn hạn', 'Nguồn lực DN kiểm soát và có thể thu được lợi ích kinh tế trong tương lai', 'Nguồn lực DN sở hữu hợp pháp', 'Khoản tiền DN đã chi ra'], 1, 'Yếu tố then chốt là quyền kiểm soát và lợi ích kinh tế tương lai, không nhất thiết phải sở hữu.'],
    ['Điều kiện ghi nhận nợ phải trả là:', ['Có hóa đơn của người bán', 'Đã đến hạn thanh toán', 'Chắc chắn DN phải dùng nguồn lực để thanh toán nghĩa vụ hiện tại và khoản nợ xác định được đáng tin cậy', 'Có quyết định của giám đốc'], 2, 'Nợ phải trả được ghi nhận khi chắc chắn phải dùng nguồn lực để thanh toán và giá trị xác định đáng tin cậy.'],
    ['Vì sao tiền góp vốn của cổ đông không được ghi nhận là doanh thu?', ['Vì số tiền chưa được kiểm toán', 'Vì định nghĩa doanh thu loại trừ phần góp vốn của chủ sở hữu – đây là giao dịch với chủ sở hữu', 'Vì góp vốn không làm tăng vốn chủ sở hữu', 'Vì góp vốn là nợ phải trả'], 1, 'Góp vốn làm tăng VCSH nhưng là giao dịch với chủ sở hữu, không phải kết quả hoạt động kinh doanh.']
  ],
  c0e3: [
    ['Lô hàng mua 500 triệu, cuối năm giá thị trường 560 triệu. Hàng tồn kho trình bày cuối năm là:', ['560 triệu', '530 triệu', '500 triệu', '60 triệu'], 2, 'HTK ghi theo giá gốc (VAS 01, VAS 02); không ghi tăng theo giá thị trường.'],
    ['Việc ghi tăng HTK 60 triệu và ghi nhận thu nhập vi phạm nguyên tắc nào?', ['Hoạt động liên tục và nhất quán', 'Giá gốc và thận trọng', 'Trọng yếu và công khai', 'Phù hợp và kỳ kế toán'], 1, 'Không được ghi nhận thu nhập chưa chắc chắn; tài sản phải ghi theo giá gốc.'],
    ['Tiền điện tháng 12 (15 triệu) chưa trả. Bút toán đúng trong năm là:', ['Chưa ghi gì, đợi khi trả tiền', 'Nợ Chi phí 15 / Có Tiền 15', 'Nợ Chi phí 15 / Có Phải trả người bán 15', 'Nợ Chi phí trả trước 15 / Có Phải trả 15'], 2, 'Theo cơ sở dồn tích và nguyên tắc phù hợp, chi phí đã phát sinh phải ghi nhận dù chưa trả tiền.']
  ],
  c1e1: [
    ['Điểm khác biệt chính giữa kế toán tài chính và kế toán quản trị là:', ['Kế toán quản trị phải tuân thủ IFRS/VAS', 'Kế toán tài chính lập BCTC cho người dùng bên trong và bên ngoài, tuân thủ chuẩn mực; kế toán quản trị phục vụ nhà quản lý, linh hoạt, không bắt buộc theo chuẩn mực', 'Kế toán tài chính chỉ phục vụ nhà quản lý', 'Hai loại hoàn toàn giống nhau'], 1, 'KTTC hướng ra bên ngoài và theo chuẩn mực; KTQT phục vụ nội bộ, linh hoạt theo nhu cầu.'],
    ['Báo cáo nào KHÔNG thuộc bộ BCTC thông thường?', ['Báo cáo lưu chuyển tiền tệ', 'Báo cáo thay đổi vốn chủ sở hữu', 'Bản cáo bạch phát hành cổ phiếu', 'Thuyết minh BCTC'], 2, 'Bộ BCTC gồm BC tình hình tài chính, BC thu nhập, BC LCTT, BC thay đổi VCSH và thuyết minh. Bản cáo bạch thuộc công bố tài chính (financial reporting).'],
    ['So với Báo cáo tài chính, Công bố tài chính (Financial Reporting):', ['Hẹp hơn, chỉ gồm bảng cân đối kế toán', 'Rộng hơn: gồm BCTC và thông tin khác như báo cáo thường niên, bản cáo bạch, dự báo của ban quản lý, báo cáo môi trường', 'Là tên gọi khác của BCTC', 'Chỉ dành cho cơ quan thuế'], 1, 'BCTC là phương tiện chủ yếu; financial reporting bao trùm thêm nhiều hình thức thông tin khác.']
  ],
  c1e2: [
    ['Can thiệp chính trị vào chuẩn mực kế toán (như vụ việc ở Pháp) ảnh hưởng tới thị trường vốn chủ yếu vì:', ['Làm BCTC dễ đọc hơn', 'Làm thông tin mất tính trung lập, có thể che giấu tổn thất → nhà đầu tư mất niềm tin, chi phí vốn tăng', 'Làm giảm chi phí kiểm toán', 'Không ảnh hưởng gì'], 1, 'Chuẩn mực cần trung lập; thông tin thiên lệch làm tăng rủi ro cảm nhận và phân bổ vốn kém hiệu quả.'],
    ['Lập luận ủng hộ việc điều chỉnh quy tắc giá trị hợp lý trong khủng hoảng là:', ['Giúp ngân hàng nộp thuế nhiều hơn', 'Tránh vòng xoáy bán tháo do giá trị hợp lý (pro-cyclicality)', 'Giúp IASB độc lập hơn', 'Tăng tính so sánh giữa các quốc gia'], 1, 'Giá trị hợp lý có thể khuếch đại khủng hoảng; tuy nhiên thay đổi nên qua quy trình due process minh bạch.'],
    ['Giải pháp phù hợp khi cần sửa đổi chuẩn mực là:', ['Chính phủ từng nước tự sửa IFRS', 'Thông qua quy trình soạn thảo minh bạch (due process) của IASB', 'Ngân hàng tự chọn quy tắc', 'Tạm ngưng công bố BCTC'], 1, 'Can thiệp chính trị làm suy yếu tính độc lập của IASB và có thể dẫn đến các phiên bản IFRS "cắt xén".']
  ],
  c2e1: [
    ['"Xây dựng quy tắc kế toán dựa trên bộ khái niệm sẽ dẫn đến thông tin hữu ích và nhất quán."', ['Đúng', 'Sai'], 0, 'Đây chính là mục đích của khuôn mẫu lý thuyết.'],
    ['"BCTC cho nhiều mục đích hữu ích nhất cho người trong công ty khi ra quyết định chiến lược."', ['Đúng', 'Sai'], 1, 'BCTC cho nhiều mục đích phục vụ người sử dụng bên ngoài; người bên trong có thông tin quản trị riêng.'],
    ['"Các chuẩn mực dựa trên các khuôn mẫu lý thuyết riêng biệt sẽ dẫn đến báo cáo nhất quán, so sánh được."', ['Đúng', 'Sai'], 1, 'Cần một khuôn mẫu thống nhất; nhiều khuôn mẫu riêng biệt gây mâu thuẫn.'],
    ['"Nhà cung cấp vốn là người dùng duy nhất được hưởng lợi từ BCTC cho nhiều mục đích."', ['Đúng', 'Sai'], 1, 'Nhà cung cấp vốn là đối tượng chính, nhưng nhân viên, khách hàng, cơ quan quản lý… cũng hưởng lợi.'],
    ['"Báo cáo kế toán nên được lập để người không có kiến thức kinh tế vẫn hiểu được."', ['Đúng', 'Sai'], 1, 'BCTC giả định người dùng có hiểu biết hợp lý về kinh doanh, kinh tế và chịu khó nghiên cứu thông tin.']
  ],
  c2e2: [
    ['"Phân bổ chi phí tương ứng với doanh thu trong kỳ" ứng với:', ['5. Cơ sở dồn tích', '8. Ghi nhận chi phí', '10. Ghi nhận doanh thu', '4. Kỳ kế toán'], 1, 'Nguyên tắc ghi nhận chi phí (phù hợp): chi phí theo doanh thu.'],
    ['"Không ghi nhận thay đổi giá trị hợp lý của hàng sau khi mua" ứng với:', ['7. Giá trị hợp lý', '6. Giá gốc', '11. Hạn chế về chi phí', '9. Công bố đầy đủ'], 1, 'Nguyên tắc giá gốc.'],
    ['"Giải thích tại sao tài sản không báo cáo theo giá trị thanh lý" ứng với:', ['2. Hoạt động liên tục', '1. Đơn vị kinh tế', '6. Giá gốc', '3. Đơn vị tiền tệ'], 0, 'Giả định hoạt động liên tục: DN không có ý định thanh lý nên không dùng giá thanh lý.'],
    ['"Việc ghi chép thông tin cá nhân và doanh nghiệp là riêng biệt" ứng với:', ['4. Kỳ kế toán', '9. Công bố đầy đủ', '1. Đơn vị kinh tế', '2. Hoạt động liên tục'], 2, 'Giả định đơn vị kinh tế.'],
    ['"Đồng yên là thước đo báo cáo kết quả của công ty Nhật" ứng với:', ['3. Đơn vị tiền tệ', '7. Giá trị hợp lý', '4. Kỳ kế toán', '1. Đơn vị kinh tế'], 0, 'Giả định đơn vị tiền tệ.'],
    ['Hai mục nào KHÔNG được dùng trong bài?', ['1 và 2', '5 và 11', '7 và 9', '3 và 4'], 1, 'Đáp án: a–8, b–6, c–9, d–2, e–10, f–1, g–4, h–7, i–3; không dùng 5 (Cơ sở dồn tích) và 11 (Hạn chế về chi phí).']
  ],
  c2e3: [
    ['Công ty chỉ báo cáo lợi nhuận sau thuế, bỏ qua doanh thu, giá vốn, chi phí. Đây là vi phạm:', ['Nguyên tắc giá gốc', 'Nguyên tắc công bố đầy đủ', 'Giả định kỳ kế toán', 'Nguyên tắc thận trọng'], 1, 'Phải trình bày doanh thu, giá vốn, chi phí hoạt động, chi phí tài chính, thuế… để người đọc đánh giá kết quả.'],
    ['Thiết bị €170.000 tài trợ bằng phiếu nợ €110.000. Cách trình bày đúng là:', ['Tài sản thuần €60.000', 'Thiết bị €170.000 (tài sản) và phiếu nợ phải trả €110.000 (nợ), thuyết minh điều khoản vay', 'Thiết bị €110.000', 'Chỉ trình bày nợ €110.000'], 1, 'Không được bù trừ tài sản và nợ phải trả.'],
    ['Đổi phương pháp tính giá HTK từ bình quân sang FIFO nhưng không trình bày. Cách xử lý đúng:', ['Không cần trình bày vì cùng là giá gốc', 'Thuyết minh bản chất, lý do, ảnh hưởng và áp dụng hồi tố theo IAS 8', 'Chỉ áp dụng cho kỳ sau, không thuyết minh', 'Điều chỉnh vào lợi nhuận kỳ hiện tại'], 1, 'Thay đổi chính sách kế toán áp dụng hồi tố và phải thuyết minh (IAS 8).']
  ],
  c2e4: [
    ['Chủ tịch dùng tiền công ty mua xe cho mục đích cá nhân, ghi Nợ Chi phí linh tinh 29.000. Bút toán đúng là:', ['Giữ nguyên bút toán', 'Nợ Phải thu chủ tịch (hoặc giảm vốn/chia cổ tức) 29.000 / Có Tiền 29.000', 'Nợ Thiết bị 29.000 / Có Tiền 29.000', 'Nợ Chi phí khấu hao 29.000'], 1, 'Vi phạm giả định đơn vị kinh tế: chi tiêu cá nhân không phải chi phí công ty.'],
    ['HTK giá gốc €620.000, NRV €690.000; công ty ghi Nợ HTK 70.000 / Có Doanh thu 70.000. Nhận xét:', ['Đúng vì NRV cao hơn giá gốc', 'Sai – HTK đo theo giá thấp hơn giữa giá gốc và NRV; hủy bút toán', 'Đúng nhưng phải ghi vào thu nhập khác', 'Sai – phải ghi giảm HTK 70.000'], 1, 'Không ghi tăng HTK trên giá gốc và không có doanh thu khi chưa bán.'],
    ['Bị kiện €500.000, luật sư rất tin công ty không chịu trách nhiệm. Xử lý đúng:', ['Ghi nhận dự phòng €500.000', 'Ghi nhận dự phòng €250.000', 'Không ghi nhận nợ phải trả (khả năng thua kiện thấp)', 'Ghi giảm lợi nhuận giữ lại €500.000'], 2, 'Khả năng xảy ra thấp (remote) → không ghi nhận; nếu có khả năng (possible) thì chỉ thuyết minh nợ tiềm tàng.'],
    ['Thiết bị giá niêm yết €200.000 mua được €155.000. Thiết bị ghi nhận theo:', ['€200.000 và ghi doanh thu €45.000', '€155.000', '€177.500', '€200.000 và ghi thặng dư €45.000'], 1, 'Nguyên tắc giá gốc: ghi theo giá thực tế phải trả; không có doanh thu từ việc mua rẻ.'],
    ['Lợi thế thương mại €800.000 bị xóa sổ vào lợi nhuận chưa phân phối. Cách đúng là:', ['Khấu hao đều trong 10 năm', 'Ghi nhận là tài sản, không khấu hao, kiểm tra suy giảm giá trị hằng năm', 'Ghi ngay vào chi phí', 'Giữ nguyên bút toán'], 1, 'Theo IFRS, lợi thế thương mại không khấu hao mà kiểm tra suy giảm hằng năm.']
  ],
  c2e5: [
    ['Khấu hao tòa nhà ¥60.000 ghi thẳng vào lợi nhuận giữ lại vì tòa nhà tăng giá. Nhận xét:', ['Phù hợp', 'Không phù hợp – khấu hao là chi phí, trình bày trên BCKQHĐKD bất kể giá thị trường tăng', 'Phù hợp nếu có định giá độc lập', 'Không cần trích khấu hao'], 1, 'Nợ Chi phí khấu hao / Có Khấu hao lũy kế ¥60.000.'],
    ['Mua thiết bị bằng cổ phiếu mệnh giá ¥135.000, giá trị hợp lý cổ phiếu ¥450.000. Thiết bị ghi nhận:', ['¥135.000', '¥450.000; Có Vốn cổ phần 135.000, Có Thặng dư vốn cổ phần 315.000', '¥315.000', '¥292.500'], 1, 'Khi GTHL thiết bị không xác định được, dùng GTHL của cổ phiếu phát hành.'],
    ['Bán thiết bị lãi ¥69.000; kế toán trưởng hoãn lại để phân bổ. Cách đúng:', ['Hoãn lại phân bổ theo thời gian dùng thiết bị mới', 'Ghi nhận ngay ¥69.000 vào kỳ bán', 'Ghi vào thặng dư vốn', 'Giảm nguyên giá thiết bị mới'], 1, 'Lãi đã thực hiện phải ghi nhận ngay trong kỳ.'],
    ['Đơn hàng nhận năm 2021, giao 9/1/2022. Doanh thu ghi nhận năm:', ['2021', '2022', 'Chia đều 2 năm', 'Khi thu được tiền'], 1, 'Doanh thu ghi nhận khi chuyển giao quyền kiểm soát (giao hàng năm 2022).']
  ],
  c2e6: [
    ['Thông tin được coi là trọng yếu khi:', ['Số tiền lớn hơn 1 tỷ đồng', 'Việc bỏ sót hoặc sai lệch có thể ảnh hưởng đến quyết định của người sử dụng', 'Được kiểm toán viên chấp nhận', 'Liên quan đến tiền mặt'], 1, 'Trọng yếu xét cả quy mô tương đối (thường 5–10% LN) và yếu tố định tính.'],
    ['Yếu tố định tính nào làm một sai sót nhỏ vẫn trọng yếu?', ['Sai sót làm lãi chuyển thành lỗ hoặc vi phạm cam kết vay', 'Sai sót ở tài khoản tiền mặt', 'Sai sót do làm tròn số', 'Sai sót đã được tự điều chỉnh'], 0, 'Gian lận, biến lãi thành lỗ, vi phạm cam kết vay, ảnh hưởng thưởng ban điều hành… đều trọng yếu.'],
    ['Nếu giả định hoạt động liên tục không còn, đất được trình bày theo:', ['Giá gốc', 'Giá trị thanh lý', 'Giá gốc trừ khấu hao', 'Không trình bày'], 1, 'Khi DN sắp giải thể, tài sản đo theo giá trị thanh lý.'],
    ['Khi không còn hoạt động liên tục, chi phí khấu hao thiết bị:', ['Tăng gấp đôi', 'Không trích khấu hao – tài sản đo theo giá trị thanh lý', 'Giữ nguyên', 'Khấu hao hết trong kỳ'], 1, 'Khấu hao chỉ có ý nghĩa khi DN tiếp tục sử dụng tài sản.']
  ],
  c3e1: [
    ['Bút toán điều chỉnh tiền thuê (trả trước 24.000 cho 2 năm từ 1/7/2022) là:', ['Nợ CP thuê 12.000', 'Nợ CP thuê 6.000 / Có Tiền thuê trả trước 6.000', 'Nợ CP thuê 24.000', 'Nợ CP thuê 3.000'], 1, '24.000 × 6/24 tháng = 6.000.'],
    ['Chi phí vật tư năm 2022 là:', ['3.800', '5.000', '4.100', '2.900'], 2, '1.200 + 3.800 − 900 = 4.100.'],
    ['Doanh thu tư vấn ghi nhận năm 2022 từ khoản nhận trước 9.000 (hợp đồng 3 tháng từ 1/12) là:', ['9.000', '3.000', '0', '6.000'], 1, '9.000 × 1/3 = 3.000.'],
    ['Lãi vay phải trả ngày 31/12/2022 (vay 40.000 từ 1/9, lãi 9%/năm) là:', ['3.600', '1.200', '900', '1.800'], 1, '40.000 × 9% × 4/12 = 1.200.'],
    ['Chi phí khấu hao thiết bị năm 2022 là:', ['6.000', '72.000', '12.000', '14.400'], 2, '72.000 / 6 năm = 12.000.'],
    ['Dịch vụ đã thực hiện chưa lập hóa đơn 3.600 được ghi:', ['Nợ Phải thu khách hàng 3.600 / Có Doanh thu dịch vụ 3.600', 'Nợ DT chưa thực hiện 3.600 / Có Doanh thu 3.600', 'Không ghi cho đến khi lập hóa đơn', 'Nợ Tiền 3.600 / Có Doanh thu 3.600'], 0, 'Doanh thu dồn tích: ghi nhận khi đã thực hiện dịch vụ.']
  ],
  c3e2: [
    ['Nghiệp vụ (2) mua thiết bị 18.000, trả 6.000 tiền. Bút toán:', ['Nợ Thiết bị 18.000 / Có Tiền 18.000', 'Nợ Thiết bị 18.000 / Có Tiền 6.000 / Có Phải trả người bán 12.000', 'Nợ Thiết bị 6.000 / Có Tiền 6.000', 'Nợ Thiết bị 12.000 / Có Phải trả 12.000'], 1, 'Phần chưa trả ghi nhận nợ phải trả người bán.'],
    ['Số dư tiền cuối tháng là:', ['50.400', '49.400', '51.400', '47.400'], 1, '50.000 − 6.000 + 7.500 − 3.100 − 1.000 + 2.000 = 49.400.'],
    ['Tổng tài sản cuối tháng là:', ['67.400', '69.600', '71.600', '57.600'], 1, 'Tiền 49.400 + Phải thu 2.200 + Thiết bị 18.000 = 69.600.'],
    ['Vốn chủ sở hữu cuối tháng là:', ['58.600', '57.600', '61.700', '50.000'], 1, '50.000 + (11.700 − 3.100) − 1.000 = 57.600.'],
    ['Cổ tức trả 1.000 ảnh hưởng thế nào?', ['Tăng chi phí 1.000', 'Giảm vốn chủ sở hữu 1.000, không phải chi phí', 'Tăng nợ phải trả 1.000', 'Không ảnh hưởng VCSH'], 1, 'Cổ tức là phân phối cho chủ sở hữu, làm giảm VCSH nhưng không vào BCKQHĐKD.']
  ],
  c3e3: [
    ['Bút toán điều chỉnh cần thiết chủ yếu do:', ['Yêu cầu của cơ quan thuế', 'Giả định kỳ kế toán và cơ sở dồn tích', 'Nguyên tắc giá gốc', 'Giả định đơn vị tiền tệ'], 1, 'Nhiều nghiệp vụ ảnh hưởng nhiều kỳ hoặc chưa được ghi sổ tại ngày lập BCTC.'],
    ['Lãi tiền gửi đã phát sinh nhưng chưa thu thuộc loại:', ['Chi phí trả trước', 'Doanh thu nhận trước', 'Doanh thu dồn tích', 'Chi phí dồn tích'], 2, 'Nợ Lãi phải thu / Có Doanh thu lãi.'],
    ['Lương nhân viên đã làm nhưng chưa trả thuộc loại:', ['Chi phí dồn tích', 'Chi phí trả trước', 'Doanh thu dồn tích', 'Doanh thu nhận trước'], 0, 'Nợ CP lương / Có Phải trả lương.'],
    ['Bút toán điều chỉnh cho bảo hiểm trả trước đã hết hạn một phần:', ['Nợ Bảo hiểm trả trước / Có CP bảo hiểm', 'Nợ CP bảo hiểm / Có Bảo hiểm trả trước', 'Nợ CP bảo hiểm / Có Tiền', 'Nợ Tiền / Có Bảo hiểm trả trước'], 1, 'Chi phí trả trước: phân bổ phần đã sử dụng vào chi phí.']
  ],
  c4e1: [
    ['Lợi nhuận từ hoạt động kinh doanh là:', ['35.000', '65.000', '60.000', '45.000'], 1, '100.000 − 55.000 − 10.000 + 30.000 (lãi bán nhà máy) = 65.000.'],
    ['Lợi nhuận trước thuế là:', ['65.000', '55.000', '60.000', '70.000'], 2, '65.000 − 5.000 lãi vay = 60.000.'],
    ['Lợi nhuận sau thuế là:', ['48.000', '52.000', '47.000', '60.000'], 0, 'Thuế = 60.000 × 20% = 12.000 → 60.000 − 12.000 = 48.000.']
  ],
  c4e2: [
    ['Khi tính LN trước thuế từ "LN từ HĐKD 430.000", cần trừ thêm:', ['Lỗ giảm giá HTK 12.000 và CP bán hàng 62.000', 'Chỉ chi phí lãi vay 20.000', 'Cả ba khoản 12.000, 62.000 và 20.000', 'Không trừ gì thêm'], 1, 'Lỗ giảm giá HTK và CP bán hàng đã được trừ khi tính LN từ HĐKD.'],
    ['Chi phí thuế thu nhập là:', ['129.000', '123.000', '100.800', '135.000'], 1, '(430.000 − 20.000) × 30% = 123.000.'],
    ['LN sau thuế của Caltex là:', ['287.000', '231.000', '301.000', '410.000'], 0, '410.000 − 123.000 = 287.000.']
  ],
  c4e3: [
    ['LN từ hoạt động kinh doanh của Viel AG là:', ['120.000', '150.000', '160.000', '144.000'], 1, '310.000 − 140.000 − 50.000 + 30.000 = 150.000.'],
    ['LN thuần (net income) là:', ['132.000', '144.000', '92.000', '142.000'], 0, '150.000 − 6.000 − 12.000 (lỗ hoạt động chấm dứt) = 132.000.'],
    ['LN thuần thuộc về cổ đông công ty mẹ là:', ['132.000', '92.000', '87.000', '102.000'], 1, '132.000 − 40.000 (cổ đông không kiểm soát) = 92.000.'],
    ['Tổng thu nhập toàn diện là:', ['132.000', '142.000', '150.000', '137.000'], 1, '132.000 + 10.000 lãi chưa thực hiện CK vốn dài hạn (OCI) = 142.000.'],
    ['Số dư LN giữ lại ngày 31/12/2022 là:', ['127.000', '92.000', '87.000', '137.000'], 2, '0 + 92.000 − 5.000 cổ tức = 87.000.']
  ],
  c4e4: [
    ['Doanh thu bán hàng thuần là:', ['400.000', '387.600', '379.800', '392.200'], 2, '400.000 − 12.400 − 7.800 = 379.800.'],
    ['Tổng doanh thu thuần (gồm thu nhập cho thuê, cổ tức) là:', ['457.300', '477.500', '450.800', '386.300'], 0, '379.800 + 6.500 + 71.000 = 457.300.'],
    ['LN thuần là:', ['78.300', '51.700', '64.400', '32.100'], 1, '457.300 − 184.400 − 99.400 − 82.500 − 12.700 − 26.600 = 51.700.'],
    ['Cổ tức công bố trong năm là:', ['19.600', '51.700', '32.100', '71.000'], 2, 'LN giữ lại: 114.400 + 51.700 − cổ tức = 134.000 → cổ tức = 32.100.']
  ],
  c4e5: [
    ['Lợi nhuận gộp của Webster là:', ['32.930', '50.160', '15.780', '33.270'], 0, '96.500 − 63.570 = 32.930.'],
    ['Tổng chi phí bán hàng là:', ['10.670', '17.150', '8.860', '16.130'], 1, '2.690 + 7.980 + 6.480 = 17.150.'],
    ['LN từ hoạt động kinh doanh là:', ['6.920', '24.150', '22.290', '26.010'], 1, '32.930 − 17.150 − 8.860 + 17.230 (doanh thu cho thuê) = 24.150.'],
    ['LN thuần năm 2022 là:', ['22.290', '16.570', '14.710', '12.850'], 2, '24.150 − 1.860 = 22.290 trước thuế; − 7.580 thuế = 14.710.']
  ],
  c4e6: [
    ['LN từ hoạt động kinh doanh là:', ['157.000', '172.000', '143.000', '139.000'], 0, '980.000 − 516.000 − 140.000 − 181.000 + 29.000 − 15.000 = 157.000.'],
    ['LN thuần là:', ['139.000', '108.400', '124.400', '139.400'], 1, '157.000 − 18.000 = 139.000; − 30.600 thuế = 108.400.'],
    ['Tổng thu nhập toàn diện là:', ['108.400', '123.400', '139.400', '170.000'], 2, '108.400 + 31.000 (OCI) = 139.400.'],
    ['EPS là:', ['6,97', '5,42', '4,62', '5,90'], 1, '108.400 / 20.000 cổ phiếu = 5,42.'],
    ['Cổ tức tiền mặt 16.000 được trình bày ở đâu?', ['Chi phí trên báo cáo thu nhập', 'Khoản giảm OCI', 'Báo cáo thay đổi vốn chủ sở hữu', 'Không trình bày'], 2, 'Cổ tức là phân phối cho chủ sở hữu, không phải chi phí.']
  ],
  c5e1: [
    ['Dòng tiền thuần từ HĐKD của Keyser Beverage là:', ['41.000', '51.000', '37.000', '44.000'], 0, '40.000 + 4.000 − 10.000 + 7.000 = 41.000.'],
    ['Thay đổi tiền thuần trong năm là:', ['41.000', '48.000', '28.000', '53.000'], 1, 'HĐKD 41.000 − đầu tư 8.000 + tài chính (20.000 − 5.000) = 48.000.'],
    ['Dòng tiền tự do (FCF) là:', ['33.000', '28.000', '36.000', '48.000'], 1, '41.000 − 8.000 (mua thiết bị) − 5.000 (cổ tức) = 28.000.'],
    ['Lưu chuyển tiền thuần từ HĐ đầu tư của Martinez SA là:', ['101.000', '154.000', '61.000', '113.000'], 0, '191.000 − 37.000 − 53.000 = 101.000; cổ phiếu quỹ, cổ tức, phát hành CP, thu hồi trái phiếu thuộc HĐ tài chính.']
  ],
  c5e2: [
    ['"Phát hành trái phiếu để mua tài sản nhà máy" được phân loại:', ['3 – HĐ đầu tư', '4 – HĐ tài chính', '5 – Hoạt động không dùng tiền (thuyết minh)', '1 – HĐKD cộng vào'], 2, 'Không phát sinh dòng tiền → thuyết minh.'],
    ['"Lỗ khi bán thiết bị" được phân loại:', ['2 – HĐKD trừ vào LN thuần', '1 – HĐKD cộng vào LN thuần', '3 – HĐ đầu tư', '4 – HĐ tài chính'], 1, 'Lỗ đã làm giảm LN nhưng không chi tiền → cộng lại (phương pháp gián tiếp).'],
    ['"Tăng phải thu khách hàng" được phân loại:', ['1 – HĐKD cộng vào LN thuần', '2 – HĐKD trừ vào LN thuần', '3 – HĐ đầu tư', '5 – Thuyết minh'], 1, 'Doanh thu đã ghi nhưng chưa thu tiền → trừ.'],
    ['"Mua cổ phiếu quỹ" được phân loại:', ['3 – HĐ đầu tư', '4 – HĐ tài chính', '2 – HĐKD trừ vào', '5 – Thuyết minh'], 1, 'Giao dịch với chủ sở hữu → HĐ tài chính.'],
    ['"Trao đổi nội thất lấy thiết bị văn phòng" được phân loại:', ['3 – HĐ đầu tư', '5 – Hoạt động không dùng tiền (thuyết minh)', '1 – HĐKD cộng vào', '4 – HĐ tài chính'], 1, 'Trao đổi tài sản không dùng tiền.']
  ],
  c5e3: [
    ['Dòng tiền thuần từ HĐKD của Lopez Inc là:', ['42.000', '34.000', '48.000', '36.000'], 0, '34.000 + 6.000 − 3.000 + 5.000 = 42.000.'],
    ['Dòng tiền từ HĐ tài chính là:', ['20.000', '7.000', '(13.000)', '33.000'], 1, 'Phát hành CP 20.000 − cổ tức 13.000 = 7.000.'],
    ['Dòng tiền từ HĐ đầu tư là:', ['(17.000)', '(23.000)', '(11.000)', '17.000'], 0, 'Mua thiết bị 39.000 − 22.000 = 17.000 (không bán thiết bị nào).']
  ],
  c5e4: [
    ['Dòng tiền thuần từ HĐKD của Menachem NV là:', ['42.000', '27.000', '34.000', '21.000'], 1, '34.000 + 6.000 − 18.000 + 5.000 = 27.000.'],
    ['Tỷ số thanh toán ngắn hạn ngày 31/12/2022 là:', ['6,73', '6,40', '5,30', '7,40'], 1, '(106.000 + 22.000) / 20.000 = 6,40.'],
    ['Dòng tiền tự do năm 2022 là:', ['12.000', '(11.000)', '(3.000)', '4.000'], 1, '27.000 − 15.000 − 23.000 = (11.000).'],
    ['Nhận xét nào đúng về Menachem NV?', ['Thanh khoản kém vì tỷ số thanh toán dưới 1', 'Thanh khoản tốt nhưng FCF âm → linh hoạt tài chính hạn chế, phải phát hành cổ phiếu để tài trợ cổ tức và đầu tư', 'Dòng tiền HĐKD cao hơn LN thuần', 'Không cần huy động vốn bên ngoài'], 1, 'Tỷ số > 6 nhưng phải thu tăng mạnh làm dòng tiền HĐKD thấp; cổ tức vượt khả năng tạo tiền tự do.']
  ],
  c5e5: [
    ['Dòng tiền thuần từ HĐKD của Lansbury năm 2022 là:', ['43.000', '19.200', '22.600', '39.600'], 1, '32.000 + 11.000 − 3.400 (lãi bán đầu tư) − 20.400 (tăng phải thu) = 19.200.'],
    ['Dòng tiền từ HĐ đầu tư là:', ['(3.000)', '(33.000)', '(6.400)', '15.000'], 0, 'Bán đầu tư 15.000 − mua đất bằng tiền 18.000 = (3.000); mua đất bằng trái phiếu không dùng tiền.'],
    ['Dòng tiền từ HĐ tài chính là:', ['(4.200)', '25.800', '(12.200)', '4.000'], 0, '(16.000) + 20.000 − 8.200 = (4.200).'],
    ['Đất đai ngày 31/12/2022 là:', ['58.000', '70.000', '88.000', '40.000'], 2, '40.000 + 18.000 (mua bằng tiền) + 30.000 (mua bằng trái phiếu) = 88.000.'],
    ['LN chưa phân phối ngày 31/12/2022 là:', ['55.200', '47.000', '23.800', '43.600'], 1, '23.200 + 32.000 − 8.200 = 47.000.'],
    ['Dòng tiền tự do năm 2022 là:', ['(7.000)', '1.200', '11.000', '(3.000)'], 0, '19.200 − 18.000 (mua đất) − 8.200 (cổ tức) = (7.000).']
  ],
  c6e1: [
    ['Số tiền phải gửi một lần ngay hôm nay là khoảng:', ['63.017', '68.058', '58.349', '79.383'], 0, 'PV = 100.000 / (1,08)^6 = 100.000 × 0,63017 = 63.017.'],
    ['Nếu gửi đều cuối mỗi năm trong 6 năm, mỗi lần gửi khoảng:', ['16.667', '13.632', '12.622', '21.632'], 1, 'Hệ số FV niên kim (6; 8%) = 7,33593 → 100.000 / 7,33593 = 13.631,54.'],
    ['Nếu gửi đều đầu mỗi năm, mỗi lần gửi khoảng:', ['13.632', '14.722', '12.622', '11.687'], 2, 'Hệ số FV niên kim đầu kỳ = 7,33593 × 1,08 = 7,92280 → 12.621,79.'],
    ['Vì sao gửi đầu kỳ thì mỗi lần gửi ít hơn gửi cuối kỳ?', ['Vì lãi suất cao hơn', 'Vì mỗi khoản gửi được hưởng lãi thêm một kỳ', 'Vì số kỳ gửi nhiều hơn', 'Vì không tính lãi kép'], 1, 'Niên kim đầu kỳ = niên kim cuối kỳ × (1 + i).']
  ],
  c6e2: [
    ['Giá trị hiện tại của phương án nhận 60.000 cuối mỗi năm trong 15 năm (8%) khoảng:', ['900.000', '513.569', '475.530', '554.654'], 1, 'PV = 60.000 × 8,55948 = 513.568,8.'],
    ['Nhân viên nên chọn phương án nào?', ['Nhận 500.000 ngay', 'Nhận 60.000 mỗi năm trong 15 năm', 'Hai phương án như nhau', 'Không đủ dữ liệu'], 1, 'PV 513.569 > 500.000.'],
    ['Nếu nhận vào đầu mỗi năm, PV phương án 2 khoảng:', ['513.569', '475.527', '554.654', '600.000'], 2, '513.568,8 × 1,08 = 554.654,3 → càng có lợi, kết luận không đổi.']
  ],
  c6e3: [
    ['Giá phát hành trái phiếu là khoảng:', ['100.000', '92.418', '107.985', '86.481'], 1, '100.000 × 0,62092 + 8.000 × 3,79079 = 92.418,42.'],
    ['Trái phiếu được phát hành:', ['Theo mệnh giá', 'Có chiết khấu vì lãi danh nghĩa (8%) thấp hơn lãi thị trường (10%)', 'Có phụ trội vì lãi danh nghĩa thấp hơn lãi thị trường', 'Có phụ trội vì kỳ hạn dài'], 1, 'Lãi danh nghĩa < lãi thị trường → giá < mệnh giá (chiết khấu 7.581,58).'],
    ['Chi phí lãi năm 2022 theo phương pháp lãi suất thực tế là:', ['8.000', '10.000', '9.241,84', '7.581,58'], 2, '92.418,42 × 10% = 9.241,84; tiền trả 8.000; phân bổ chiết khấu 1.241,84.'],
    ['Giá trị ghi sổ trái phiếu cuối năm 2022 là:', ['92.418,42', '93.660,26', '100.000', '91.176,58'], 1, '92.418,42 + 1.241,84 = 93.660,26.']
  ],
  c7e1: [
    ['BE18.1: Leno đã giao 200 máy tính bảng, Fallon có tín dụng tốt. Bút toán tại Leno:', ['Không ghi vì chưa thu tiền', 'Nợ Phải thu 20.000 / Có Doanh thu 20.000', 'Nợ Tiền 20.000 / Có Doanh thu 20.000', 'Nợ Phải thu 20.000 / Có DT chưa thực hiện 20.000'], 1, 'Hợp đồng tồn tại và nghĩa vụ đã hoàn thành → ghi doanh thu.'],
    ['Nếu Leno chưa giao hàng (và Fallon chưa trả tiền) thì:', ['Không có hợp đồng', 'Hợp đồng vẫn tồn tại nhưng chưa ghi sổ vì hai bên chưa thực hiện', 'Ghi doanh thu ngay khi ký', 'Ghi Nợ Phải thu / Có DT chưa thực hiện'], 1, 'Hợp đồng chưa thực hiện thì chưa ghi sổ.'],
    ['BE18.2: Ngày 10/05/2022 (ký hợp đồng, có quyền chấm dứt không bồi thường), Cosmo ghi:', ['Nợ Phải thu 2.000 / Có Doanh thu 2.000', 'Không ghi bút toán', 'Nợ Tiền 2.000 / Có DT chưa thực hiện 2.000', 'Nợ Phải thu 2.000 / Có DT chưa thực hiện 2.000'], 1, 'Hợp đồng chưa thực hiện, mỗi bên có quyền chấm dứt → chưa ghi.'],
    ['Ngày 15/06/2022 (giao hàng), Cosmo ghi:', ['Nợ Phải thu 2.000 / Có Doanh thu 2.000', 'Nợ Tiền 2.000 / Có Doanh thu 2.000', 'Không ghi', 'Nợ Phải thu 2.000 / Có DT chưa thực hiện 2.000'], 0, 'Nghĩa vụ hoàn thành khi giao hàng; tiền thu vào 15/07.']
  ],
  c7e2: [
    ['BE18.3 Hillside (phần mềm + dịch vụ hỗ trợ chuyên sâu chỉ Hillside cung cấp được) có:', ['Hai nghĩa vụ thực hiện', 'Một nghĩa vụ thực hiện', 'Ba nghĩa vụ thực hiện', 'Không có nghĩa vụ'], 1, 'Khách hàng không thể hưởng lợi từ phần mềm nếu thiếu dịch vụ của Hillside → kết hợp thành một nghĩa vụ.'],
    ['BE18.4 Destin (máy in 3D, lắp đặt, bảo trì; bên khác cũng lắp đặt, bảo trì được) có:', ['Một nghĩa vụ', 'Hai nghĩa vụ', 'Ba nghĩa vụ', 'Bốn nghĩa vụ'], 2, 'Máy in, lắp đặt, bảo trì đều có thể mua riêng từ bên khác → ba nghĩa vụ riêng biệt.'],
    ['BE18.5 Ismail (thiết kế và xây bệnh viện, quản lý tổng thể) có:', ['Một nghĩa vụ – dịch vụ tích hợp đáng kể thành sản phẩm kết hợp', 'Tám nghĩa vụ tương ứng các hạng mục', 'Hai nghĩa vụ: thiết kế và xây dựng', 'Không xác định được'], 0, 'Các hạng mục không riêng biệt trong bối cảnh hợp đồng.']
  ],
  c7e3: [
    ['Ngày 01/05/2022 (ký hợp đồng), Richardson ghi:', ['Nợ Phải thu 900 / Có Doanh thu 900', 'Không ghi bút toán', 'Nợ Phải thu 900 / Có DT chưa thực hiện 900', 'Nợ Tiền 900 / Có Doanh thu 900'], 1, 'Chưa bên nào thực hiện nghĩa vụ.'],
    ['Ngày 15/05/2022 (nhận tiền trước €900), Richardson ghi:', ['Nợ Tiền 900 / Có Doanh thu bán hàng 900', 'Nợ Tiền 900 / Có Doanh thu chưa thực hiện 900', 'Nợ Tiền 900 / Có Phải thu 900', 'Không ghi'], 1, 'Chưa giao hàng → nợ phải trả hợp đồng (DT chưa thực hiện).'],
    ['Ngày 31/05/2022 (giao máy, giá vốn €575), bút toán giá vốn là:', ['Nợ Giá vốn 900 / Có HTK 900', 'Nợ Giá vốn 575 / Có HTK 575', 'Không ghi giá vốn', 'Nợ HTK 575 / Có Giá vốn 575'], 1, 'Đồng thời Nợ DT chưa thực hiện 900 / Có Doanh thu bán hàng 900.']
  ],
  c7e4: [
    ['E18.10: Giá giao dịch phân bổ cho cửa sổ là:', ['2.000', '1.846', '1.800', '1.935'], 1, '2.400 × 2.000 / 2.600 = 1.846; lắp đặt 554.'],
    ['Ngày 01/09/2022 (giao cửa sổ, thu 2.000), khoản DT chưa thực hiện được ghi là:', ['0', '154', '554', '400'], 1, 'Thu 2.000 − DT bán hàng 1.846 = 154 (thu trước cho phần lắp đặt).'],
    ['E18.11a: SSP lắp đặt theo chi phí + lợi nhuận biên ($400, 20%) là:', ['400', '480', '500', '600'], 1, '400 × 1,2 = 480 → cửa sổ 2.400 × 2.000/2.480 = 1.935; lắp đặt 465.'],
    ['E18.11b: Không ước tính được SSP lắp đặt → dùng phương pháp phần còn lại. Doanh thu lắp đặt là:', ['600', '554', '400', '0'], 2, 'Cửa sổ nhận SSP 2.000; phần còn lại 2.400 − 2.000 = 400 cho lắp đặt.']
  ],
  c7e5: [
    ['Ngày 2/1/2022, Shaw ghi doanh thu bán hàng (hàng hóa) là:', ['410.000', '370.000', '300.000', '390.000'], 1, 'Phân bổ theo SSP: hàng hóa 370.000; lắp đặt 40.000 ghi DT chưa thực hiện.'],
    ['Doanh thu trên BCKQHĐ quý 1/2022 là:', ['370.000', '410.000', '390.000', '380.000'], 2, '370.000 + 40.000 × 3/6 = 390.000 (lắp đặt ghi nhận theo tiến độ thời gian).'],
    ['Khoản 40.000 cho lắp đặt tại ngày 2/1/2022 được ghi vào:', ['Doanh thu', 'Doanh thu chưa thực hiện', 'Giá vốn', 'Phải trả người bán'], 1, 'Lắp đặt là nghĩa vụ riêng chưa thực hiện.']
  ],
  c7e6: [
    ['E18.13: Giá giao dịch phân bổ cho dịch vụ lắp đặt là:', ['50.000', '47.619', '0', '45.000'], 1, '1.000.000 × 50.000 / 1.050.000 = 47.619; thiết bị 952.381.'],
    ['E18.13: Doanh thu bán thiết bị ghi nhận ngày 30/9/2022 là:', ['1.000.000', '952.381', '950.000', '956.938'], 1, '1.000.000 − 47.619 = 952.381.'],
    ['E18.14: SSP lắp đặt theo chi phí + lợi nhuận biên (€36.000, 25%) là:', ['36.000', '45.000', '48.000', '50.000'], 1, '36.000 × 1,25 = 45.000.'],
    ['E18.14: Doanh thu dịch vụ lắp đặt là:', ['45.000', '47.619', '43.062', '41.000'], 2, '1.000.000 × 45.000 / 1.045.000 = 43.062; thiết bị 956.938.']
  ],
  c8e1: [
    ['Tình huống 1: số trình bày là tiền là:', ['$925.000', '$2.325.000', '$3.305.180', '$925.180'], 0, 'Chỉ TGNH không kỳ hạn; CD là đầu tư ngắn hạn, tạm ứng công ty con là phải thu, tiền đặt cọc là tài sản khác.'],
    ['Tình huống 2 (thấu chi tại cùng ngân hàng): số trình bày là tiền là:', ['$501.650', '$484.650', '$684.650', '$483.000'], 1, '500.000 − 17.000 + 300 + 1.350 = 484.650; quỹ thanh toán trái phiếu là đầu tư dài hạn.'],
    ['Tình huống 3: số trình bày là tiền là:', ['$599.800', '$499.800', '$610.420', '$488.800'], 1, '590.000 − 100.000 (bị hạn chế) + 9.800 (séc bảo chi) = 499.800; séc trả sau là phải thu, tem là chi phí trả trước.'],
    ['Tình huống 4: số trình bày là tiền là:', ['$42.000', '$90.800', '$90.000', '$48.000'], 2, '42.000 + 48.000 (quỹ thị trường tiền tệ có quyền viết séc) = 90.000; séc NSF là phải thu.'],
    ['Tình huống 5: số trình bày là tiền là:', ['$700.900', '$1.200.900', '$880.900', '$707.900'], 0, '700.000 + 900; tiền mở rộng nhà máy là tài sản dài hạn bị hạn chế.']
  ],
  c8e2: [
    ['Bút toán điều chỉnh ngày 31/12/2022 là:', ['Nợ Lãi phải thu 300 / Có Doanh thu lãi 300', 'Nợ Lãi phải thu 900 / Có Doanh thu lãi 900', 'Nợ Lãi phải thu 600 / Có Doanh thu lãi 600', 'Không cần điều chỉnh'], 0, '30.000 × 6% × 2/12 = 300.'],
    ['Ngày 01/05/2023, số tiền nhận được là:', ['30.000', '30.300', '30.900', '31.800'], 2, '30.000 + 30.000 × 6% × 6/12 = 30.900.'],
    ['Doanh thu lãi ghi nhận năm 2023 là:', ['300', '600', '900', '1.800'], 1, 'Lãi 4 tháng (1/1–1/5/2023): 30.000 × 6% × 4/12 = 600.']
  ],
  c8e3: [
    ['Theo phương pháp giá gộp, ngày 12/06 Bolton ghi chiết khấu bán hàng là:', ['£40', '£20', '£0', '£41,80'], 0, '2.000 × 2% = 40 (thanh toán trong 10 ngày).'],
    ['Theo phương pháp giá thuần, ngày 03/06 Bolton ghi phải thu là:', ['£2.000', '£1.960', '£2.090', '£2.050'], 1, '2.000 × 98% = 1.960.'],
    ['Hóa đơn vận chuyển £90 của John Booth Transport:', ['Bolton ghi Nợ Chi phí vận chuyển 90', 'Bolton không ghi – là giao dịch giữa Arquette và bên vận chuyển', 'Bolton cộng vào phải thu', 'Bolton trừ vào doanh thu'], 1, 'Hóa đơn gửi cho Arquette.'],
    ['Theo giá thuần, nếu Arquette trả ngày 29/07 (quá hạn chiết khấu), Bolton ghi:', ['Nợ Tiền 2.000 / Có Phải thu 2.000', 'Nợ Tiền 2.000 / Có Phải thu 1.960 / Có Chiết khấu bán hàng bị bỏ lỡ 40', 'Nợ Tiền 1.960 / Có Phải thu 1.960', 'Nợ Tiền 2.000 / Có Doanh thu 40 / Có Phải thu 1.960'], 1, 'Phần chiết khấu khách bỏ lỡ ghi là thu nhập riêng.']
  ],
  c8e4: [
    ['Số dư thích hợp của Dự phòng phải thu khó đòi cuối năm là:', ['$40.000', '$60.000', '$20.000', '$45.000'], 1, '6.000 + 10.000 + 12.000 + 8.000 + 9.000 + 15.000 = 60.000.'],
    ['Phải thu thuần trình bày trên BCTHTC là:', ['$555.000', '$515.000', '$495.000', '$535.000'], 2, '555.000 − 60.000 = 495.000.'],
    ['Bút toán điều chỉnh cuối năm làm LN trước thuế:', ['Giảm 60.000', 'Giảm 20.000', 'Tăng 20.000', 'Không đổi'], 1, 'Dự phòng cần 60.000, đã có dư Có 40.000 → trích thêm 20.000.'],
    ['Khoản nợ trên 75 ngày ($15.000) được dự phòng:', ['0%', '45%', '100%', '20%'], 2, 'Khả năng thu hồi 0,00 → dự phòng 100%.']
  ],
  c8e5: [
    ['Bút toán điều chỉnh ngày 31/12/2022 là:', ['Nợ Lãi phải thu 9.600 / Có Doanh thu lãi 9.600', 'Nợ Lãi phải thu 2.400 / Có Doanh thu lãi 2.400', 'Nợ Lãi phải thu 7.200 / Có Doanh thu lãi 7.200', 'Không cần điều chỉnh'], 1, '120.000 × 8% × 3/12 = 2.400.'],
    ['Ngày 1/10/2023, doanh thu lãi ghi nhận là:', ['9.600', '2.400', '7.200', '4.800'], 2, 'Tiền lãi 9.600 − lãi phải thu đã ghi 2.400 = 7.200 (9 tháng năm 2023).'],
    ['Ngày 1/10/2024, tổng tiền Arden nhận được là:', ['120.000', '129.600', '139.200', '127.200'], 1, 'Gốc 120.000 + lãi năm cuối 9.600 = 129.600.'],
    ['Vì lãi suất thương phiếu bằng lãi suất thị trường nên:', ['Thương phiếu ghi theo mệnh giá, không có chiết khấu/phụ trội', 'Phải ghi chiết khấu', 'Phải ghi phụ trội', 'Không ghi doanh thu bán hàng'], 0, 'PV của thương phiếu = mệnh giá.']
  ],
  c9e1: [
    ['"Hàng mua FOB điểm đi đang đi đường ngày 31/12" có được báo cáo là HTK của bên mua không?', ['Có – quyền sở hữu đã chuyển khi hàng rời kho người bán', 'Không – hàng chưa về kho', 'Chỉ khi đã thanh toán', 'Chỉ thuyết minh'], 0, 'FOB điểm đi: quyền sở hữu chuyển cho bên mua khi hàng được giao cho bên vận chuyển.'],
    ['"Hàng nhận ký gửi từ công ty khác" được trình bày:', ['Là HTK của bên nhận ký gửi', 'Không phải HTK – thuộc bên giao ký gửi', 'Là phải thu', 'Là chi phí trả trước'], 1, 'Bên giao ký gửi vẫn giữ quyền sở hữu.'],
    ['"Cước vận chuyển hàng mua vào" được xử lý:', ['Ghi vào chi phí bán hàng', 'Cộng vào giá gốc HTK', 'Ghi vào chi phí quản lý', 'Trừ vào doanh thu'], 1, 'Chi phí đưa hàng về trạng thái sẵn sàng sử dụng là một phần giá gốc HTK.'],
    ['"Hàng bán FOB điểm đến đang đi đường ngày 31/12" là:', ['HTK của người bán', 'HTK của người mua', 'Phải thu của người bán', 'Doanh thu đã thực hiện'], 0, 'FOB điểm đến: quyền sở hữu chỉ chuyển khi hàng đến nơi.'],
    ['Khoản nào KHÔNG phải là HTK?', ['Vật liệu chưa đưa vào sản xuất', 'Thành phẩm chưa bán', 'Chi phí quảng cáo hàng hóa', 'Nguyên liệu đưa vào sản xuất nhưng chưa xong'], 2, 'Chi phí quảng cáo là chi phí bán hàng trong kỳ.']
  ],
  c9e2: [
    ['Doanh thu thuần năm 2021 là:', ['290.000', '284.000', '296.000', '278.000'], 1, '290.000 − 6.000 = 284.000.'],
    ['Mua hàng năm 2021 là:', ['238.000', '247.000', '250.000', '241.000'], 1, 'Giá vốn = HTK đầu + Mua − Hàng mua trả lại + Vận chuyển − HTK cuối → Mua = 238.000 + 32.000 − 20.000 + 5.000 − 8.000 = 247.000.'],
    ['Giá vốn hàng bán năm 2022 là:', ['256.000', '269.000', '260.000', '247.000'], 0, '347.000 − 91.000 = 256.000.'],
    ['HTK cuối kỳ năm 2022 là:', ['32.000', '37.000', '45.000', '29.000'], 1, '32.000 + 260.000 − 8.000 + 9.000 − 256.000 = 37.000.'],
    ['HTK cuối kỳ năm 2023 là:', ['37.000', '44.000', '34.000', '24.000'], 2, '37.000 + 298.000 − 10.000 + 12.000 − 303.000 = 34.000.']
  ],
  c9e3: [
    ['Giá trị lô hàng ghi nhận ngày 1/2 theo phương pháp gộp là:', ['12.000', '10.800', '10.476', '11.640'], 1, '12.000 × 90% (chiết khấu thương mại) = 10.800.'],
    ['Giá trị hàng trả lại ngày 4/2 là:', ['3.000', '2.700', '2.619', '2.910'], 1, '3.000 × 90% = 2.700.'],
    ['Số tiền thanh toán ngày 13/2 (trong hạn 15 ngày) là:', ['8.100', '7.857', '7.776', '10.476'], 1, 'Còn nợ 8.100; chiết khấu 3% = 243 → trả 7.857.'],
    ['Theo kê khai thường xuyên, chiết khấu thanh toán 243 ghi:', ['Có Chiết khấu mua hàng', 'Có Hàng tồn kho', 'Có Doanh thu tài chính', 'Nợ Hàng tồn kho'], 1, 'KKTX ghi giảm trực tiếp HTK; KKĐK ghi Có Chiết khấu mua hàng.'],
    ['Theo phương pháp thuần, lô hàng ngày 1/2 được ghi:', ['10.800', '10.476', '11.640', '12.000'], 1, '10.800 × 97% = 10.476.']
  ],
  c9e4: [
    ['HTK cuối tháng 1 (110 đơn vị, FIFO) là:', ['660', '770', '715', '742,5'], 1, 'FIFO: hàng còn lại là lô mua gần nhất: 110 × 7 = 770.'],
    ['Giá vốn hàng bán tháng 1 là:', ['1.925', '2.095', '2.025', '1.855'], 0, '600 + 2.095 − 770 = 1.925.'],
    ['Lợi nhuận gộp tháng 1 là:', ['495', '665', '590', '735'], 1, 'Doanh thu 640 + 1.050 + 900 = 2.590 − 1.925 = 665.'],
    ['Theo KKTX, giá vốn của lần bán ngày 13/1 (120 đơn vị) là:', ['720', '770', '780', '1.050'], 1, '20 × 6 + 100 × 6,5 = 770.'],
    ['Vì sao LN gộp theo FIFO giống nhau giữa KKĐK và KKTX?', ['Vì không có hàng tồn đầu kỳ', 'Vì FIFO luôn xuất lô cũ nhất trước, không phụ thuộc thời điểm tính', 'Vì giá không đổi', 'Vì số lượng mua bằng số lượng bán'], 1, 'Với FIFO, KKĐK và KKTX cho cùng kết quả.']
  ],
  c9e5: [
    ['Số lượng tồn kho cuối tháng 4 là:', ['500', '800', '700', '1.300'], 1, '5.300 − 4.500 = 800 đơn vị.'],
    ['HTK ngày 30/4 theo FIFO là:', ['5.080', '5.375', '5.334', '5.432'], 1, '500 × 6,79 + 300 × 6,60 = 5.375.'],
    ['HTK ngày 30/4 theo bình quân gia quyền cuối kỳ (KKĐK) là:', ['5.080', '5.375', '5.200', '5.334'], 0, '33.655 / 5.300 = 6,35 → 800 × 6,35 = 5.080.'],
    ['Trong thời kỳ lạm phát, phương pháp cho LN thuần cao nhất là:', ['Bình quân gia quyền', 'FIFO', 'Như nhau', 'Thực tế đích danh luôn cao nhất'], 1, 'FIFO đưa lô giá cũ (thấp) vào giá vốn khi giá tăng.']
  ],
  c9e6: [
    ['E8.10: HTK cuối theo thực tế đích danh (400 đv tồn đầu + 1.100 đv mua 5/1) là:', ['13.100', '17.000', '14.895', '12.000'], 0, '400 × 8 + 1.100 × 9 = 13.100.'],
    ['E8.10: HTK cuối theo FIFO là:', ['13.100', '17.000', '15.600', '14.895'], 1, '600 × 12 + 800 × 11 + 100 × 10 = 17.000.'],
    ['E8.10: Đơn giá bình quân gia quyền là khoảng:', ['9,93', '10,00', '9,50', '10,20'], 0, '43.700 / 4.400 = 9,93 → 1.500 × 9,93 = 14.895.'],
    ['E8.11: HTK ngày 31/7 theo FIFO là:', ['3.108', '3.210', '3.150', '2.870'], 1, 'Tồn 700 đv: 500 × 4,58 + 200 × 4,60 = 3.210.'],
    ['E8.11: HTK ngày 31/7 theo bình quân gia quyền là:', ['3.108', '3.210', '3.024', '3.250'], 0, '9.324 / 2.100 = 4,44 → 700 × 4,44 = 3.108.']
  ],
  c9e7: [
    ['HTK cuối kỳ theo FIFO là:', ['220.950', '260.000', '270.000', '230.000'], 1, '7.000 × 30 + 2.000 × 25 = 260.000.'],
    ['Đơn giá bình quân gia quyền là:', ['24,55', '25,00', '24,22', '23,75'], 0, '712.000 / 29.000 = 24,55.'],
    ['Giá vốn hàng bán theo bình quân gia quyền là:', ['452.000', '491.050', '480.000', '508.950'], 1, '712.000 − 9.000 × 24,55 = 491.050.'],
    ['LN trước thuế theo FIFO là:', ['308.950', '348.000', '548.000', '360.000'], 1, '1.000.000 − 452.000 − 200.000 = 348.000.']
  ],
  c9e8: [
    ['Hàng $10.420 mua FOB điểm đi đang đi đường (không có trong kiểm kê) cần:', ['Cộng vào HTK', 'Trừ khỏi HTK', 'Không điều chỉnh', 'Ghi vào chi phí'], 0, 'Quyền sở hữu đã thuộc Werth.'],
    ['Hàng bán cho Bubbey FOB điểm đến (có trong kiểm kê, khách nhận 3/1) thì:', ['Trừ khỏi HTK $7.350', 'HTK giữ nguyên; hủy doanh thu $12.800 đã ghi', 'Cộng thêm $12.800', 'Không điều chỉnh gì'], 1, 'Hàng vẫn thuộc Werth đến khi Bubbey nhận → chưa đủ điều kiện ghi doanh thu.'],
    ['Hàng nhận ký gửi từ Jackel $10.438 (có trong kiểm kê) cần:', ['Giữ nguyên', 'Trừ khỏi HTK', 'Cộng thêm', 'Ghi phải trả'], 1, 'Hàng ký gửi thuộc bên giao.'],
    ['HTK cuối kỳ đúng là:', ['234.890', '231.892', '242.330', '220.372'], 1, '234.890 + 10.420 + 8.540 − 10.438 − 11.520 = 231.892.']
  ],
  c9e9: [
    ['E8.14 (1): HTK cuối, mua hàng và phải trả cùng bị đánh giá thấp. Ảnh hưởng đến LN thuần năm nay:', ['Phóng đại', 'Đánh giá thấp', 'Không ảnh hưởng', 'Không xác định'], 2, 'Mua hàng thấp và HTK cuối thấp cùng số tiền → giá vốn không đổi.'],
    ['E8.14 (2): HTK cuối kỳ bị phóng đại. LN thuần năm sau sẽ:', ['Phóng đại', 'Đánh giá thấp', 'Không ảnh hưởng', 'Bằng năm nay'], 1, 'HTK đầu năm sau phóng đại → giá vốn năm sau cao → LN năm sau thấp (tự điều chỉnh).'],
    ['E8.15: Tỷ số thanh toán hiện hành ban đầu của Dwight AG là:', ['1,95', '2,23', '2,05', '1,80'], 0, '390.000 / 200.000 = 1,95.'],
    ['E8.15: Tỷ số thanh toán hiện hành sau điều chỉnh là:', ['1,95', '2,01', '2,23', '2,17'], 2, 'TSNH = 390.000 + 22.000 − 13.000 + 3.000 = 402.000; NNH = 200.000 − 20.000 = 180.000 → 2,23.'],
    ['E8.15: LN trước thuế thay đổi:', ['Tăng €32.000', 'Tăng €42.000', 'Giảm €13.000', 'Tăng €12.000'], 0, '+22.000 + 20.000 − 13.000 + 3.000 = +32.000.']
  ],
  c10e1: [
    ['Hàng có sẵn để bán theo giá bán lẻ (sau markups và markdowns) là:', ['200.000', '193.000', '190.000', '207.000'], 1, '20.000 + 170.000 + 10.000 − 7.000 = 193.000.'],
    ['HTK cuối kỳ theo giá bán lẻ là:', ['53.000', '46.000', '43.000', '56.000'], 1, '193.000 − 147.000 = 46.000.'],
    ['Tỷ lệ giá gốc/giá bán lẻ theo phương pháp thông thường là:', ['66%', '68,39%', '69,47%', '60%'], 0, 'Tính sau khi cộng markups, trước khi trừ markdowns: 132.000 / 200.000 = 66%.'],
    ['HTK cuối kỳ theo giá gốc là:', ['31.459', '30.360', '31.956', '27.600'], 1, '46.000 × 66% = 30.360.']
  ],
  c10e2: [
    ['HTK bình quân của Inditex là:', ['1.581.297.000', '1.439.153.000', '1.297.009.000', '2.878.306.000'], 1, '(1.297.009.000 + 1.581.297.000) / 2 = 1.439.153.000.'],
    ['Vòng quay HTK là khoảng:', ['11,08 vòng', '4,51 vòng', '4,10 vòng', '5,00 vòng'], 1, 'Giá vốn / HTK bình quân = 6.486.825.000 / 1.439.153.000 ≈ 4,51.'],
    ['Số ngày luân chuyển HTK trung bình là khoảng:', ['33 ngày', '81 ngày', '89 ngày', '73 ngày'], 1, '365 / 4,51 ≈ 81 ngày.'],
    ['Vì sao dùng giá vốn (không dùng doanh thu) khi tính vòng quay HTK?', ['Vì doanh thu không đáng tin', 'Để cùng cơ sở giá gốc với HTK', 'Vì giá vốn luôn lớn hơn', 'Theo quy định thuế'], 1, 'HTK ghi theo giá gốc nên tử số cũng phải theo giá gốc.']
  ],
  c10e3: [
    ['Hàng có sẵn để bán (giá gốc) tháng 5 là:', ['830.000', '818.000', '800.000', '842.000'], 1, '160.000 + 640.000 + 30.000 − 12.000 = 818.000.'],
    ['Doanh thu thuần tháng 5 là:', ['1.000.000', '930.000', '918.000', '1.070.000'], 1, '1.000.000 − 70.000 = 930.000.'],
    ['HTK cuối kỳ nếu tỷ suất LN gộp là 25% doanh thu:', ['120.500', '74.000', '68.000', '143.000'], 0, 'Giá vốn = 930.000 × 75% = 697.500 → 818.000 − 697.500 = 120.500.'],
    ['HTK cuối kỳ nếu LN gộp là 25% giá vốn:', ['120.500', '74.000', '86.000', '50.000'], 1, '25% trên giá vốn = 20% trên doanh thu → giá vốn = 930.000 × 80% = 744.000 → 74.000.']
  ],
  c10e4: [
    ['Hàng có sẵn để bán đến ngày 9/3 là:', ['133.400', '131.000', '128.600', '130.000'], 1, '38.000 + 92.000 + 3.400 − 2.400 = 131.000.'],
    ['Giá bán cao hơn giá vốn 33⅓% → giá vốn hàng bán ước tính là:', ['80.000', '90.000', '96.000', '100.000'], 1, '120.000 / 1⅓ = 90.000.'],
    ['Giá trị hàng hóa bị tiêu hủy (markup 33⅓% trên giá vốn) là:', ['41.000', '30.100', '40.100', '19.200'], 1, '131.000 − 90.000 = 41.000; − 10.900 không hư hại = 30.100.'],
    ['Nếu tỷ suất LN gộp là 33⅓% trên doanh thu, hàng bị tiêu hủy là:', ['30.100', '40.100', '51.000', '29.100'], 1, 'Giá vốn = 80.000 → HTK = 51.000 → 51.000 − 10.900 = 40.100.']
  ],
  c10e5: [
    ['Giá vốn hàng bán ước tính là:', ['455.000', '438.200', '413.000', '187.800'], 1, 'Doanh thu thuần 626.000 × 70% = 438.200.'],
    ['HTK ước tính trước hỏa hoạn là:', ['151.800', '181.800', '135.000', '170.000'], 0, '590.000 − 438.200 = 151.800.'],
    ['Hàng không hư hại (giá bán 21.000) tính theo giá gốc là:', ['21.000', '14.700', '6.300', '15.000'], 1, '21.000 × 70% = 14.700.'],
    ['Thiệt hại hàng hóa do hỏa hoạn là:', ['131.800', '137.100', '115.800', '126.500'], 0, '151.800 − 14.700 − 5.300 (NRV hàng hư hại) = 131.800.']
  ],
  c10e6: [
    ['NRV của mặt hàng A là:', ['56.000', '48.000', '50.000', '64.000'], 1, '56.000 − 8.000 = 48.000.'],
    ['Giá trị HTK theo LCNRV (từng mặt hàng) là:', ['100.000', '96.000', '102.000', '94.000'], 1, 'A 48.000 + B 30.000 + C 18.000 = 96.000.'],
    ['Theo phương pháp lỗ, bút toán ghi giảm giá là:', ['Nợ Giá vốn 4.000 / Có HTK 4.000', 'Nợ Lỗ giảm giá HTK 4.000 / Có Dự phòng giảm giá HTK 4.000', 'Nợ HTK 4.000 / Có Lỗ 4.000', 'Nợ Lỗ 6.000 / Có Dự phòng 6.000'], 1, 'Phương pháp giá vốn ghi thẳng vào giá vốn; phương pháp lỗ dùng tài khoản lỗ và dự phòng.'],
    ['Năm sau NRV của A tăng lên 55.000. Số hoàn nhập tối đa là:', ['7.000', '5.000', '2.000', '0'], 2, 'Không vượt giá gốc 50.000 → chỉ hoàn nhập phần đã ghi giảm 2.000.']
  ],
  c11e1: [
    ['10/1: khách hàng nợ 500 triệu phá sản do khó khăn từ giữa năm 2025. Đây là:', ['Sự kiện cần điều chỉnh', 'Sự kiện không cần điều chỉnh', 'Không phải sự kiện sau kỳ', 'Chỉ thuyết minh'], 0, 'Cung cấp bằng chứng về tình trạng đã tồn tại tại 31/12/2025 → lập dự phòng/xóa nợ.'],
    ['5/2: lũ lụt phá hủy kho hàng 2 tỷ. Đây là:', ['Sự kiện cần điều chỉnh', 'Sự kiện không cần điều chỉnh – thuyết minh bản chất và ảnh hưởng', 'Ghi giảm HTK năm 2025', 'Không cần xử lý'], 1, 'Tình trạng phát sinh sau ngày kết thúc kỳ.'],
    ['20/2: tòa phán quyết bồi thường 800 triệu (đã dự phòng 500 triệu). Xử lý:', ['Chỉ thuyết minh', 'Tăng dự phòng thêm 300 triệu trong BCTC 2025', 'Ghi 800 triệu vào năm 2026', 'Hoàn nhập dự phòng 500 triệu'], 1, 'Vụ kiện đã tồn tại từ 9/2025 → sự kiện cần điều chỉnh.'],
    ['10/3: HĐQT công bố chia cổ tức năm 2025. Xử lý:', ['Ghi nhận nợ phải trả cổ tức tại 31/12/2025', 'Không ghi nhận nợ phải trả tại 31/12; thuyết minh', 'Giảm LN năm 2025', 'Không cần xử lý'], 1, 'Cổ tức công bố sau ngày kết thúc kỳ là sự kiện không cần điều chỉnh.'],
    ['20/3: khoản đầu tư giảm giá mạnh tháng 3. Xử lý đối với BCTC 2025:', ['Sự kiện cần điều chỉnh', 'Ngoài phạm vi IAS 10 vì xảy ra sau ngày BCTC được phê duyệt (15/3)', 'Ghi giảm khoản đầu tư năm 2025', 'Lập dự phòng'], 1, 'IAS 10 chỉ xét sự kiện đến ngày BCTC được phê duyệt phát hành.']
  ],
  c11e2: [
    ['Ngưỡng 10% doanh thu là:', ['700', '500', '1.000', '150'], 0, 'Tổng doanh thu 7.000 × 10% = 700.'],
    ['Ngưỡng 10% lãi (lỗ) là:', ['172', '150', '128', '22'], 1, '10% × max(tổng lãi 1.500; tổng lỗ 220) = 150.'],
    ['Bộ phận B (doanh thu 300, lỗ 220, tài sản 500) có phải báo cáo không?', ['Có – lỗ 220 ≥ ngưỡng 150', 'Không – doanh thu dưới 700', 'Không – tài sản dưới 1.000', 'Chỉ khi chưa đạt 75%'], 0, 'Chỉ cần đạt một trong ba ngưỡng.'],
    ['Các bộ phận phải báo cáo là:', ['A, D', 'A, B, C, D', 'A, C, D', 'A, B, C, D, E'], 1, 'C đạt ngưỡng tài sản (1.200 ≥ 1.000); E, F không đạt ngưỡng nào.'],
    ['Kiểm tra 75%: tỷ lệ doanh thu bên ngoài của các bộ phận báo cáo là:', ['82,9%', '88,6%', '75,0%', '92,9%'], 1, '6.200 / 7.000 = 88,6% ≥ 75% → đạt.']
  ],
  c11e3: [
    ['Công ty Y (vợ Tổng giám đốc X sở hữu 60%) có phải là bên liên quan của X không?', ['Không, vì vợ TGĐ không làm việc ở X', 'Có – thành viên mật thiết trong gia đình nhân sự quản lý chủ chốt kiểm soát Y', 'Chỉ khi giao dịch trên 10 tỷ', 'Chỉ khi Y sở hữu cổ phần X'], 1, 'Cần thuyết minh mối quan hệ, giá trị 5 tỷ, điều khoản giá thấp hơn thị trường 15%, số dư.'],
    ['Khoản cho thành viên HĐQT vay 2 tỷ không lãi suất cần:', ['Không cần thuyết minh vì không có lãi', 'Thuyết minh là giao dịch với nhân sự quản lý chủ chốt: số tiền, điều kiện, số dư, thời hạn', 'Ghi vào chi phí', 'Bù trừ với thù lao'], 1, 'Thành viên HĐQT là nhân sự quản lý chủ chốt.'],
    ['Thù lao ban giám đốc 6 tỷ (1 tỷ là quyền chọn cổ phiếu) được thuyết minh:', ['Một con số tổng 6 tỷ', 'Theo nhóm: lợi ích ngắn hạn 5 tỷ, thanh toán dựa trên cổ phiếu 1 tỷ', 'Không cần thuyết minh', 'Chỉ thuyết minh phần tiền 5 tỷ'], 1, 'IAS 24 yêu cầu thuyết minh thù lao nhân sự quản lý chủ chốt theo từng nhóm lợi ích.']
  ]
};
