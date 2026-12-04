CHAPTERS.push({
  id: 'ch11', num: 11, short: 'Công bố thông tin',
  title: 'Trình bày và công bố thông tin trên báo cáo tài chính',
  desc: 'Nguyên tắc công bố đầy đủ, thuyết minh BCTC, bên liên quan, sự kiện sau ngày kết thúc kỳ kế toán, báo cáo bộ phận, báo cáo giữa niên độ, báo cáo kiểm toán, bình luận của ban điều hành và gian lận BCTC.',
  docs: [
    { type: 'Slide', file: '11-slides VN CONG BO THONG TIN.pdf' },
    { type: 'Giáo trình', file: 'ch24 textbook Kieso.pdf' }
  ],
  theory: [
    { h: 'Nguyên tắc công bố đầy đủ (full disclosure)', html: `
<p>Doanh nghiệp phải cung cấp mọi thông tin đủ quan trọng có thể ảnh hưởng đến xét đoán và quyết định của người sử dụng có hiểu biết – cân đối giữa lợi ích và chi phí cung cấp thông tin.</p>
<ul><li><b>Các kênh cung cấp thông tin:</b> BCTC chính (BCTHTC, BCKQHĐ, BC LCTT, BC thay đổi VCSH), thuyết minh BCTC, thông tin bổ sung (supplementary), các phương tiện khác (báo cáo thường niên, bình luận của ban điều hành, thông cáo báo chí, website).</li>
<li><b>Xu hướng tăng yêu cầu công bố:</b> nghiệp vụ kinh doanh ngày càng phức tạp, nhu cầu thông tin kịp thời, công cụ kiểm soát và phân tích của nhà đầu tư.</li>
<li><b>Vấn đề “quá tải thông tin” (disclosure overload):</b> IASB khuyến khích áp dụng trọng yếu để tránh thuyết minh rập khuôn.</li></ul>` },
    { h: 'Thuyết minh báo cáo tài chính', html: `
<ul><li><b>Chính sách kế toán</b> (IAS 1, IAS 8): cơ sở đo lường, phương pháp tính giá HTK, khấu hao, ghi nhận doanh thu, hợp nhất… thường trình bày đầu tiên.</li>
<li><b>Thuyết minh chung:</b> HTK, TSCĐ, nợ vay, nghĩa vụ hợp đồng, lương hưu, thuê tài sản, thay đổi chính sách và ước tính kế toán, nợ tiềm tàng và dự phòng, rủi ro tập trung, vốn chủ sở hữu.</li>
<li><b>Ước tính và xét đoán trọng yếu</b>: nguồn chính tạo nên sự không chắc chắn của ước tính.</li>
<li><b>Hoạt động liên tục:</b> thuyết minh nếu có nghi ngờ đáng kể.</li></ul>
<div class="note">Ở Việt Nam: Thuyết minh BCTC mẫu B09-DN (TT 200/2014/TT-BTC) và VAS 21 “Trình bày BCTC”.</div>` },
    { h: 'Giao dịch với các bên liên quan', html: `
<p>IAS 24 / VAS 26. Bên liên quan gồm: công ty mẹ, con, liên doanh, liên kết; nhân sự quản lý chủ chốt và thành viên mật thiết trong gia đình họ; quỹ hưu trí của nhân viên…</p>
<ul><li>Giao dịch có thể không diễn ra theo điều kiện thương mại thông thường (arm's-length) → ảnh hưởng đến tình hình tài chính và kết quả.</li>
<li>Phải thuyết minh: bản chất mối quan hệ, loại giao dịch, giá trị, số dư, điều khoản, đảm bảo, dự phòng nợ khó đòi; <b>thù lao nhân sự quản lý chủ chốt</b> (ngắn hạn, sau nghỉ việc, cổ phiếu…); quan hệ công ty mẹ – con phải thuyết minh kể cả khi không có giao dịch.</li></ul>` },
    { h: 'Sự kiện sau ngày kết thúc kỳ kế toán', html: `
<p>IAS 10 / VAS 23: sự kiện phát sinh từ ngày kết thúc kỳ kế toán đến ngày BCTC được <b>phê duyệt phát hành</b>.</p>
<table><tr><th>Loại</th><th>Đặc điểm</th><th>Xử lý</th><th>Ví dụ</th></tr>
<tr><td><b>Sự kiện cần điều chỉnh</b></td><td>Cung cấp thêm bằng chứng về điều kiện <u>đã tồn tại</u> tại ngày kết thúc kỳ</td><td>Điều chỉnh số liệu BCTC</td><td>Phán quyết tòa án về vụ kiện có từ trước; khách hàng phá sản (nợ khó đòi đã suy giảm từ trước); bán HTK dưới giá gốc cho thấy NRV; phát hiện gian lận/sai sót</td></tr>
<tr><td><b>Sự kiện không cần điều chỉnh</b></td><td>Điều kiện <u>phát sinh sau</u> ngày kết thúc kỳ</td><td>Thuyết minh nếu trọng yếu</td><td>Hỏa hoạn, lũ lụt phá hủy tài sản; mua công ty lớn; phát hành cổ phiếu, trái phiếu; giảm giá thị trường của khoản đầu tư; công bố tái cơ cấu</td></tr></table>
<div class="key">Cổ tức công bố sau ngày kết thúc kỳ <b>không</b> ghi nhận là nợ phải trả tại ngày kết thúc kỳ – chỉ thuyết minh. Nếu sự kiện sau cho thấy giả định hoạt động liên tục không còn phù hợp → không lập BCTC trên cơ sở hoạt động liên tục.</div>` },
    { h: 'Báo cáo bộ phận (IFRS 8 / VAS 28)', html: `
<p>Cách tiếp cận <b>quản trị (management approach)</b>: bộ phận hoạt động là thành phần mà người ra quyết định hoạt động cao nhất (CODM) xem xét kết quả định kỳ để phân bổ nguồn lực.</p>
<p>Một bộ phận phải báo cáo nếu thỏa <b>một trong ba ngưỡng 10%</b>:</p>
<ol><li>Doanh thu (bên ngoài + nội bộ) ≥ 10% tổng doanh thu của các bộ phận;</li>
<li>Giá trị tuyệt đối lãi (lỗ) ≥ 10% của giá trị lớn hơn giữa tổng lãi của các bộ phận có lãi và tổng lỗ của các bộ phận lỗ;</li>
<li>Tài sản ≥ 10% tổng tài sản của các bộ phận.</li></ol>
<div class="formula">Kiểm tra 75%: tổng doanh thu bên ngoài của các bộ phận được báo cáo ≥ 75% doanh thu bên ngoài của DN
Gợi ý thực tế: số bộ phận báo cáo thường không vượt quá 10</div>
<p>Thông tin công bố: lãi/lỗ, tài sản, (nợ phải trả), doanh thu bên ngoài và nội bộ, lãi vay, khấu hao, thuế; đối chiếu với tổng DN; thông tin theo khu vực địa lý, sản phẩm và khách hàng lớn (≥ 10% doanh thu).</p>` },
    { h: 'Báo cáo tài chính giữa niên độ (IAS 34 / VAS 27)', html: `
<ul><li><b>Quan điểm riêng biệt (discrete):</b> mỗi kỳ giữa niên độ như một kỳ kế toán độc lập – <b>IFRS áp dụng</b>.</li>
<li><b>Quan điểm tích hợp (integral):</b> kỳ giữa niên độ là một phần của năm, cho phép dồn tích/phân bổ chi phí trong năm (US GAAP một phần).</li>
<li>Ngoại lệ theo IAS 34: <b>thuế TNDN</b> ước tính theo thuế suất hiệu lực bình quân dự kiến của cả năm; chi phí phát sinh không đều chỉ dồn tích/hoãn lại nếu cuối năm cũng được làm như vậy.</li>
<li>Nội dung tối thiểu: BCTHTC, BCKQHĐ, BC thay đổi VCSH, BC LCTT dạng tóm lược và thuyết minh chọn lọc; EPS cơ bản và suy giảm.</li>
<li>Khó khăn: mùa vụ, khoản mục bất thường, thay đổi chính sách kế toán, EPS, HTK (sử dụng phương pháp LN gộp).</li></ul>` },
    { h: 'Báo cáo kiểm toán, bình luận của ban điều hành, gian lận', html: `
<table><tr><th>Loại ý kiến kiểm toán</th><th>Khi nào</th></tr>
<tr><td>Chấp nhận toàn phần (unmodified)</td><td>BCTC trình bày trung thực, hợp lý trên các khía cạnh trọng yếu</td></tr>
<tr><td>Ngoại trừ (qualified)</td><td>Sai sót hoặc giới hạn phạm vi trọng yếu nhưng không lan tỏa</td></tr>
<tr><td>Trái ngược (adverse)</td><td>Sai sót trọng yếu và lan tỏa</td></tr>
<tr><td>Từ chối đưa ra ý kiến (disclaimer)</td><td>Không thu thập được đầy đủ bằng chứng, ảnh hưởng có thể trọng yếu và lan tỏa</td></tr></table>
<p>Báo cáo kiểm toán còn có đoạn <b>vấn đề kiểm toán trọng yếu (KAM)</b>, đoạn nhấn mạnh, và nhận xét về hoạt động liên tục.</p>
<ul><li><b>Bình luận của ban điều hành (Management Commentary / MD&amp;A):</b> bản chất kinh doanh, mục tiêu và chiến lược, nguồn lực, rủi ro và các mối quan hệ, kết quả và triển vọng, thước đo hiệu quả.</li>
<li><b>Gian lận BCTC:</b> “tam giác gian lận” – áp lực/động cơ, cơ hội, thái độ biện minh; các thủ đoạn: ghi nhận doanh thu sớm/khống, vốn hóa chi phí, che giấu nợ phải trả. Biện pháp: kiểm soát nội bộ, ủy ban kiểm toán độc lập, kiểm toán viên độc lập.</li>
<li><b>Báo cáo giá trị hợp lý (IFRS 13):</b> thuyết minh thứ bậc 3 cấp (Level 1, 2, 3), đặc biệt đối chiếu số dư Level 3.</li></ul>` }
  ],
  quiz: [
    { q: 'Nguyên tắc công bố đầy đủ yêu cầu doanh nghiệp:', o: ['Công bố mọi thông tin không giới hạn', 'Công bố thông tin đủ quan trọng ảnh hưởng tới quyết định của người sử dụng có hiểu biết', 'Chỉ công bố số liệu trên BCTC chính', 'Chỉ công bố theo yêu cầu cơ quan thuế'], a: 1, e: 'Cân nhắc trọng yếu và chi phí – lợi ích.' },
    { q: 'Phần nào trong thuyết minh BCTC thường được trình bày đầu tiên?', o: ['Nợ tiềm tàng', 'Tóm tắt chính sách kế toán quan trọng', 'Báo cáo bộ phận', 'Sự kiện sau ngày kết thúc kỳ'], a: 1, e: 'Chính sách kế toán giúp người đọc hiểu các con số.' },
    { q: 'Sau ngày 31/12 nhưng trước khi phát hành BCTC, tòa án phán quyết DN phải bồi thường cho vụ kiện phát sinh năm trước. Đây là:', o: ['Sự kiện không cần điều chỉnh', 'Sự kiện cần điều chỉnh', 'Không phải sự kiện sau ngày kết thúc kỳ', 'Chỉ cần thông tin bổ sung'], a: 1, e: 'Điều kiện (vụ kiện) đã tồn tại tại ngày kết thúc kỳ.' },
    { q: 'Hỏa hoạn phá hủy nhà máy vào tháng 2 năm sau (trước ngày phát hành BCTC). Xử lý:', o: ['Điều chỉnh BCTC năm trước', 'Thuyết minh là sự kiện không cần điều chỉnh', 'Không cần làm gì', 'Ghi dự phòng tại 31/12'], a: 1, e: 'Điều kiện phát sinh sau ngày kết thúc kỳ.' },
    { q: 'Khách hàng lớn phá sản sau ngày kết thúc kỳ do tình hình tài chính đã xấu đi trong nhiều năm. Đây là:', o: ['Sự kiện cần điều chỉnh', 'Sự kiện không cần điều chỉnh', 'Thay đổi ước tính kỳ sau', 'Sai sót kỳ trước'], a: 0, e: 'Bằng chứng về khả năng thu hồi đã suy giảm tại ngày kết thúc kỳ.' },
    { q: 'Cổ tức được công bố sau ngày kết thúc kỳ kế toán:', o: ['Ghi nhận nợ phải trả tại ngày kết thúc kỳ', 'Không ghi nhận nợ phải trả, chỉ thuyết minh', 'Ghi giảm LN kỳ trước', 'Ghi vào OCI'], a: 1, e: 'IAS 10: chưa có nghĩa vụ hiện tại tại ngày kết thúc kỳ.' },
    { q: 'Thời điểm kết thúc của “sự kiện sau ngày kết thúc kỳ kế toán” theo IAS 10 là:', o: ['Ngày nộp thuế', 'Ngày BCTC được phê duyệt phát hành', 'Ngày đại hội cổ đông', 'Ngày 31/3 năm sau'], a: 1, e: 'Authorization for issue.' },
    { q: 'IFRS 8 xác định bộ phận hoạt động theo cách tiếp cận:', o: ['Rủi ro và lợi ích', 'Quản trị (management approach)', 'Pháp lý', 'Địa lý bắt buộc'], a: 1, e: 'Dựa trên thông tin mà CODM sử dụng.' },
    { q: 'Ngưỡng định lượng để một bộ phận phải báo cáo là:', o: ['5%', '10%', '20%', '25%'], a: 1, e: '10% doanh thu, lãi/lỗ hoặc tài sản.' },
    { q: 'Kiểm tra 75% trong báo cáo bộ phận nghĩa là:', o: ['Bộ phận báo cáo chiếm ≥ 75% tổng tài sản', 'Doanh thu bên ngoài của các bộ phận báo cáo ≥ 75% doanh thu bên ngoài của DN', 'Lãi các bộ phận ≥ 75% tổng lãi', 'Mỗi bộ phận chiếm ≥ 75%'], a: 1, e: 'Nếu chưa đạt, phải bổ sung bộ phận báo cáo.' },
    { q: 'Các bộ phận có lãi: A 90, B 10, C 20; bộ phận lỗ: D (40). Ngưỡng 10% về lãi/lỗ là:', o: ['4', '12', '8', '16'], a: 1, e: 'Tổng lãi 120 > tổng lỗ 40 → 10% × 120 = 12. B (10) không đạt; D (|40|) đạt.' },
    { q: 'Khách hàng lớn phải được thuyết minh khi doanh thu từ khách hàng đó chiếm tối thiểu:', o: ['5%', '10%', '15%', '20%'], a: 1, e: 'IFRS 8: 10% doanh thu của DN.' },
    { q: 'IAS 34 về báo cáo giữa niên độ áp dụng quan điểm:', o: ['Tích hợp (integral)', 'Riêng biệt (discrete)', 'Kết hợp theo lựa chọn', 'Dòng tiền'], a: 1, e: 'Mỗi kỳ giữa niên độ là kỳ kế toán độc lập (có ngoại lệ thuế TNDN).' },
    { q: 'Chi phí thuế TNDN trong BCTC giữa niên độ theo IAS 34 được tính:', o: ['Theo thuế suất kỳ trước', 'Theo thuế suất hiệu lực bình quân ước tính cả năm', 'Không ghi nhận đến cuối năm', 'Theo số đã nộp'], a: 1, e: 'Ngoại lệ của quan điểm riêng biệt.' },
    { q: 'Thù lao của nhân sự quản lý chủ chốt phải được thuyết minh theo chuẩn mực:', o: ['IAS 10', 'IAS 24 – Bên liên quan', 'IFRS 8', 'IAS 34'], a: 1, e: 'Related party disclosures.' },
    { q: 'Quan hệ giữa công ty mẹ và công ty con:', o: ['Chỉ thuyết minh khi có giao dịch', 'Phải thuyết minh kể cả khi không có giao dịch', 'Không cần thuyết minh', 'Chỉ thuyết minh trong BCTC hợp nhất'], a: 1, e: 'IAS 24.13.' },
    { q: 'Kiểm toán viên kết luận có sai sót trọng yếu và lan tỏa trên BCTC. Ý kiến kiểm toán là:', o: ['Chấp nhận toàn phần', 'Ngoại trừ', 'Trái ngược', 'Từ chối'], a: 2, e: 'Adverse opinion.' },
    { q: 'Không thu thập được bằng chứng đầy đủ, ảnh hưởng có thể trọng yếu và lan tỏa → ý kiến:', o: ['Ngoại trừ', 'Trái ngược', 'Từ chối đưa ra ý kiến', 'Chấp nhận toàn phần có đoạn nhấn mạnh'], a: 2, e: 'Disclaimer of opinion.' },
    { q: '“Tam giác gian lận” gồm:', o: ['Áp lực, cơ hội, biện minh', 'Doanh thu, chi phí, lợi nhuận', 'Kiểm toán, kiểm soát, quản trị', 'Rủi ro, kiểm soát, giám sát'], a: 0, e: 'Pressure – opportunity – rationalization.' },
    { q: 'Chuẩn mực Việt Nam về sự kiện phát sinh sau ngày kết thúc kỳ kế toán năm là:', o: ['VAS 21', 'VAS 23', 'VAS 26', 'VAS 28'], a: 1, e: 'VAS 23; VAS 26 – bên liên quan; VAS 28 – báo cáo bộ phận; VAS 27 – BCTC giữa niên độ.' }
  ],
  exercises: [
    { id: 'c11e1', tag: 'Tự luyện', title: 'Phân loại sự kiện sau ngày kết thúc kỳ kế toán', q: '<p>Kỳ kế toán kết thúc 31/12/2025, BCTC được phê duyệt phát hành 15/3/2026. Với từng sự kiện, cho biết là sự kiện <b>cần điều chỉnh</b> hay <b>không cần điều chỉnh</b> và cách xử lý:</p><ol><li>10/1: khách hàng nợ 500 triệu tuyên bố phá sản do khó khăn kéo dài từ giữa năm 2025.</li><li>5/2: lũ lụt phá hủy kho hàng trị giá 2 tỷ.</li><li>20/2: tòa án phán quyết DN phải bồi thường 800 triệu cho vụ kiện khởi kiện tháng 9/2025 (DN đã lập dự phòng 500 triệu).</li><li>1/3: DN phát hành thêm 1 triệu cổ phiếu.</li><li>25/1: bán lô HTK tồn cuối năm với giá thấp hơn giá gốc 120 triệu.</li><li>10/3: HĐQT công bố chia cổ tức năm 2025.</li><li>20/3: phát hiện một khoản đầu tư giảm giá mạnh do thị trường lao dốc tháng 3.</li></ol>',
      sol: '<ol><li><b>Cần điều chỉnh</b> – lập dự phòng/xóa nợ khó đòi tại 31/12/2025.</li><li><b>Không cần điều chỉnh</b> – thuyết minh bản chất và ước tính ảnh hưởng tài chính.</li><li><b>Cần điều chỉnh</b> – tăng dự phòng thêm 300 triệu (Nợ Chi phí / Có Dự phòng phải trả hoặc Nợ phải trả).</li><li><b>Không cần điều chỉnh</b> – thuyết minh.</li><li><b>Cần điều chỉnh</b> – bằng chứng về NRV tại ngày kết thúc kỳ: ghi giảm HTK 120 triệu.</li><li><b>Không cần điều chỉnh</b> – không ghi nhận nợ phải trả tại 31/12; thuyết minh.</li><li>Phát sinh <b>sau</b> ngày BCTC được phê duyệt (15/3) → không thuộc phạm vi IAS 10 cho BCTC 2025; nếu xảy ra trước 15/3 thì là sự kiện không cần điều chỉnh.</li></ol>' },
    { id: 'c11e2', tag: 'Tự luyện', title: 'Xác định bộ phận phải báo cáo (IFRS 8)', q: '<p>Công ty có 6 bộ phận (triệu đồng):</p><table><tr><th>Bộ phận</th><th>Doanh thu (bên ngoài + nội bộ)</th><th>Lãi (lỗ)</th><th>Tài sản</th></tr><tr><td>A</td><td>2.500</td><td>500</td><td>4.000</td></tr><tr><td>B</td><td>300</td><td>(220)</td><td>500</td></tr><tr><td>C</td><td>400</td><td>40</td><td>1.200</td></tr><tr><td>D</td><td>3.000</td><td>900</td><td>3.500</td></tr><tr><td>E</td><td>500</td><td>30</td><td>600</td></tr><tr><td>F</td><td>300</td><td>30</td><td>200</td></tr></table><p>Xác định các bộ phận phải báo cáo theo ba ngưỡng 10% và kiểm tra 75% (giả sử toàn bộ doanh thu là bên ngoài).</p>',
      sol: '<p>Tổng doanh thu = 7.000 → ngưỡng 700. Tổng lãi = 1.500; tổng lỗ = 220 → ngưỡng 10% × 1.500 = 150. Tổng tài sản = 10.000 → ngưỡng 1.000.</p><ul><li>A: đạt cả 3 ngưỡng → báo cáo.</li><li>B: |220| ≥ 150 → báo cáo.</li><li>C: tài sản 1.200 ≥ 1.000 → báo cáo.</li><li>D: đạt → báo cáo.</li><li>E: 500 &lt; 700; 30 &lt; 150; 600 &lt; 1.000 → không.</li><li>F: không đạt.</li></ul><p>Kiểm tra 75%: (2.500 + 300 + 400 + 3.000)/7.000 = 6.200/7.000 = 88,6% ≥ 75% → đạt. Bộ phận báo cáo: <b>A, B, C, D</b>; E và F gộp vào “các bộ phận khác”.</p>' },
    { id: 'c11e3', tag: 'Tự luyện', title: 'Bên liên quan và thuyết minh', q: '<p>Trong năm, Công ty X: (1) bán hàng trị giá 5 tỷ cho Công ty Y, do vợ của Tổng giám đốc X sở hữu 60%, giá bán thấp hơn giá thị trường 15%; (2) cho thành viên HĐQT vay 2 tỷ không lãi suất; (3) trả thù lao ban giám đốc 6 tỷ, trong đó 1 tỷ là quyền chọn cổ phiếu. Phân tích và nêu các nội dung cần thuyết minh.</p>',
      sol: '<p>(1) Y là bên liên quan (thành viên mật thiết trong gia đình nhân sự quản lý chủ chốt kiểm soát Y). Thuyết minh: mối quan hệ, giá trị giao dịch 5 tỷ, điều khoản (giá thấp hơn thị trường 15%), số dư phải thu cuối kỳ, đảm bảo, dự phòng.</p><p>(2) Thành viên HĐQT là nhân sự quản lý chủ chốt → thuyết minh khoản vay 2 tỷ, điều kiện không lãi suất, số dư, thời hạn. Lưu ý quy định pháp luật về giao dịch với người nội bộ.</p><p>(3) Thuyết minh tổng thù lao nhân sự quản lý chủ chốt theo nhóm: lợi ích ngắn hạn 5 tỷ, thanh toán dựa trên cổ phiếu 1 tỷ (và lợi ích sau nghỉ việc, chấm dứt hợp đồng nếu có).</p>' }
  ]
});
