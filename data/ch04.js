CHAPTERS.push({
  id: 'ch4', num: 4, short: 'Báo cáo thu nhập',
  title: 'Báo cáo kết quả hoạt động (Báo cáo thu nhập) và các thông tin liên quan',
  desc: 'Tính hữu ích và hạn chế, chất lượng lợi nhuận, kết cấu báo cáo thu nhập, hoạt động bị chấm dứt, EPS, thu nhập toàn diện và báo cáo thay đổi vốn chủ sở hữu.',
  docs: [
    { type: 'Slide', file: '4-Slides VN BC thu nhap.pdf' },
    { type: 'Giáo trình', file: 'Ch4 Textbook Income Statement Kieso.pdf' },
    { type: 'Bài tập', file: '4-Bai tap VI.pdf' }
  ],
  theory: [
    { h: 'Tính hữu ích và hạn chế của báo cáo thu nhập', html: `
<p><b>Báo cáo thu nhập (income statement / statement of profit or loss)</b> đo lường kết quả hoạt động của doanh nghiệp trong một kỳ.</p>
<ul><li><b>Hữu ích:</b> đánh giá kết quả quá khứ, cung cấp cơ sở dự đoán kết quả tương lai, đánh giá rủi ro/không chắc chắn của dòng tiền tương lai; xác định các thành phần lợi nhuận.</li>
<li><b>Hạn chế:</b> (1) một số khoản không được ghi nhận vì không đo lường đáng tin cậy (vd giá trị thương hiệu tự tạo, tăng giá trị tài sản chưa thực hiện); (2) lợi nhuận phụ thuộc phương pháp kế toán (FIFO/bình quân, khấu hao…); (3) cần nhiều ước tính và xét đoán (tuổi thọ tài sản, nợ khó đòi, bảo hành…).</li></ul>
<h4>Chất lượng lợi nhuận và điều chỉnh lợi nhuận (earnings management)</h4>
<p>Earnings management: dùng thủ thuật kế toán để đạt mục tiêu lợi nhuận (tăng/giảm, làm “mượt” – income smoothing, “big bath”). Làm giảm <b>chất lượng lợi nhuận</b>; lợi nhuận chất lượng cao là lợi nhuận bền vững, phản ánh đúng kết quả kinh tế.</p>` },
    { h: 'Kết cấu báo cáo thu nhập (đa bước)', html: `
<table><tr><th>Khoản mục</th><th>Ghi chú</th></tr>
<tr><td><b>Doanh thu bán hàng thuần</b> = Doanh thu − hàng bán bị trả lại, giảm giá − chiết khấu</td><td></td></tr>
<tr><td>− Giá vốn hàng bán</td><td></td></tr>
<tr><td><b>= Lợi nhuận gộp</b></td><td></td></tr>
<tr><td>− Chi phí bán hàng; − Chi phí quản lý</td><td>Phân loại theo chức năng</td></tr>
<tr><td>± Thu nhập và chi phí khác (other income & expense)</td><td>Doanh thu cho thuê, cổ tức, lãi/lỗ bán tài sản, lỗ giảm giá HTK…</td></tr>
<tr><td><b>= Lợi nhuận từ hoạt động kinh doanh (income from operations)</b></td><td></td></tr>
<tr><td>− Chi phí tài chính (lãi vay)</td><td></td></tr>
<tr><td><b>= Lợi nhuận trước thuế</b></td><td></td></tr>
<tr><td>− Chi phí thuế thu nhập</td><td></td></tr>
<tr><td><b>= Lợi nhuận từ hoạt động liên tục</b></td><td></td></tr>
<tr><td>± Hoạt động bị chấm dứt (sau thuế)</td><td>Trình bày riêng</td></tr>
<tr><td><b>= Lợi nhuận thuần (net income)</b></td><td>Phân bổ cho: cổ đông công ty mẹ và cổ đông không kiểm soát (NCI)</td></tr>
<tr><td>Lãi trên cổ phiếu (EPS)</td><td></td></tr></table>
<p><b>Phân loại chi phí:</b> theo <i>bản chất</i> (nguyên vật liệu, lương, khấu hao…) hoặc theo <i>chức năng</i> (giá vốn, bán hàng, quản lý). Nếu theo chức năng phải thuyết minh thêm chi phí theo bản chất.</p>
<div class="note">Theo Kieso, <b>thu nhập/chi phí khác</b> (kể cả lãi/lỗ bán tài sản nhà máy) được đưa vào trước dòng “Lợi nhuận từ hoạt động kinh doanh”; chi phí lãi vay (chi phí tài chính) trình bày sau.</div>` },
    { h: 'Hoạt động bị chấm dứt và các khoản bất thường', html: `
<ul><li><b>Hoạt động bị chấm dứt (discontinued operations):</b> một bộ phận (component) đã thanh lý hoặc được phân loại là nắm giữ để bán, và (a) là một ngành kinh doanh/khu vực địa lý chính riêng biệt, hoặc (b) là một phần của kế hoạch thanh lý, hoặc (c) là công ty con mua chỉ để bán lại. Trình bày <b>riêng, sau thuế</b>, gồm lãi/lỗ hoạt động của bộ phận và lãi/lỗ thanh lý.</li>
<li><b>Khoản mục bất thường/không thường xuyên:</b> IFRS <u>không cho phép</u> trình bày “khoản bất thường” (extraordinary items); các khoản bất thường hoặc không thường xuyên (lỗ giảm giá HTK, tái cấu trúc, lãi/lỗ bán tài sản…) trình bày trong phần hoạt động liên tục, có thể tách dòng riêng nếu trọng yếu.</li>
<li><b>Phân bổ thuế trong kỳ (intraperiod tax allocation):</b> chi phí thuế được phân bổ gắn với từng khoản mục (hoạt động liên tục, hoạt động bị chấm dứt, OCI) → các khoản mục đặc biệt trình bày sau thuế.</li></ul>
<h4>Thay đổi kế toán và sai sót (IAS 8)</h4>
<table><tr><th>Loại</th><th>Xử lý</th></tr>
<tr><td>Thay đổi chính sách kế toán (vd đổi bình quân → FIFO)</td><td>Áp dụng <b>hồi tố</b>: điều chỉnh số dư đầu kỳ lợi nhuận giữ lại, trình bày lại các kỳ so sánh</td></tr>
<tr><td>Thay đổi ước tính kế toán (tuổi thọ, nợ khó đòi)</td><td>Áp dụng <b>phi hồi tố</b>: kỳ hiện tại và tương lai</td></tr>
<tr><td>Sửa sai sót kỳ trước</td><td>Điều chỉnh số dư đầu kỳ lợi nhuận giữ lại (sau thuế), trình bày lại</td></tr></table>` },
    { h: 'Lãi trên cổ phiếu (EPS)', html: `
<div class="formula">EPS cơ bản = (Lợi nhuận thuần − Cổ tức cổ phiếu ưu đãi) / Số cổ phiếu phổ thông bình quân gia quyền đang lưu hành</div>
<p>EPS phải trình bày trên mặt báo cáo thu nhập, tách riêng cho hoạt động liên tục và hoạt động bị chấm dứt. Công ty có cấu trúc vốn phức tạp còn trình bày EPS suy giảm (diluted EPS).</p>
<p><b>Ví dụ:</b> LN thuần 108.400, không có cổ phiếu ưu đãi, 20.000 cổ phiếu → EPS = 5,42.</p>` },
    { h: 'Thu nhập toàn diện và báo cáo thay đổi VCSH', html: `
<div class="formula">Thu nhập toàn diện = Lợi nhuận thuần + Thu nhập toàn diện khác (OCI)</div>
<p><b>OCI</b> gồm: lãi/lỗ chưa thực hiện của khoản đầu tư công cụ vốn phân loại FVOCI; thặng dư đánh giá lại TSCĐ; chênh lệch chuyển đổi ngoại tệ; một số khoản lãi/lỗ phòng ngừa rủi ro; lãi/lỗ tái định giá kế hoạch lương hưu.</p>
<p><b>Hai cách trình bày:</b> (1) <b>Một báo cáo kết hợp</b> – BC lãi lỗ và thu nhập toàn diện khác; (2) <b>Hai báo cáo</b> – BC thu nhập (đến LN thuần) và BC thu nhập toàn diện riêng bắt đầu từ LN thuần.</p>
<p><b>Báo cáo thay đổi VCSH:</b> trình bày thu nhập toàn diện, giao dịch với chủ sở hữu (phát hành cổ phiếu, cổ tức), ảnh hưởng hồi tố; đối chiếu số dư đầu – cuối kỳ từng thành phần (vốn cổ phần, lợi nhuận giữ lại, OCI lũy kế).</p>
<div class="formula">LN giữ lại cuối kỳ = LN giữ lại đầu kỳ + LN thuần (thuộc cổ đông công ty mẹ) − Cổ tức công bố</div>` }
  ],
  quiz: [
    { q: 'BE4.4: Doanh thu 100.000; lãi bán nhà máy 30.000; CP bán hàng & QLDN 10.000; giá vốn 55.000; lãi vay 5.000; thuế 20%. LN từ hoạt động kinh doanh là:', o: ['35.000', '65.000', '60.000', '45.000'], a: 1, e: '100.000 − 55.000 − 10.000 + 30.000 = 65.000 (lãi bán tài sản thuộc thu nhập khác, trước dòng LN từ HĐKD).' },
    { q: 'BE4.4 (tiếp): LN sau thuế là:', o: ['48.000', '52.000', '60.000', '28.000'], a: 0, e: 'LN trước thuế = 65.000 − 5.000 = 60.000; sau thuế = 60.000 × 80% = 48.000.' },
    { q: 'BE4.5 Caltex: LN từ HĐKD 430.000 (đã bao gồm lỗ giảm giá HTK 12.000 và CP bán hàng 62.000), lãi vay 20.000, thuế 30%. LN sau thuế:', o: ['287.000', '301.000', '237.000', '250.600'], a: 0, e: '(430.000 − 20.000) × 70% = 287.000. Các khoản lỗ HTK, CP bán hàng đã nằm trong LN từ HĐKD.' },
    { q: 'E4.1 Viel AG: Doanh thu 310.000, giá vốn 140.000, CP BH & QL 50.000, lãi bán nhà máy 30.000. LN từ hoạt động KD là:', o: ['120.000', '150.000', '144.000', '132.000'], a: 1, e: '310.000 − 140.000 − 50.000 + 30.000 = 150.000.' },
    { q: 'E4.1 Viel AG (tiếp): thêm lãi vay 6.000, lỗ hoạt động bị chấm dứt 12.000, lãi chưa thực hiện CK vốn dài hạn (OCI) 10.000. Thu nhập toàn diện là:', o: ['132.000', '142.000', '154.000', '102.000'], a: 1, e: 'LN thuần = 150.000 − 6.000 − 12.000 = 132.000; thu nhập toàn diện = 132.000 + 10.000 = 142.000.' },
    { q: 'E4.1 Viel AG: LN thuần phân bổ cho cổ đông không kiểm soát 40.000, cổ tức đã trả 5.000, năm đầu hoạt động. Số dư LN giữ lại 31/12/2022:', o: ['127.000', '87.000', '92.000', '97.000'], a: 1, e: 'LN thuộc cổ đông công ty mẹ = 132.000 − 40.000 = 92.000; trừ cổ tức 5.000 → 87.000.' },
    { q: 'E4.3 Wade: Doanh thu bán hàng 400.000, hàng bán trả lại & giảm giá 12.400, chiết khấu 7.800, doanh thu cho thuê 6.500, cổ tức 71.000. Tổng doanh thu thuần (gồm thu nhập khác):', o: ['379.800', '457.300', '477.500', '386.300'], a: 1, e: 'Doanh thu bán hàng thuần 379.800 + 6.500 + 71.000 = 457.300.' },
    { q: 'E4.3 Wade: LN thuần (giá vốn 184.400; CP BH 99.400; CP QL 82.500; lãi vay 12.700; thuế 26.600) là:', o: ['51.700', '78.300', '32.100', '91.000'], a: 0, e: '457.300 − 184.400 − 99.400 − 82.500 − 12.700 − 26.600 = 51.700.' },
    { q: 'E4.3 Wade: LN chưa phân phối đầu năm 114.400, cuối năm 134.000. Cổ tức công bố trong năm:', o: ['19.600', '32.100', '51.700', '12.100'], a: 1, e: '114.400 + 51.700 − 134.000 = 32.100.' },
    { q: 'E4.7 Weatherspoon: LN thuần 108.400, 20.000 cổ phiếu phổ thông. EPS là:', o: ['5,42', '6,97', '4,62', '5,22'], a: 0, e: '108.400 / 20.000 = 5,42.' },
    { q: 'Khoản nào sau đây được trình bày trong Thu nhập toàn diện khác (OCI)?', o: ['Lãi bán thiết bị', 'Lãi chưa thực hiện từ công cụ vốn phân loại FVOCI', 'Lỗ do HTK giảm giá', 'Doanh thu cổ tức'], a: 1, e: 'Lãi/lỗ chưa thực hiện của khoản đầu tư công cụ vốn không nắm giữ để kinh doanh (FVOCI) thuộc OCI.' },
    { q: 'Theo IFRS, khoản mục "bất thường" (extraordinary items):', o: ['Được trình bày riêng sau thuế', 'Không được phép trình bày trên báo cáo thu nhập', 'Trình bày trong OCI', 'Trình bày trực tiếp vào LN giữ lại'], a: 1, e: 'IAS 1 cấm trình bày khoản bất thường.' },
    { q: 'Hoạt động bị chấm dứt được trình bày:', o: ['Trước thuế, trong chi phí khác', 'Riêng biệt, sau thuế, sau LN từ hoạt động liên tục', 'Trong OCI', 'Chỉ trong thuyết minh'], a: 1, e: 'Discontinued operations trình bày riêng, net of tax.' },
    { q: 'Thay đổi phương pháp tính giá HTK từ bình quân sang FIFO được xử lý:', o: ['Phi hồi tố', 'Hồi tố – điều chỉnh LN giữ lại đầu kỳ và trình bày lại kỳ so sánh', 'Ghi vào lãi/lỗ kỳ hiện tại', 'Không cần xử lý'], a: 1, e: 'Thay đổi chính sách kế toán → hồi tố (IAS 8).' },
    { q: 'Thay đổi thời gian sử dụng ước tính của TSCĐ được xử lý:', o: ['Hồi tố', 'Phi hồi tố (kỳ hiện tại và tương lai)', 'Điều chỉnh LN giữ lại đầu kỳ', 'Trình bày như hoạt động bị chấm dứt'], a: 1, e: 'Thay đổi ước tính kế toán → prospective.' },
    { q: 'Phân bổ thuế trong kỳ (intraperiod tax allocation) nghĩa là:', o: ['Phân bổ thuế giữa các năm', 'Gắn chi phí thuế với từng khoản mục làm phát sinh thuế (hoạt động liên tục, hoạt động bị chấm dứt, OCI)', 'Hoãn thuế sang kỳ sau', 'Chia thuế cho cổ đông'], a: 1, e: 'Các khoản như hoạt động bị chấm dứt trình bày sau thuế.' },
    { q: 'Cách trình bày thu nhập toàn diện bằng "hai báo cáo" là:', o: ['BC thu nhập (đến LN thuần) và BC thu nhập toàn diện riêng bắt đầu từ LN thuần', 'BC thu nhập và BC tình hình tài chính', 'BC thu nhập và BC lưu chuyển tiền tệ', 'BC thay đổi VCSH và Thuyết minh'], a: 0, e: 'Hai báo cáo liên tiếp.' },
    { q: 'Earnings management (điều chỉnh lợi nhuận) thường dẫn đến:', o: ['Tăng chất lượng lợi nhuận', 'Giảm chất lượng lợi nhuận', 'Không ảnh hưởng', 'Tăng dòng tiền'], a: 1, e: 'Thủ thuật kế toán làm lợi nhuận kém bền vững, giảm chất lượng.' },
    { q: 'Cổ tức đã công bố được trình bày ở đâu?', o: ['Chi phí trên báo cáo thu nhập', 'Báo cáo thay đổi VCSH (giảm LN giữ lại)', 'OCI', 'Thu nhập khác'], a: 1, e: 'Cổ tức là phân phối cho chủ sở hữu, không phải chi phí.' }
  ],
  exercises: [
    { id: 'c4e1', tag: 'BE 4.4', title: 'Tính các chỉ tiêu lợi nhuận', q: '<p>Cho các thông tin (dollar Hồng Kông): Doanh thu bán hàng 100.000; Lãi do bán tài sản (nhà máy) 30.000; Chi phí bán hàng và QLDN 10.000; Giá vốn hàng bán 55.000; Chi phí lãi vay 5.000; Thuế suất 20%.</p><p>Tính (a) LN từ hoạt động kinh doanh, (b) LN trước thuế, (c) LN sau thuế.</p>',
      sol: '<p>(a) 100.000 − 55.000 − 10.000 + 30.000 = <b>65.000</b><br>(b) 65.000 − 5.000 = <b>60.000</b><br>(c) 60.000 − 12.000 thuế = <b>48.000</b></p>' },
    { id: 'c4e2', tag: 'BE 4.5', title: 'LN sau thuế – Caltex', q: '<p>Công ty Caltex (US$): LN từ hoạt động kinh doanh 430.000, lỗ do hàng tồn kho giảm giá 12.000, chi phí bán hàng 62.000, chi phí lãi vay 20.000. Thuế suất 30%. Tính LN sau thuế.</p>',
      sol: '<p>Lỗ giảm giá HTK và CP bán hàng đã được trừ khi tính LN từ HĐKD. LN trước thuế = 430.000 − 20.000 = 410.000; thuế 30% = 123.000; <b>LN sau thuế = 287.000</b>.</p>' },
    { id: 'c4e3', tag: 'E4.1', title: 'Viel AG – LN, thu nhập toàn diện, LN giữ lại', q: '<p>Viel AG ngày 31/12/2022 (năm đầu hoạt động): Doanh thu €310.000; Giá vốn 140.000; CP BH & QLDN 50.000; Lãi bán nhà máy 30.000; Lãi chưa thực hiện từ CK vốn dài hạn 10.000; Lãi vay 6.000; Lỗ hoạt động bị chấm dứt 12.000; Lợi ích cổ đông không kiểm soát 40.000; Cổ tức đã công bố và trả 5.000.</p><p>Tính (a) LN từ HĐKD, (b) LN thuần, (c) thu nhập toàn diện, (d) số dư LN giữ lại 31/12/2022. Bỏ qua thuế.</p>',
      sol: '<p>(a) 310.000 − 140.000 − 50.000 + 30.000 = <b>150.000</b><br>(b) 150.000 − 6.000 − 12.000 = <b>132.000</b> (thuộc cổ đông công ty mẹ 92.000; cổ đông không kiểm soát 40.000)<br>(c) 132.000 + 10.000 = <b>142.000</b><br>(d) 0 + 92.000 − 5.000 = <b>87.000</b></p>' },
    { id: 'c4e4', tag: 'E4.3', title: 'Wade Products – doanh thu thuần, LN thuần, cổ tức', q: '<p>Wade Products (US$): Doanh thu cho thuê 6.500; Lãi vay 12.700; LN chưa phân phối đầu năm 114.400; cuối năm 134.000; Doanh thu cổ tức 71.000; Hàng bán bị trả lại và giảm giá 12.400; Chiết khấu thương mại 7.800; CP bán hàng 99.400; Doanh thu bán hàng 400.000; Thuế TNDN 26.600; Giá vốn 184.400; CP quản lý 82.500.</p><p>Tính (a) toàn bộ doanh thu thuần, (b) LN thuần, (c) cổ tức công bố trong năm.</p>',
      sol: '<p>(a) Doanh thu bán hàng thuần = 400.000 − 12.400 − 7.800 = 379.800; tổng doanh thu thuần = 379.800 + 6.500 + 71.000 = <b>457.300</b><br>(b) 457.300 − 184.400 − 99.400 − 82.500 − 12.700 − 26.600 = <b>51.700</b><br>(c) 114.400 + 51.700 − 134.000 = <b>32.100</b></p>' },
    { id: 'c4e5', tag: 'E4.5', title: 'Lập báo cáo KQHĐ – Webster', q: '<p>Webster (ngàn £): CP QLDN gồm lương nhân viên 4.900 và khấu hao thiết bị văn phòng 3.960; Giá vốn 63.570; Doanh thu cho thuê 17.230; CP bán hàng gồm vận chuyển 2.690, hoa hồng 7.980, khấu hao thiết bị bán hàng 6.480; Doanh thu bán hàng 96.500; Thuế TN 7.580; Lãi vay 1.860.</p><p>Lập báo cáo kết quả hoạt động năm 2022 (dạng đa bước).</p>',
      sol: '<table><tr><td>Doanh thu bán hàng</td><td class="r">96.500</td></tr><tr><td>Giá vốn hàng bán</td><td class="r">(63.570)</td></tr><tr><th>Lợi nhuận gộp</th><th class="r">32.930</th></tr><tr><td>CP bán hàng (2.690 + 7.980 + 6.480)</td><td class="r">(17.150)</td></tr><tr><td>CP quản lý (4.900 + 3.960)</td><td class="r">(8.860)</td></tr><tr><td>Thu nhập khác – doanh thu cho thuê</td><td class="r">17.230</td></tr><tr><th>LN từ hoạt động kinh doanh</th><th class="r">24.150</th></tr><tr><td>Chi phí lãi vay</td><td class="r">(1.860)</td></tr><tr><th>LN trước thuế</th><th class="r">22.290</th></tr><tr><td>Thuế thu nhập</td><td class="r">(7.580)</td></tr><tr><th>LN thuần</th><th class="r">14.710</th></tr></table>' },
    { id: 'c4e6', tag: 'E4.7', title: 'Báo cáo thu nhập toàn diện – Weatherspoon Shoe', q: '<p>Năm 2022: Doanh thu cho thuê £29.000; Lãi vay 18.000; Lãi chưa thực hiện CK vốn dài hạn (sau thuế) 31.000; CP bán hàng 140.000; Thuế TN 30.600; CP quản lý 181.000; Giá vốn 516.000; Doanh thu thuần 980.000; Cổ tức tiền mặt đã công bố 16.000; Lỗ bán nhà máy 15.000. Có 20.000 cổ phiếu phổ thông lưu hành.</p><p>a. Lập BC thu nhập toàn diện theo phương pháp kết hợp (một báo cáo). b. Theo phương pháp hai báo cáo. c. Bạn thích cách nào hơn? Vì sao?</p>',
      sol: '<p><b>a. Một báo cáo:</b></p><table><tr><td>Doanh thu thuần</td><td class="r">980.000</td></tr><tr><td>Giá vốn</td><td class="r">(516.000)</td></tr><tr><th>LN gộp</th><th class="r">464.000</th></tr><tr><td>CP bán hàng</td><td class="r">(140.000)</td></tr><tr><td>CP quản lý</td><td class="r">(181.000)</td></tr><tr><td>Doanh thu cho thuê</td><td class="r">29.000</td></tr><tr><td>Lỗ bán nhà máy</td><td class="r">(15.000)</td></tr><tr><th>LN từ HĐKD</th><th class="r">157.000</th></tr><tr><td>Lãi vay</td><td class="r">(18.000)</td></tr><tr><th>LN trước thuế</th><th class="r">139.000</th></tr><tr><td>Thuế</td><td class="r">(30.600)</td></tr><tr><th>LN thuần</th><th class="r">108.400</th></tr><tr><td>OCI: Lãi chưa thực hiện CK vốn (sau thuế)</td><td class="r">31.000</td></tr><tr><th>Thu nhập toàn diện</th><th class="r">139.400</th></tr><tr><td>EPS (108.400/20.000)</td><td class="r">5,42</td></tr></table><p><b>b. Hai báo cáo:</b> BC thu nhập đến dòng LN thuần 108.400 và EPS 5,42; BC thu nhập toàn diện riêng: LN thuần 108.400 + OCI 31.000 = 139.400.</p><p>Cổ tức 16.000 không trình bày trên báo cáo thu nhập mà trên BC thay đổi VCSH.</p><p><b>c.</b> Ý kiến cá nhân: một báo cáo cho cái nhìn tổng thể, tránh bị “giấu” OCI; hai báo cáo giữ LN thuần nổi bật, quen thuộc với người dùng. Lập luận hợp lý đều được chấp nhận.</p>' }
  ]
});
