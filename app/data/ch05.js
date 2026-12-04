CHAPTERS.push({
  id: 'ch5', num: 5, short: 'BC tình hình tài chính & BCLCTT',
  title: 'Báo cáo tình hình tài chính và Báo cáo lưu chuyển tiền tệ',
  desc: 'Phân loại và trình bày tài sản, nợ phải trả, vốn chủ sở hữu; mục đích, phân loại dòng tiền, lập BCLCTT theo phương pháp gián tiếp, dòng tiền tự do và các chỉ số phân tích.',
  docs: [
    { type: 'Slide', file: '5-Slides VN BCTHTC BCLCTT.pdf' },
    { type: 'Giáo trình', file: 'ch5 Textbook BCTHTC BCLCTT Kieso.pdf' },
    { type: 'Bài tập', file: '5-Bai tap.pdf' }
  ],
  theory: [
    { h: 'Báo cáo tình hình tài chính – tính hữu ích và hạn chế', html: `
<p>Báo cáo tình hình tài chính (statement of financial position / balance sheet) trình bày tài sản, nợ phải trả và vốn chủ sở hữu tại <b>một thời điểm</b>.</p>
<ul><li><b>Hữu ích:</b> đánh giá <i>tính thanh khoản</i> (thời gian chuyển đổi tài sản thành tiền / thanh toán nợ), <i>khả năng thanh toán</i> (solvency – khả năng trả nợ khi đến hạn), <i>linh hoạt tài chính</i> (khả năng điều chỉnh dòng tiền trước cơ hội/khó khăn); cơ sở tính tỷ suất sinh lời, đánh giá cấu trúc vốn.</li>
<li><b>Hạn chế:</b> (1) nhiều tài sản/nợ theo giá gốc, không phản ánh giá trị hợp lý; (2) sử dụng nhiều ước tính, xét đoán; (3) bỏ sót những khoản có giá trị nhưng không đo lường được (nhân lực, uy tín, thương hiệu tự tạo).</li></ul>` },
    { h: 'Phân loại các khoản mục', html: `
<table><tr><th>Nhóm</th><th>Khoản mục</th></tr>
<tr><td><b>Tài sản dài hạn</b></td><td>Đầu tư dài hạn (chứng khoán nợ/vốn, đất nắm giữ chờ tăng giá, quỹ đặc biệt – quỹ chìm trả nợ trái phiếu), Bất động sản, nhà xưởng, thiết bị (PP&E – theo giá gốc trừ khấu hao lũy kế), Tài sản vô hình (bằng sáng chế, nhãn hiệu, lợi thế thương mại), Tài sản khác (chi phí trả trước dài hạn, tài sản thuế hoãn lại).</td></tr>
<tr><td><b>Tài sản ngắn hạn</b></td><td>Dự kiến chuyển thành tiền, bán hoặc sử dụng trong <b>1 năm hoặc 1 chu kỳ kinh doanh</b> (lấy dài hơn); tiền và tương đương tiền; đầu tư ngắn hạn (nắm giữ kinh doanh); phải thu; hàng tồn kho; chi phí trả trước.</td></tr>
<tr><td><b>Vốn chủ sở hữu</b></td><td>Vốn cổ phần (mệnh giá), Thặng dư vốn cổ phần, Lợi nhuận giữ lại, OCI lũy kế (các khoản dự trữ), Cổ phiếu quỹ (giảm trừ), Lợi ích cổ đông không kiểm soát.</td></tr>
<tr><td><b>Nợ dài hạn</b></td><td>Trái phiếu, thương phiếu dài hạn, nợ thuê tài sản, nợ lương hưu, thuế hoãn lại phải trả, dự phòng dài hạn.</td></tr>
<tr><td><b>Nợ ngắn hạn</b></td><td>Thanh toán trong 1 năm/1 chu kỳ: phải trả người bán, thương phiếu ngắn hạn, phần nợ dài hạn đến hạn trả, thuế phải nộp, lương và lãi phải trả, doanh thu nhận trước, cổ tức phải trả.</td></tr></table>
<div class="formula">Vốn lưu động (working capital) = Tài sản ngắn hạn − Nợ ngắn hạn
Tỷ số thanh toán hiện hành = Tài sản ngắn hạn ÷ Nợ ngắn hạn</div>
<div class="note">IFRS cho phép trình bày tài sản dài hạn trước (phổ biến ở châu Âu) hoặc tài sản ngắn hạn trước. Tiền bị hạn chế sử dụng cho mục đích dài hạn phải phân loại là tài sản dài hạn. Thông tin bổ sung trình bày bằng: giải thích trong ngoặc, thuyết minh, tham chiếu chéo và tài khoản điều chỉnh (contra), bảng chi tiết bổ sung.</div>` },
    { h: 'Báo cáo lưu chuyển tiền tệ – mục đích và phân loại', html: `
<p><b>Mục đích:</b> cung cấp thông tin về các khoản thu, chi tiền trong kỳ → đánh giá khả năng tạo tiền, khả năng thanh toán, linh hoạt tài chính, chất lượng lợi nhuận (so sánh LN thuần với dòng tiền HĐKD).</p>
<table><tr><th>Hoạt động</th><th>Dòng tiền vào</th><th>Dòng tiền ra</th></tr>
<tr><td><b>Kinh doanh</b> (operating)</td><td>Bán hàng, cung cấp dịch vụ; lãi và cổ tức nhận được (IFRS cho chọn HĐKD hoặc đầu tư)</td><td>Trả nhà cung cấp, người lao động, thuế, lãi vay (IFRS cho chọn HĐKD hoặc tài chính)</td></tr>
<tr><td><b>Đầu tư</b> (investing)</td><td>Bán TSCĐ, bán chứng khoán đầu tư, thu hồi cho vay</td><td>Mua TSCĐ, mua chứng khoán đầu tư, cho vay</td></tr>
<tr><td><b>Tài chính</b> (financing)</td><td>Phát hành cổ phiếu, trái phiếu, vay</td><td>Trả cổ tức, mua cổ phiếu quỹ, trả nợ gốc, mua lại trái phiếu</td></tr></table>
<p><b>Hoạt động không dùng tiền quan trọng</b> (vd phát hành trái phiếu để mua đất, trao đổi tài sản, chuyển đổi nợ thành cổ phiếu) không trình bày trên thân BCLCTT mà <b>thuyết minh</b> riêng.</p>` },
    { h: 'Lập BCLCTT – phương pháp gián tiếp', html: `
<p><b>Các bước:</b> (1) xác định thay đổi tiền thuần; (2) tính dòng tiền thuần từ HĐKD; (3) xác định dòng tiền đầu tư và tài chính từ biến động các tài khoản dài hạn và VCSH.</p>
<div class="formula">Dòng tiền HĐKD = LN thuần
  + Khấu hao, hao mòn (chi phí không bằng tiền)
  + Lỗ bán tài sản / − Lãi bán tài sản (chuyển sang HĐ đầu tư)
  − Tăng phải thu, HTK, chi phí trả trước  (+ nếu giảm)
  + Tăng phải trả, chi phí phải trả, DT nhận trước  (− nếu giảm)</div>
<h4>Ví dụ – Lopez Inc (E5.14)</h4>
<table><tr><th>Khoản mục</th><th class="r">$</th></tr>
<tr><td>LN thuần</td><td class="r">34.000</td></tr><tr><td>+ Khấu hao (17.000 − 11.000)</td><td class="r">6.000</td></tr><tr><td>− Tăng phải thu</td><td class="r">(3.000)</td></tr><tr><td>+ Tăng phải trả</td><td class="r">5.000</td></tr><tr><th>Dòng tiền thuần HĐKD</th><th class="r">42.000</th></tr>
<tr><td>Mua thiết bị</td><td class="r">(17.000)</td></tr><tr><th>Dòng tiền thuần HĐ đầu tư</th><th class="r">(17.000)</th></tr>
<tr><td>Phát hành cổ phiếu</td><td class="r">20.000</td></tr><tr><td>Trả cổ tức</td><td class="r">(13.000)</td></tr><tr><th>Dòng tiền thuần HĐ tài chính</th><th class="r">7.000</th></tr>
<tr><th>Tăng tiền thuần</th><th class="r">32.000</th></tr></table>` },
    { h: 'Phân tích dòng tiền', html: `
<div class="formula">Dòng tiền tự do (FCF) = Dòng tiền HĐKD − Chi mua TSCĐ (capex) − Cổ tức
Tỷ số trang trải nợ ngắn hạn bằng tiền = Dòng tiền HĐKD ÷ Nợ ngắn hạn bình quân
Tỷ số trang trải nợ bằng tiền = Dòng tiền HĐKD ÷ Tổng nợ phải trả bình quân</div>
<ul><li><b>Thanh khoản:</b> tỷ số trang trải nợ ngắn hạn bằng tiền ≥ 0,4 thường được xem là tốt.</li>
<li><b>Khả năng thanh toán dài hạn (solvency):</b> tỷ số trang trải nợ bằng tiền càng cao càng tốt.</li>
<li><b>Linh hoạt tài chính:</b> FCF dương, lớn → có khả năng đầu tư thêm, trả nợ, mua cổ phiếu quỹ, tăng cổ tức; FCF âm → phụ thuộc nguồn vốn bên ngoài.</li></ul>` }
  ],
  quiz: [
    { q: 'BE5.12 Keyser: LN thuần 40.000; cổ tức trả 5.000; phải thu tăng 10.000; phải trả tăng 7.000; mua thiết bị 8.000; khấu hao 4.000; phát hành trái phiếu 20.000. Dòng tiền thuần HĐKD:', o: ['41.000', '47.000', '33.000', '61.000'], a: 0, e: '40.000 + 4.000 − 10.000 + 7.000 = 41.000.' },
    { q: 'BE5.12 Keyser (tiếp): Thay đổi tiền thuần trong năm là:', o: ['41.000', '48.000', '28.000', '53.000'], a: 1, e: 'HĐKD 41.000 − đầu tư 8.000 + tài chính (20.000 − 5.000) 15.000 = 48.000.' },
    { q: 'BE5.12 Keyser (tiếp): Dòng tiền tự do là:', o: ['33.000', '28.000', '41.000', '48.000'], a: 1, e: 'FCF = 41.000 − 8.000 − 5.000 = 28.000.' },
    { q: 'BE5.14 Martinez: Bán đất và nhà 191.000; mua cổ phiếu quỹ 40.000; mua đất 37.000; trả cổ tức 95.000; mua thiết bị 53.000; phát hành cổ phiếu 147.000; thu hồi trái phiếu 100.000. Dòng tiền thuần từ HĐ đầu tư:', o: ['101.000', '154.000', '(88.000)', '13.000'], a: 0, e: '191.000 − 37.000 − 53.000 = 101.000. Cổ phiếu quỹ, cổ tức, phát hành CP, thu hồi trái phiếu thuộc HĐ tài chính.' },
    { q: 'E5.13: "Mua lại trái phiếu đã phát hành" được phân loại là:', o: ['HĐ kinh doanh', 'HĐ đầu tư', 'HĐ tài chính', 'Không dùng tiền'], a: 2, e: 'Trả nợ cho chủ nợ → HĐ tài chính.' },
    { q: 'E5.13: "Phát hành trái phiếu để mua tài sản nhà máy" được trình bày là:', o: ['HĐ đầu tư', 'HĐ tài chính', 'Hoạt động không dùng tiền quan trọng – thuyết minh', 'HĐ kinh doanh'], a: 2, e: 'Không phát sinh dòng tiền → thuyết minh hoạt động đầu tư, tài chính không dùng tiền.' },
    { q: 'E5.13: "Lỗ khi bán thiết bị" trong phương pháp gián tiếp:', o: ['Trừ vào LN thuần', 'Cộng vào LN thuần', 'HĐ đầu tư', 'HĐ tài chính'], a: 1, e: 'Lỗ đã làm giảm LN nhưng không chi tiền; tiền thu từ bán thiết bị nằm ở HĐ đầu tư.' },
    { q: 'E5.13: "Giảm khoản phải trả nhà cung cấp trong năm":', o: ['Cộng vào LN thuần', 'Trừ vào LN thuần', 'HĐ tài chính', 'HĐ đầu tư'], a: 1, e: 'Giảm nợ phải trả = đã chi tiền nhiều hơn chi phí ghi nhận.' },
    { q: 'E5.13: "Mua cổ phiếu quỹ" thuộc:', o: ['HĐ đầu tư', 'HĐ tài chính', 'HĐ kinh doanh', 'Không dùng tiền'], a: 1, e: 'Giao dịch với chủ sở hữu → HĐ tài chính.' },
    { q: 'E5.18 Menachem: LN 34.000, khấu hao 6.000, phải thu tăng 18.000, phải trả tăng 5.000, mua thiết bị 15.000, phát hành CP 20.000, cổ tức 23.000. Dòng tiền tự do là:', o: ['27.000', '12.000', '(11.000)', '9.000'], a: 2, e: 'HĐKD = 34.000 + 6.000 − 18.000 + 5.000 = 27.000; FCF = 27.000 − 15.000 − 23.000 = −11.000.' },
    { q: 'E5.18 Menachem: Tỷ số thanh toán hiện hành ngày 31/12/2022 (TSNH = 106.000 + 22.000; NNH = 20.000):', o: ['6,73', '6,40', '5,30', '7,40'], a: 1, e: '128.000 / 20.000 = 6,40 (đầu năm: 101.000/15.000 = 6,73).' },
    { q: 'P5.6 Lansbury: LN 32.000; khấu hao 11.000; lãi bán đầu tư 3.400; phải thu tăng 20.400; phải trả không đổi. Dòng tiền HĐKD:', o: ['19.200', '22.600', '39.600', '46.400'], a: 0, e: '32.000 + 11.000 − 3.400 − 20.400 = 19.200.' },
    { q: 'Tài sản ngắn hạn là tài sản dự kiến chuyển thành tiền, bán hoặc sử dụng trong vòng:', o: ['6 tháng', '1 năm hoặc 1 chu kỳ kinh doanh, lấy thời gian dài hơn', '1 năm, bất kể chu kỳ kinh doanh', '2 năm'], a: 1, e: 'Định nghĩa tài sản ngắn hạn theo IAS 1.' },
    { q: 'Tiền gửi bị hạn chế để mở rộng nhà máy trong tương lai được phân loại là:', o: ['Tiền và tương đương tiền', 'Tài sản dài hạn (đầu tư/quỹ đặc biệt)', 'Nợ phải trả', 'Chi phí trả trước'], a: 1, e: 'Tiền bị hạn chế cho mục đích dài hạn không phải tài sản ngắn hạn.' },
    { q: 'Hạn chế của báo cáo tình hình tài chính KHÔNG bao gồm:', o: ['Nhiều khoản mục theo giá gốc', 'Sử dụng xét đoán, ước tính', 'Bỏ sót các khoản có giá trị nhưng không đo lường đáng tin cậy', 'Cung cấp thông tin về thanh khoản'], a: 3, e: 'Thông tin về thanh khoản là tính hữu ích, không phải hạn chế.' },
    { q: 'Khả năng thanh toán (solvency) đề cập đến:', o: ['Thời gian tài sản chuyển thành tiền', 'Khả năng trả nợ khi đến hạn', 'Khả năng thay đổi dòng tiền', 'Khả năng sinh lời'], a: 1, e: 'Liquidity = thời gian chuyển đổi; solvency = khả năng trả nợ; financial flexibility = khả năng ứng phó.' },
    { q: 'Theo IFRS, lãi vay đã trả có thể phân loại vào:', o: ['Chỉ HĐ kinh doanh', 'HĐ kinh doanh hoặc HĐ tài chính', 'Chỉ HĐ đầu tư', 'Không trình bày'], a: 1, e: 'IAS 7 cho phép lựa chọn nhất quán.' },
    { q: 'Tỷ số trang trải nợ ngắn hạn bằng tiền được tính bằng:', o: ['Dòng tiền HĐKD ÷ Nợ ngắn hạn bình quân', 'Tài sản ngắn hạn ÷ Nợ ngắn hạn', 'Dòng tiền HĐKD ÷ Tổng nợ bình quân', 'LN thuần ÷ Nợ ngắn hạn'], a: 0, e: 'Current cash debt coverage.' }
  ],
  exercises: [
    { id: 'c5e1', tag: 'BE5.12 & BE5.14', title: 'Dòng tiền HĐKD, FCF và dòng tiền đầu tư', q: '<p>(1) Keyser Beverage: LN thuần $40.000; cổ tức đã trả 5.000; tăng phải thu KH 10.000; tăng phải trả NCC 7.000; mua thiết bị 8.000; khấu hao 4.000; phát hành trái phiếu 20.000. Tính dòng tiền thuần HĐKD, thay đổi tiền thuần trong năm và dòng tiền tự do.</p><p>(2) Martinez SA năm 2022: Bán đất và nhà $191.000; mua cổ phiếu quỹ 40.000; mua đất 37.000; trả cổ tức 95.000; mua thiết bị 53.000; phát hành cổ phiếu phổ thông 147.000; thu hồi trái phiếu 100.000. Tính lưu chuyển tiền thuần từ HĐ đầu tư.</p>',
      sol: '<p>(1) HĐKD = 40.000 + 4.000 − 10.000 + 7.000 = <b>41.000</b>; Đầu tư = (8.000); Tài chính = 20.000 − 5.000 = 15.000; Thay đổi tiền = <b>48.000</b>; FCF = 41.000 − 8.000 − 5.000 = <b>28.000</b>.</p><p>(2) HĐ đầu tư = 191.000 − 37.000 − 53.000 = <b>101.000</b> (các khoản còn lại thuộc HĐ tài chính).</p>' },
    { id: 'c5e2', tag: 'E5.13', title: 'Phân loại các giao dịch trên BCLCTT', q: '<p>Phân loại: 1 – HĐKD cộng vào LN thuần; 2 – HĐKD trừ vào LN thuần; 3 – HĐ đầu tư; 4 – HĐ tài chính; 5 – Hoạt động không dùng tiền quan trọng (thuyết minh).</p><ol type="a"><li>Phát hành cổ phiếu phổ thông</li><li>Mua đất và nhà</li><li>Mua lại trái phiếu đã phát hành</li><li>Bán thiết bị</li><li>Khấu hao máy móc</li><li>Khấu hao bằng sáng chế</li><li>Phát hành trái phiếu để mua tài sản nhà máy</li><li>Trả cổ tức bằng tiền mặt</li><li>Trao đổi nội thất lấy thiết bị văn phòng</li><li>Mua cổ phiếu quỹ</li><li>Lỗ khi bán thiết bị</li><li>Tăng phải thu khách hàng</li><li>Giảm phải trả nhà cung cấp</li></ol>',
      sol: '<p>a-4; b-3; c-4; d-3; e-1; f-1; g-5; h-4; i-5; j-4; k-1; l-2; m-2.</p>' },
    { id: 'c5e3', tag: 'E5.14', title: 'Lập BCLCTT – Lopez Inc', q: '<p>Số liệu Lopez Inc (cuối năm / đầu năm): Thiết bị 39.000 / 22.000; Khấu hao lũy kế (17.000)/(11.000); Phải thu 91.000/88.000; Tiền 45.000/13.000; Tổng TS 158.000/112.000; Vốn cổ phần 100.000/80.000; LN chưa phân phối 38.000/17.000; Phải trả 20.000/15.000. LN thuần $34.000, cổ tức $13.000 đã trả. Thiết bị mới được mua, không bán thiết bị nào.</p><p>Lập BCLCTT năm 2022 (phương pháp gián tiếp).</p>',
      sol: '<p>HĐKD: 34.000 + khấu hao 6.000 − tăng phải thu 3.000 + tăng phải trả 5.000 = <b>42.000</b>.<br>HĐ đầu tư: mua thiết bị (17.000).<br>HĐ tài chính: phát hành CP 20.000 − cổ tức 13.000 = <b>7.000</b>.<br>Tăng tiền thuần = 32.000; Tiền đầu kỳ 13.000 → cuối kỳ 45.000.</p>' },
    { id: 'c5e4', tag: 'E5.18', title: 'BCLCTT và phân tích – Menachem NV', q: '<p>Menachem NV (31/12/2022 / 1/1/2022): Thiết bị 37.000/22.000; KHLK (17.000)/(11.000); Phải thu 106.000/88.000; Tiền 22.000/13.000; Vốn cổ phần 100.000/80.000; LN chưa phân phối 28.000/17.000; Phải trả 20.000/15.000. LN thuần $34.000, cổ tức $23.000. Mua thiết bị mới, không bán thiết bị.</p><p>a. Lập BCLCTT 2022. b. Tính tỷ số thanh toán hiện hành đầu và cuối năm, dòng tiền tự do 2022. c. Nhận xét thanh khoản và linh hoạt tài chính.</p>',
      sol: '<p>a. HĐKD = 34.000 + 6.000 − 18.000 + 5.000 = <b>27.000</b>; Đầu tư = (15.000); Tài chính = 20.000 − 23.000 = (3.000); Tăng tiền = 9.000.</p><p>b. Hiện hành 1/1: (88.000 + 13.000)/15.000 = <b>6,73</b>; 31/12: (106.000 + 22.000)/20.000 = <b>6,40</b>. FCF = 27.000 − 15.000 − 23.000 = <b>(11.000)</b>.</p><p>c. Thanh khoản rất tốt (tỷ số > 6) dù giảm nhẹ; tuy nhiên phải thu tăng mạnh làm dòng tiền HĐKD thấp hơn LN; FCF âm cho thấy linh hoạt tài chính hạn chế – công ty phải phát hành cổ phiếu để tài trợ cổ tức và đầu tư; cổ tức cao hơn khả năng tạo tiền tự do.</p>' },
    { id: 'c5e5', tag: 'P5.6', title: 'Lập BCLCTT và BC tình hình tài chính – Lansbury', q: '<p>Lansbury 31/12/2021: Đầu tư tài chính $32.000; Tài sản nhà máy (thuần) 81.000; Đất 40.000; Phải thu 21.200; Tiền 20.000; Vốn cổ phần 100.000; LN chưa phân phối 23.200; Phiếu nợ dài hạn phải trả 41.000; Phải trả NCC 30.000.</p><p>Năm 2022: (1) Bán một phần đầu tư dài hạn giá $15.000, lãi $3.400; (2) Mua đất $18.000 bằng tiền; (3) Trả trước hạn phiếu nợ dài hạn $16.000; (4) Phát hành thêm $20.000 cổ phiếu theo mệnh giá; (5) Cổ tức $8.200 đã công bố và trả; (6) LN thuần $32.000 sau khấu hao $11.000; (7) Mua đất bằng phát hành trái phiếu $30.000; (8) 31/12/2022: Tiền $32.000, Phải thu $41.600, Phải trả NCC vẫn $30.000.</p><p>a. Lập BCLCTT 2022. b. Lập BC tình hình tài chính 31/12/2022. c. Tính FCF và hai hệ số phân tích dòng tiền.</p>',
      sol: '<p><b>a.</b> HĐKD: 32.000 + 11.000 − 3.400 − 20.400 = <b>19.200</b>. Đầu tư: bán đầu tư 15.000 − mua đất 18.000 = <b>(3.000)</b>. Tài chính: trả nợ (16.000) + phát hành CP 20.000 − cổ tức 8.200 = <b>(4.200)</b>. Tăng tiền 12.000 (20.000 → 32.000). Thuyết minh: mua đất bằng phát hành trái phiếu 30.000.</p><p><b>b.</b> Tài sản: Đầu tư 20.400 (32.000 − 11.600); TS nhà máy thuần 70.000; Đất 88.000; Phải thu 41.600; Tiền 32.000 → <b>Tổng 252.000</b>. Nguồn vốn: Vốn cổ phần 120.000; LN chưa phân phối 47.000 (23.200 + 32.000 − 8.200); Trái phiếu phải trả 30.000; Phiếu nợ dài hạn 25.000; Phải trả NCC 30.000 → <b>Tổng 252.000</b>.</p><p><b>c.</b> FCF = 19.200 − 18.000 − 8.200 = <b>(7.000)</b>. Trang trải nợ ngắn hạn bằng tiền = 19.200 / 30.000 = <b>0,64</b>. Trang trải nợ bằng tiền = 19.200 / [(71.000 + 85.000)/2 = 78.000] = <b>0,25</b>. BCLCTT giúp đánh giá khả năng tạo tiền, thanh khoản, khả năng thanh toán và linh hoạt tài chính.</p>' }
  ]
});
