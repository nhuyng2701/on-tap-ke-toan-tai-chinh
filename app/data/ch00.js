window.CHAPTERS = window.CHAPTERS || [];
CHAPTERS.push({
  id: 'ch0', num: 0, short: 'Pháp lý KTTC & BCTC Việt Nam',
  title: 'Môi trường pháp lý kế toán tài chính Việt Nam và hệ thống BCTC',
  desc: 'Khung pháp lý (Luật – Nghị định – Chuẩn mực – Chế độ/Thông tư), hệ thống báo cáo tài chính doanh nghiệp Việt Nam và các yếu tố của BCTC theo VAS 01.',
  docs: [
    { type: 'Slide', file: 'Khung pháp lý KTTC Việt Nam.pdf' },
    { type: 'Slide', file: 'Môi trường pháp lý KTTC VN và hệ thống BCTC.pdf' },
    { type: 'Slide', file: 'Hệ thống BCTC Việt Nam.pdf' },
    { type: 'Slide', file: 'Các yếu tố của BCTC.pdf' }
  ],
  theory: [
    { h: 'Khung pháp lý kế toán Việt Nam – 4 cấp độ', html: `
<p>Hệ thống pháp lý điều chỉnh kế toán tài chính ở Việt Nam được tổ chức theo thứ bậc, văn bản cấp dưới phải phù hợp văn bản cấp trên:</p>
<table><tr><th>Cấp</th><th>Văn bản</th><th>Cơ quan ban hành</th><th>Nội dung chính</th></tr>
<tr><td>1</td><td><b>Luật Kế toán</b> số 88/2015/QH13 (hiệu lực 01/01/2017)</td><td>Quốc hội</td><td>Nguyên tắc chung: đối tượng kế toán, chứng từ, sổ, BCTC, kiểm tra, người làm kế toán, hành nghề dịch vụ kế toán, quản lý nhà nước.</td></tr>
<tr><td>2</td><td><b>Nghị định</b> hướng dẫn Luật (vd NĐ 174/2016/NĐ-CP; NĐ 41/2018 về xử phạt)</td><td>Chính phủ</td><td>Quy định chi tiết thi hành Luật, xử phạt vi phạm hành chính trong lĩnh vực kế toán.</td></tr>
<tr><td>3</td><td><b>Chuẩn mực kế toán Việt Nam (VAS)</b> – 26 chuẩn mực, ban hành 2001–2005 theo 5 đợt</td><td>Bộ Tài chính</td><td>Nguyên tắc và phương pháp kế toán cơ bản để ghi sổ và lập BCTC (VAS 01 – Chuẩn mực chung, VAS 02 – Hàng tồn kho, VAS 14 – Doanh thu, VAS 21 – Trình bày BCTC, VAS 24 – LCTT…).</td></tr>
<tr><td>4</td><td><b>Chế độ kế toán / Thông tư hướng dẫn</b> (TT 200/2014/TT-BTC; TT 133/2016/TT-BTC cho DN nhỏ và vừa; TT 99/2025/TT-BTC thay thế TT 200 từ 01/01/2026)</td><td>Bộ Tài chính</td><td>Hệ thống tài khoản, chứng từ, sổ kế toán, mẫu biểu BCTC và phương pháp lập.</td></tr></table>
<div class="note"><b>Hướng hội nhập:</b> Quyết định 345/QĐ-BTC (2020) phê duyệt Đề án áp dụng chuẩn mực BCTC (IFRS) tại Việt Nam: giai đoạn 1 (2022–2025) áp dụng tự nguyện; giai đoạn 2 (sau 2025) áp dụng bắt buộc cho một số nhóm doanh nghiệp, đồng thời xây dựng hệ thống chuẩn mực BCTC Việt Nam (VFRS) trên cơ sở IFRS.</div>
<div class="key">So với IFRS (dựa trên nguyên tắc – principles-based), hệ thống kế toán Việt Nam mang tính quy định chi tiết (rules-based): ngoài chuẩn mực còn có chế độ kế toán quy định tài khoản, mẫu biểu bắt buộc.</div>` },
    { h: 'Luật Kế toán 2015 – các quy định cốt lõi', html: `
<ul>
<li><b>Nhiệm vụ kế toán:</b> thu thập, xử lý thông tin; kiểm tra, giám sát thu chi, nghĩa vụ thu nộp, tài sản; phân tích thông tin, đề xuất giải pháp; cung cấp thông tin theo quy định.</li>
<li><b>Yêu cầu kế toán:</b> phản ánh đầy đủ, kịp thời, rõ ràng, dễ hiểu, chính xác; trung thực, khách quan; liên tục từ khi phát sinh đến khi kết thúc hoạt động; phân loại, sắp xếp theo trình tự, có hệ thống, có thể so sánh.</li>
<li><b>Nguyên tắc kế toán (Điều 6):</b> giá trị tài sản, nợ phải trả được ghi nhận ban đầu theo <i>giá gốc</i>; sau ghi nhận ban đầu, một số loại tài sản/nợ phải trả biến động thường xuyên theo giá thị trường được đánh giá lại theo <i>giá trị hợp lý</i> cuối kỳ; nhất quán phương pháp; thông tin trung thực, khách quan, đầy đủ, kịp thời; công khai BCTC; thận trọng; giá trị hợp lý.</li>
<li><b>Kỳ kế toán:</b> năm (12 tháng; năm dương lịch hoặc năm khác do DN chọn và thông báo), quý, tháng. Kỳ kế toán năm đầu tiên/cuối cùng có thể ngắn hơn hoặc dài hơn nhưng không vượt quá 15 tháng.</li>
<li><b>Đơn vị tiền tệ:</b> Đồng Việt Nam; đơn vị có nghiệp vụ chủ yếu bằng ngoại tệ có thể chọn ngoại tệ làm đơn vị tiền tệ kế toán nhưng BCTC nộp cơ quan nhà nước phải quy đổi sang VND.</li>
<li><b>Chữ viết:</b> tiếng Việt (có thể kèm tiếng nước ngoài).</li>
<li><b>Thời hạn nộp BCTC năm:</b> DN nhà nước – chậm nhất 30 ngày; DN khác (DNTN, công ty hợp danh) 30 ngày; các DN còn lại 90 ngày kể từ ngày kết thúc kỳ kế toán năm.</li>
<li><b>Lưu trữ tài liệu kế toán:</b> tối thiểu 5 năm (chứng từ dùng cho quản lý, điều hành), 10 năm (sổ kế toán, BCTC, chứng từ ghi sổ trực tiếp), vĩnh viễn (tài liệu có tính sử liệu, ý nghĩa quan trọng).</li>
<li><b>Hành vi bị nghiêm cấm:</b> giả mạo, khai man; cố ý cung cấp thông tin sai sự thật; để ngoài sổ kế toán tài sản, nợ phải trả; hủy bỏ tài liệu kế toán trước thời hạn; lập hai hệ thống sổ kế toán…</li></ul>` },
    { h: 'Hệ thống chuẩn mực kế toán Việt Nam (VAS)', html: `
<p>26 chuẩn mực được ban hành theo 5 đợt (QĐ 149/2001, 165/2002, 234/2003, 12/2005, 100/2005). Một số chuẩn mực quan trọng:</p>
<table><tr><th>Số</th><th>Chuẩn mực</th><th>Tương ứng IFRS/IAS</th></tr>
<tr><td>VAS 01</td><td>Chuẩn mực chung</td><td>Conceptual Framework</td></tr>
<tr><td>VAS 02</td><td>Hàng tồn kho</td><td>IAS 2</td></tr>
<tr><td>VAS 03, 04</td><td>TSCĐ hữu hình, TSCĐ vô hình</td><td>IAS 16, IAS 38</td></tr>
<tr><td>VAS 14</td><td>Doanh thu và thu nhập khác</td><td>IAS 18 (IFRS 15 đã thay thế IAS 18)</td></tr>
<tr><td>VAS 15</td><td>Hợp đồng xây dựng</td><td>IAS 11</td></tr>
<tr><td>VAS 21</td><td>Trình bày báo cáo tài chính</td><td>IAS 1</td></tr>
<tr><td>VAS 23</td><td>Các sự kiện phát sinh sau ngày kết thúc kỳ kế toán năm</td><td>IAS 10</td></tr>
<tr><td>VAS 24</td><td>Báo cáo lưu chuyển tiền tệ</td><td>IAS 7</td></tr>
<tr><td>VAS 29</td><td>Thay đổi chính sách kế toán, ước tính kế toán và các sai sót</td><td>IAS 8</td></tr></table>
<div class="note">Khác biệt nổi bật VAS – IFRS: VAS chủ yếu dùng giá gốc, hạn chế giá trị hợp lý; chưa có chuẩn mực về công cụ tài chính đầy đủ (IFRS 9), suy giảm giá trị tài sản (IAS 36), doanh thu từ hợp đồng với khách hàng theo mô hình 5 bước (IFRS 15), thuê tài sản theo IFRS 16…</div>` },
    { h: 'Hệ thống báo cáo tài chính doanh nghiệp Việt Nam', html: `
<p><b>Mục đích:</b> cung cấp thông tin về tình hình tài chính, tình hình kinh doanh và các luồng tiền của doanh nghiệp, đáp ứng yêu cầu quản lý của chủ DN, cơ quan nhà nước và nhu cầu hữu ích của người sử dụng trong việc ra quyết định kinh tế.</p>
<table><tr><th>Mẫu</th><th>Báo cáo</th><th>Thông tin cung cấp</th></tr>
<tr><td>B01-DN</td><td>Bảng cân đối kế toán (TT 99/2025 đổi tên: <i>Báo cáo tình hình tài chính</i>)</td><td>Tài sản, nợ phải trả, vốn chủ sở hữu tại một thời điểm. Tài sản = Nợ phải trả + Vốn chủ sở hữu.</td></tr>
<tr><td>B02-DN</td><td>Báo cáo kết quả hoạt động kinh doanh</td><td>Doanh thu, chi phí, lợi nhuận trong kỳ (hoạt động kinh doanh, tài chính, khác).</td></tr>
<tr><td>B03-DN</td><td>Báo cáo lưu chuyển tiền tệ</td><td>Dòng tiền từ hoạt động kinh doanh, đầu tư, tài chính (phương pháp trực tiếp hoặc gián tiếp).</td></tr>
<tr><td>B09-DN</td><td>Thuyết minh báo cáo tài chính</td><td>Chính sách kế toán, chi tiết các khoản mục, thông tin bổ sung.</td></tr></table>
<ul><li><b>Đối tượng lập:</b> tất cả doanh nghiệp thuộc các ngành, thành phần kinh tế. DN nhỏ và vừa có thể áp dụng TT 133 (mẫu B01a/B01b-DNN…).</li>
<li><b>Kỳ lập:</b> BCTC năm (bắt buộc), BCTC giữa niên độ (quý/bán niên – dạng đầy đủ hoặc tóm lược; bắt buộc với DN nhà nước, DN niêm yết).</li>
<li><b>BCTC hợp nhất:</b> công ty mẹ lập cho cả tập đoàn; <b>BCTC tổng hợp:</b> đơn vị cấp trên có đơn vị kế toán trực thuộc.</li>
<li><b>Yêu cầu lập và trình bày (VAS 21):</b> trung thực và hợp lý; lựa chọn và áp dụng chính sách kế toán phù hợp; các nguyên tắc hoạt động liên tục, cơ sở dồn tích, nhất quán, trọng yếu và tập hợp, bù trừ (không được bù trừ trừ khi chuẩn mực cho phép), có thể so sánh.</li></ul>` },
    { h: 'Các yếu tố của báo cáo tài chính (VAS 01)', html: `
<h4>Nhóm phản ánh tình hình tài chính</h4>
<ul><li><b>Tài sản:</b> nguồn lực do doanh nghiệp <i>kiểm soát</i> và có thể thu được <i>lợi ích kinh tế trong tương lai</i>. Ghi nhận khi DN có khả năng chắc chắn thu được lợi ích kinh tế và giá trị được xác định đáng tin cậy.</li>
<li><b>Nợ phải trả:</b> nghĩa vụ hiện tại của DN phát sinh từ các giao dịch, sự kiện đã qua mà DN phải thanh toán từ các nguồn lực của mình.</li>
<li><b>Vốn chủ sở hữu:</b> giá trị vốn của DN = Tài sản − Nợ phải trả (vốn góp, thặng dư vốn cổ phần, lợi nhuận chưa phân phối, các quỹ, chênh lệch đánh giá lại…).</li></ul>
<h4>Nhóm phản ánh tình hình kinh doanh</h4>
<ul><li><b>Doanh thu và thu nhập khác:</b> tổng giá trị các lợi ích kinh tế DN thu được trong kỳ từ hoạt động SXKD thông thường và hoạt động khác, góp phần làm <i>tăng vốn chủ sở hữu</i>, <u>không bao gồm</u> khoản góp vốn của cổ đông.</li>
<li><b>Chi phí:</b> tổng giá trị các khoản làm giảm lợi ích kinh tế trong kỳ dưới hình thức các khoản tiền chi ra, khấu trừ tài sản hoặc phát sinh nợ dẫn đến <i>giảm vốn chủ sở hữu</i>, <u>không bao gồm</u> khoản phân phối cho cổ đông.</li></ul>
<h4>7 nguyên tắc kế toán cơ bản (VAS 01)</h4>
<ol><li><b>Cơ sở dồn tích</b> – ghi sổ vào thời điểm phát sinh, không căn cứ thời điểm thu/chi tiền.</li>
<li><b>Hoạt động liên tục</b> – giả định DN tiếp tục hoạt động trong tương lai gần.</li>
<li><b>Giá gốc</b> – tài sản ghi nhận theo số tiền đã trả/phải trả hoặc giá trị hợp lý tại thời điểm ghi nhận.</li>
<li><b>Phù hợp</b> – ghi nhận doanh thu và chi phí tương ứng.</li>
<li><b>Nhất quán</b> – chính sách, phương pháp áp dụng thống nhất ít nhất trong một kỳ kế toán năm.</li>
<li><b>Thận trọng</b> – lập dự phòng không quá lớn; không đánh giá cao hơn tài sản/thu nhập; không đánh giá thấp hơn nợ/chi phí; doanh thu ghi khi có bằng chứng chắc chắn, chi phí ghi khi có bằng chứng về khả năng phát sinh.</li>
<li><b>Trọng yếu</b> – thông tin trọng yếu nếu thiếu/sai có thể làm sai lệch đáng kể BCTC, ảnh hưởng quyết định của người sử dụng.</li></ol>
<h4>6 yêu cầu cơ bản đối với kế toán</h4>
<p>Trung thực – Khách quan – Đầy đủ – Kịp thời – Dễ hiểu – Có thể so sánh.</p>` },
    { h: 'So sánh nhanh: BCTC theo IFRS và theo Việt Nam', html: `
<table><tr><th>Khía cạnh</th><th>IFRS (IAS 1)</th><th>Việt Nam (VAS 21, TT 200)</th></tr>
<tr><td>Bộ BCTC</td><td>BC tình hình tài chính; BC lãi lỗ và thu nhập toàn diện khác; BC thay đổi vốn chủ sở hữu; BC lưu chuyển tiền tệ; Thuyết minh; (BC tình hình tài chính đầu kỳ so sánh khi điều chỉnh hồi tố)</td><td>B01, B02, B03, B09 – không có báo cáo thay đổi VCSH riêng (trình bày trong thuyết minh)</td></tr>
<tr><td>Thu nhập toàn diện khác (OCI)</td><td>Có</td><td>Không có khái niệm OCI</td></tr>
<tr><td>Mẫu biểu</td><td>Linh hoạt, tối thiểu các khoản mục</td><td>Mẫu biểu, mã số chỉ tiêu quy định sẵn</td></tr>
<tr><td>Phân loại chi phí</td><td>Theo chức năng hoặc theo bản chất</td><td>Theo chức năng trên B02; theo yếu tố trong thuyết minh</td></tr>
<tr><td>Định giá</td><td>Giá gốc và giá trị hợp lý</td><td>Chủ yếu giá gốc</td></tr></table>` }
  ],
  quiz: [
    { q: 'Văn bản pháp lý có hiệu lực cao nhất trong lĩnh vực kế toán ở Việt Nam là:', o: ['Chuẩn mực kế toán Việt Nam', 'Luật Kế toán', 'Thông tư 200/2014/TT-BTC', 'Nghị định 174/2016/NĐ-CP'], a: 1, e: 'Luật Kế toán do Quốc hội ban hành, là văn bản cao nhất; Nghị định, chuẩn mực, thông tư phải phù hợp với Luật.' },
    { q: 'Hệ thống chuẩn mực kế toán Việt Nam (VAS) hiện hành gồm bao nhiêu chuẩn mực?', o: ['16', '26', '41', '38'], a: 1, e: 'Bộ Tài chính ban hành 26 chuẩn mực kế toán Việt Nam theo 5 đợt từ 2001 đến 2005.' },
    { q: 'Cơ quan ban hành chuẩn mực kế toán Việt Nam là:', o: ['Quốc hội', 'Chính phủ', 'Bộ Tài chính', 'Hội Kế toán và Kiểm toán Việt Nam'], a: 2, e: 'Chuẩn mực kế toán và chế độ kế toán do Bộ Tài chính ban hành.' },
    { q: 'Theo VAS 01, yếu tố nào sau đây KHÔNG thuộc nhóm phản ánh tình hình tài chính?', o: ['Tài sản', 'Nợ phải trả', 'Vốn chủ sở hữu', 'Doanh thu'], a: 3, e: 'Doanh thu (và chi phí) phản ánh tình hình kinh doanh; tài sản, nợ phải trả, vốn chủ sở hữu phản ánh tình hình tài chính.' },
    { q: 'Khoản góp vốn của cổ đông làm tăng vốn chủ sở hữu có được ghi nhận là doanh thu không?', o: ['Có, vì làm tăng lợi ích kinh tế', 'Không, theo định nghĩa doanh thu loại trừ khoản góp vốn của cổ đông', 'Có, nếu góp bằng tiền', 'Chỉ khi góp vốn vượt mệnh giá'], a: 1, e: 'VAS 01: doanh thu làm tăng vốn chủ sở hữu nhưng không bao gồm khoản góp vốn của cổ đông hoặc chủ sở hữu.' },
    { q: 'Nguyên tắc "doanh thu chỉ được ghi nhận khi có bằng chứng chắc chắn về khả năng thu được lợi ích kinh tế, còn chi phí phải được ghi nhận khi có bằng chứng về khả năng phát sinh" là nội dung của nguyên tắc:', o: ['Phù hợp', 'Thận trọng', 'Nhất quán', 'Cơ sở dồn tích'], a: 1, e: 'Đây là một trong các yêu cầu của nguyên tắc thận trọng theo VAS 01.' },
    { q: 'Mẫu B03-DN là:', o: ['Bảng cân đối kế toán', 'Báo cáo kết quả hoạt động kinh doanh', 'Báo cáo lưu chuyển tiền tệ', 'Thuyết minh báo cáo tài chính'], a: 2, e: 'B01 – BCĐKT; B02 – BCKQHĐKD; B03 – BCLCTT; B09 – Thuyết minh BCTC.' },
    { q: 'Theo Luật Kế toán 2015, kỳ kế toán năm đầu tiên hoặc năm cuối cùng có thể ngắn hơn hoặc dài hơn 12 tháng nhưng không vượt quá:', o: ['13 tháng', '15 tháng', '18 tháng', '24 tháng'], a: 1, e: 'Kỳ kế toán năm đầu tiên/cuối cùng tối đa không quá 15 tháng.' },
    { q: 'Sổ kế toán và báo cáo tài chính năm phải lưu trữ tối thiểu:', o: ['5 năm', '10 năm', '15 năm', 'Vĩnh viễn'], a: 1, e: 'Tài liệu dùng trực tiếp ghi sổ, sổ kế toán và BCTC năm lưu trữ tối thiểu 10 năm.' },
    { q: 'Điểm khác biệt nổi bật giữa BCTC theo Việt Nam (TT 200) và IFRS là:', o: ['Việt Nam không lập Báo cáo lưu chuyển tiền tệ', 'Việt Nam không có khái niệm Thu nhập toàn diện khác (OCI)', 'IFRS không yêu cầu thuyết minh', 'IFRS bắt buộc theo mẫu biểu có mã số chỉ tiêu'], a: 1, e: 'BCTC Việt Nam chưa có OCI; IFRS có Báo cáo lãi lỗ và thu nhập toàn diện khác.' },
    { q: 'Theo VAS 01, chính sách và phương pháp kế toán doanh nghiệp đã chọn phải được áp dụng thống nhất ít nhất trong một kỳ kế toán năm. Đây là nguyên tắc:', o: ['Nhất quán', 'Trọng yếu', 'Hoạt động liên tục', 'Giá gốc'], a: 0, e: 'Nguyên tắc nhất quán; nếu thay đổi phải giải trình lý do và ảnh hưởng trong thuyết minh.' },
    { q: 'Thông tư hướng dẫn chế độ kế toán cho doanh nghiệp nhỏ và vừa là:', o: ['TT 200/2014/TT-BTC', 'TT 133/2016/TT-BTC', 'TT 202/2014/TT-BTC', 'TT 210/2009/TT-BTC'], a: 1, e: 'TT 133/2016/TT-BTC hướng dẫn chế độ kế toán doanh nghiệp nhỏ và vừa; TT 202 hướng dẫn lập BCTC hợp nhất.' },
    { q: 'Đề án áp dụng IFRS tại Việt Nam (QĐ 345/QĐ-BTC) quy định giai đoạn 2022–2025 là giai đoạn:', o: ['Áp dụng bắt buộc cho mọi doanh nghiệp', 'Áp dụng tự nguyện', 'Cấm áp dụng IFRS', 'Chỉ áp dụng cho ngân hàng'], a: 1, e: 'Giai đoạn 1 (2022–2025): áp dụng tự nguyện; giai đoạn 2 (sau 2025): bắt buộc với một số nhóm doanh nghiệp.' },
    { q: 'Hệ thống kế toán Việt Nam được đánh giá là mang tính:', o: ['Dựa trên nguyên tắc (principles-based) hoàn toàn như IFRS', 'Quy định chi tiết (rules-based), có chế độ kế toán bắt buộc về tài khoản và mẫu biểu', 'Không có quy định pháp lý', 'Do doanh nghiệp tự xây dựng'], a: 1, e: 'Ngoài chuẩn mực, Việt Nam ban hành chế độ kế toán quy định hệ thống tài khoản, chứng từ, sổ sách, mẫu BCTC.' },
    { q: 'Theo VAS 21, các khoản mục tài sản và nợ phải trả trên BCTC:', o: ['Luôn được bù trừ để trình bày gọn', 'Không được bù trừ, trừ khi một chuẩn mực khác quy định hoặc cho phép', 'Được bù trừ nếu cùng một đối tượng', 'Bù trừ theo lựa chọn của kế toán trưởng'], a: 1, e: 'Nguyên tắc bù trừ: không được bù trừ tài sản với nợ phải trả, doanh thu với chi phí, trừ khi chuẩn mực cho phép.' },
    { q: 'Nguyên tắc "cơ sở dồn tích" yêu cầu:', o: ['Ghi nhận nghiệp vụ khi thực thu, thực chi tiền', 'Ghi sổ vào thời điểm phát sinh nghiệp vụ, không căn cứ vào thời điểm thực tế thu hoặc chi tiền', 'Chỉ ghi nhận khi có hóa đơn', 'Cộng dồn chi phí đến cuối năm mới ghi sổ'], a: 1, e: 'Mọi nghiệp vụ liên quan tài sản, nợ, VCSH, doanh thu, chi phí phải ghi sổ vào thời điểm phát sinh.' }
  ],
  exercises: [
    { id: 'c0e1', tag: 'Lý thuyết', title: 'Khung pháp lý kế toán Việt Nam', q: '<p>Trình bày cấu trúc khung pháp lý kế toán tài chính Việt Nam theo các cấp văn bản. Cho ví dụ cụ thể mỗi cấp và nêu mối quan hệ giữa chuẩn mực kế toán và chế độ kế toán.</p>',
      sol: '<ul><li>Cấp 1 – Luật Kế toán 88/2015/QH13 (Quốc hội).</li><li>Cấp 2 – Nghị định hướng dẫn (NĐ 174/2016; NĐ 41/2018 xử phạt) – Chính phủ.</li><li>Cấp 3 – 26 chuẩn mực kế toán VN (Bộ Tài chính, 2001–2005) và thông tư hướng dẫn chuẩn mực.</li><li>Cấp 4 – Chế độ kế toán: TT 200/2014 (nay TT 99/2025), TT 133/2016 cho DNNVV.</li><li>Quan hệ: chuẩn mực quy định nguyên tắc, phương pháp ghi nhận, đo lường, trình bày; chế độ kế toán cụ thể hóa chuẩn mực thành hệ thống tài khoản, chứng từ, sổ, mẫu BCTC. Văn bản cấp dưới phải phù hợp cấp trên.</li></ul>' },
    { id: 'c0e2', tag: 'Lý thuyết', title: 'Các yếu tố của BCTC', q: '<p>Nêu định nghĩa và điều kiện ghi nhận của tài sản và nợ phải trả theo VAS 01. Giải thích vì sao một khoản tiền góp vốn của cổ đông không được ghi nhận là doanh thu.</p>',
      sol: '<ul><li>Tài sản: nguồn lực DN kiểm soát và có thể thu được lợi ích kinh tế trong tương lai; ghi nhận khi chắc chắn thu được lợi ích và giá trị xác định đáng tin cậy.</li><li>Nợ phải trả: nghĩa vụ hiện tại phát sinh từ giao dịch, sự kiện đã qua, DN phải thanh toán bằng nguồn lực của mình; ghi nhận khi chắc chắn DN phải dùng nguồn lực để thanh toán và khoản nợ xác định đáng tin cậy.</li><li>Doanh thu là lợi ích kinh tế thu được từ hoạt động SXKD và hoạt động khác làm tăng VCSH, theo định nghĩa loại trừ phần góp vốn của chủ sở hữu – đây là giao dịch với chủ sở hữu, không phải kết quả hoạt động.</li></ul>' },
    { id: 'c0e3', tag: 'Tình huống', title: 'Vận dụng nguyên tắc kế toán VAS 01', q: '<p>Công ty A mua lô hàng 500 triệu đồng; cuối năm giá thị trường lô hàng tăng lên 560 triệu. Kế toán muốn ghi tăng hàng tồn kho 60 triệu và ghi nhận thu nhập. Đồng thời công ty chưa trả tiền điện tháng 12 (15 triệu) nên kế toán chưa ghi chi phí. Hãy nhận xét theo các nguyên tắc kế toán của VAS 01.</p>',
      sol: '<ul><li>Hàng tồn kho phải ghi theo <b>giá gốc</b> (VAS 01, VAS 02); không ghi nhận phần tăng giá 60 triệu – vi phạm nguyên tắc giá gốc và thận trọng (không ghi nhận thu nhập chưa chắc chắn).</li><li>Chi phí điện tháng 12 đã phát sinh: theo <b>cơ sở dồn tích</b> và <b>phù hợp</b> phải ghi Nợ Chi phí 15 triệu / Có Phải trả người bán 15 triệu trong năm, dù chưa trả tiền.</li></ul>' }
  ]
});
