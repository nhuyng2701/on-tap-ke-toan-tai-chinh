CHAPTERS.push({
  id: 'ch8', num: 8, short: 'Tiền và phải thu',
  title: 'Tiền và các khoản phải thu',
  desc: 'Nhận diện tiền và tương đương tiền, ghi nhận và đánh giá phải thu (chiết khấu, dự phòng phải thu khó đòi theo tuổi nợ), thương phiếu phải thu, chuyển nhượng phải thu và phân tích.',
  docs: [
    { type: 'Slide', file: '8-Slides VN Tien Phai thu.pdf' },
    { type: 'Giáo trình', file: 'ch8 Textbook Tien Phai thu Kieso.pdf' },
    { type: 'Bài tập', file: '8-BT Tien Phai thu.pdf' }
  ],
  theory: [
    { h: 'Tiền và tương đương tiền', html: `
<p><b>Tiền:</b> tài sản có tính thanh khoản cao nhất – tiền mặt, tiền gửi không kỳ hạn, các công cụ thanh toán được ngân hàng chấp nhận như tiền (séc của khách hàng, séc bảo chi, lệnh chuyển tiền, hối phiếu ngân hàng), quỹ tiền mặt (petty cash), quỹ thị trường tiền tệ có quyền viết séc.</p>
<p><b>Tương đương tiền:</b> khoản đầu tư ngắn hạn, thanh khoản cao, dễ chuyển đổi thành lượng tiền xác định, rủi ro thay đổi giá trị không đáng kể, thời hạn gốc ≤ <b>3 tháng</b> (tín phiếu kho bạc, thương phiếu, quỹ thị trường tiền tệ).</p>
<table><tr><th>Khoản mục</th><th>Phân loại</th></tr>
<tr><td>Tiền bị hạn chế (quỹ chìm trả nợ trái phiếu, quỹ mở rộng nhà máy)</td><td>Tách riêng; ngắn hạn hoặc dài hạn tùy mục đích</td></tr>
<tr><td>Số dư bù trừ bắt buộc (compensating balance) bị hạn chế pháp lý</td><td>Trình bày riêng "tiền bị hạn chế", thuyết minh</td></tr>
<tr><td>Thấu chi ngân hàng (bank overdraft)</td><td>Nợ ngắn hạn; được bù trừ với tài khoản khác <u>cùng ngân hàng</u></td></tr>
<tr><td>Chứng chỉ tiền gửi (CD) &gt; 3 tháng</td><td>Đầu tư ngắn hạn</td></tr>
<tr><td>Séc ghi lùi ngày (postdated), séc NSF, giấy nhận nợ, tạm ứng nhân viên</td><td>Phải thu</td></tr>
<tr><td>Tem bưu chính, tạm ứng đi công tác chi phí</td><td>Chi phí trả trước</td></tr>
<tr><td>Tiền đặt cọc (dịch vụ điện, đảm bảo hợp đồng)</td><td>Phải thu/tài sản khác</td></tr></table>
<p><b>Kiểm soát tiền:</b> quỹ tiền mặt định mức (imprest petty cash), đối chiếu ngân hàng (bank reconciliation): điều chỉnh số dư sổ ngân hàng (tiền đang chuyển, séc chưa thanh toán) và số dư sổ sách (phí ngân hàng, séc NSF, khoản thu hộ, sai sót) về cùng một số dư đúng.</p>` },
    { h: 'Phân loại và ghi nhận khoản phải thu', html: `
<ul><li><b>Phải thu thương mại</b> (từ bán hàng, dịch vụ): phải thu khách hàng (accounts receivable – thỏa thuận miệng, ngắn hạn), thương phiếu phải thu (notes receivable – cam kết bằng văn bản).</li>
<li><b>Phải thu khác (nontrade):</b> tạm ứng nhân viên, phải thu công ty con, tiền đặt cọc, cổ tức và lãi phải thu, bồi thường bảo hiểm, hoàn thuế…</li></ul>
<h4>Chiết khấu</h4>
<ul><li><b>Chiết khấu thương mại</b> (trade discount): không ghi sổ; doanh thu ghi theo giá sau chiết khấu.</li>
<li><b>Chiết khấu thanh toán</b> (cash discount, vd 2/10, n/30):
<ul><li><i>Phương pháp gộp (gross)</i>: ghi theo giá gộp, khi khách hưởng chiết khấu ghi Nợ Chiết khấu bán hàng.</li>
<li><i>Phương pháp thuần (net)</i>: ghi theo giá sau chiết khấu; nếu khách trả sau hạn ghi Có "Chiết khấu bán hàng bị bỏ lỡ" (sales discounts forfeited – thu nhập khác). Phù hợp IFRS 15 hơn.</li></ul></li></ul>
<div class="je">Bolton bán £2.000, 2/10 n/60 – khách trả trong hạn
Gộp: 3/6  Nợ Phải thu 2.000 / Có Doanh thu 2.000
     12/6 Nợ Tiền 1.960; Nợ CK bán hàng 40 / Có Phải thu 2.000
Thuần: 3/6 Nợ Phải thu 1.960 / Có Doanh thu 1.960
     12/6 Nợ Tiền 1.960 / Có Phải thu 1.960
     (trả 29/7: Nợ Tiền 2.000 / Có Phải thu 1.960 / Có CK bị bỏ lỡ 40)</div>
<p><b>Hàng bán bị trả lại và giảm giá:</b> ước tính và ghi giảm doanh thu theo IFRS 15 (nợ hoàn tiền).</p>` },
    { h: 'Đánh giá phải thu – dự phòng phải thu khó đòi', html: `
<p>Phải thu ngắn hạn trình bày theo <b>giá trị thuần có thể thu hồi</b> (net realizable value) = Phải thu − Dự phòng phải thu khó đòi.</p>
<ul><li><b>Phương pháp xóa sổ trực tiếp</b>: ghi chi phí khi xác định không thu được – không phù hợp nguyên tắc phù hợp; không chấp nhận theo IFRS (trừ khi không trọng yếu).</li>
<li><b>Phương pháp dự phòng (allowance)</b>: ước tính tổn thất cuối kỳ:
<ul><li><b>Tỷ lệ % trên số dư phải thu</b> hoặc <b>lập bảng phân tích tuổi nợ</b> (aging) → xác định <i>số dư cần có</i> của dự phòng; bút toán điều chỉnh = số dư cần có − số dư hiện có.</li></ul></li></ul>
<div class="formula">Chi phí nợ khó đòi = Số dư dự phòng cần có − Số dư Có hiện tại (+ nếu đang dư Nợ)
Nợ CP nợ khó đòi / Có Dự phòng phải thu khó đòi</div>
<table><tr><th>Nghiệp vụ</th><th>Bút toán</th></tr>
<tr><td>Xóa sổ khoản nợ không thu được</td><td>Nợ Dự phòng / Có Phải thu (không ảnh hưởng chi phí, giá trị thuần)</td></tr>
<tr><td>Thu hồi khoản đã xóa sổ</td><td>Nợ Phải thu / Có Dự phòng; sau đó Nợ Tiền / Có Phải thu</td></tr></table>
<p><b>Ví dụ (P7.3 Manilow):</b> dự phòng cần có = 300.000×2% + 100.000×10% + 80.000×15% + 40.000×20% + 20.000×45% + 15.000×100% = <b>60.000</b>; số dư hiện có 40.000 → ghi chi phí <b>20.000</b>; phải thu thuần = 555.000 − 60.000 = 495.000.</p>` },
    { h: 'Thương phiếu phải thu', html: `
<ul><li><b>Thương phiếu có lãi suất</b> (interest-bearing): lãi suất ghi trên phiếu = lãi suất thị trường → ghi nhận theo mệnh giá.</li>
<li><b>Thương phiếu không lãi suất</b> (zero-interest-bearing): ghi nhận theo <b>giá trị hiện tại</b>; chênh lệch mệnh giá – PV là doanh thu lãi phân bổ theo phương pháp lãi suất thực tế.</li>
<li>Khi lãi suất ghi trên phiếu ≠ lãi suất thị trường → ghi theo PV các dòng tiền chiết khấu theo lãi suất thị trường (chiết khấu/phụ trội).</li></ul>
<div class="formula">Lãi = Mệnh giá × Lãi suất năm × Thời gian (tháng/12)</div>
<div class="je">BE7.7 Milner – thương phiếu $30.000, 6 tháng, 6%
01/11/2022 Nợ Thương phiếu phải thu 30.000 / Có Doanh thu 30.000
31/12/2022 Nợ Lãi phải thu 300 / Có Doanh thu lãi 300     (30.000×6%×2/12)
01/05/2023 Nợ Tiền 30.900
             Có Thương phiếu phải thu 30.000
             Có Lãi phải thu 300
             Có Doanh thu lãi 600                         (30.000×6%×4/12)</div>` },
    { h: 'Chuyển nhượng phải thu và phân tích', html: `
<ul><li><b>Vay có bảo đảm (secured borrowing):</b> dùng phải thu làm tài sản thế chấp; phải thu vẫn trên sổ, ghi nhận khoản vay.</li>
<li><b>Bán phải thu (factoring):</b>
<ul><li><i>Không truy đòi (without recourse)</i>: bên mua chịu rủi ro không thu được → xóa phải thu, ghi lỗ do bán phải thu (phí + khoản giữ lại).</li>
<li><i>Có truy đòi (with recourse)</i>: bên bán bảo đảm khoản không thu được → ghi nhận nợ truy đòi; theo IFRS 9 nếu vẫn giữ phần lớn rủi ro và lợi ích → không dừng ghi nhận, coi là vay có bảo đảm.</li></ul></li></ul>
<div class="formula">Vòng quay phải thu = Doanh thu thuần ÷ Phải thu thuần bình quân
Kỳ thu tiền bình quân = 365 ÷ Vòng quay phải thu</div>
<p><b>Trình bày:</b> tách phải thu thương mại và phi thương mại, ngắn hạn và dài hạn; thuyết minh phải thu bị cầm cố, rủi ro tín dụng tập trung; dự phòng trình bày như khoản giảm trừ.</p>` }
  ],
  quiz: [
    { q: 'Khoản nào sau đây được báo cáo là "Tiền và tương đương tiền"?', o: ['Séc ghi lùi ngày (postdated check)', 'Tem bưu chính', 'Tín phiếu kho bạc thời hạn gốc 2 tháng', 'Tạm ứng cho công ty con'], a: 2, e: 'Thời hạn gốc ≤ 3 tháng → tương đương tiền. Séc lùi ngày, tạm ứng là phải thu; tem là chi phí trả trước.' },
    { q: 'E7.2 (1): TGNH không kỳ hạn $925.000; chứng chỉ tiền gửi $1.400.000; tạm ứng cho công ty con $980.000; tiền đặt cọc điện $180. Số báo cáo là tiền:', o: ['$925.000', '$2.325.000', '$1.905.180', '$925.180'], a: 0, e: 'CD là đầu tư ngắn hạn; tạm ứng công ty con là phải thu; tiền cọc là phải thu/tài sản khác.' },
    { q: 'E7.2 (2): TGNH $500.000; thấu chi $17.000 của tài khoản khác cùng ngân hàng; quỹ chìm trái phiếu $200.000; quỹ tiền mặt $300; tiền xu và tiền mặt $1.350. Tiền báo cáo:', o: ['$501.650', '$484.650', '$684.650', '$500.000'], a: 1, e: '500.000 − 17.000 + 300 + 1.350 = 484.650; thấu chi cùng ngân hàng được bù trừ; quỹ chìm là đầu tư dài hạn.' },
    { q: 'E7.2 (4): TGNH $42.000; quỹ thị trường tiền tệ có quyền viết séc $48.000; séc NSF của khách $800. Tiền báo cáo:', o: ['$42.000', '$90.000', '$90.800', '$42.800'], a: 1, e: 'Quỹ thị trường tiền tệ có quyền viết séc là tiền; séc NSF là phải thu.' },
    { q: 'Séc NSF (không đủ tiền) nhận được từ khách hàng được phân loại là:', o: ['Tiền', 'Phải thu', 'Chi phí', 'Nợ phải trả'], a: 1, e: 'Ghi lại khoản phải thu khách hàng.' },
    { q: 'E7.5: Bán £2.000, điều khoản 2/10, n/60, ghi theo phương pháp gộp; khách trả trong thời hạn chiết khấu. Số tiền thu được:', o: ['£2.000', '£1.960', '£1.910', '£2.090'], a: 1, e: '2.000 × 98% = 1.960; ghi Nợ Chiết khấu bán hàng 40.' },
    { q: 'E7.5 (b): Ghi theo phương pháp thuần, khách trả ngày 29/7 (quá hạn chiết khấu). Khoản 40 được ghi:', o: ['Nợ Chiết khấu bán hàng', 'Có Chiết khấu bán hàng bị bỏ lỡ (thu nhập)', 'Có Doanh thu bán hàng', 'Không ghi'], a: 1, e: 'Nợ Tiền 2.000 / Có Phải thu 1.960 / Có CK bán hàng bị bỏ lỡ 40.' },
    { q: 'P7.3 Manilow: Dự phòng phải thu khó đòi cần có cuối năm theo bảng tuổi nợ là:', o: ['$40.000', '$55.500', '$60.000', '$20.000'], a: 2, e: '6.000 + 10.000 + 12.000 + 8.000 + 9.000 + 15.000 = 60.000.' },
    { q: 'P7.3 Manilow: Dự phòng hiện có số dư Có $40.000. Chi phí nợ khó đòi ghi nhận:', o: ['$60.000', '$20.000', '$100.000', '$40.000'], a: 1, e: '60.000 − 40.000 = 20.000 → LN trước thuế giảm 20.000.' },
    { q: 'Nếu dự phòng phải thu khó đòi trước điều chỉnh có số dư NỢ 5.000 và số dư cần có là 60.000, chi phí nợ khó đòi là:', o: ['55.000', '60.000', '65.000', '5.000'], a: 2, e: '60.000 + 5.000 = 65.000.' },
    { q: 'Bút toán xóa sổ một khoản phải thu khó đòi theo phương pháp dự phòng ảnh hưởng:', o: ['Tăng chi phí nợ khó đòi', 'Giảm giá trị thuần phải thu', 'Không ảnh hưởng giá trị thuần phải thu và chi phí', 'Tăng doanh thu'], a: 2, e: 'Nợ Dự phòng / Có Phải thu – cả hai cùng giảm.' },
    { q: 'BE7.7 Milner: Thương phiếu $30.000, 6%, 6 tháng từ 1/11/2022. Lãi dồn tích 31/12/2022:', o: ['$300', '$900', '$150', '$1.800'], a: 0, e: '30.000 × 6% × 2/12 = 300.' },
    { q: 'BE7.7 Milner: Ngày 1/5/2023 nhận thương phiếu và lãi, doanh thu lãi năm 2023 ghi nhận:', o: ['$900', '$600', '$300', '$0'], a: 1, e: '30.000 × 6% × 4/12 = 600 (tổng thu 30.900).' },
    { q: 'P7.7 Arden: Thương phiếu $120.000, 8%, 2 năm từ 1/10/2022, trả lãi 1/10 hằng năm. Doanh thu lãi năm 2023:', o: ['$9.600', '$7.200', '$2.400', '$12.000'], a: 0, e: '7.200 (1/1–30/9) + 2.400 (1/10–31/12) = 9.600.' },
    { q: 'Thương phiếu phải thu không lãi suất được ghi nhận ban đầu theo:', o: ['Mệnh giá', 'Giá trị hiện tại của dòng tiền chiết khấu theo lãi suất thị trường', 'Giá trị tương lai', 'Giá trị thanh lý'], a: 1, e: 'Chênh lệch là doanh thu lãi phân bổ theo lãi suất thực tế.' },
    { q: 'Phương pháp xóa sổ trực tiếp không được chấp nhận theo IFRS vì:', o: ['Quá phức tạp', 'Vi phạm nguyên tắc phù hợp và trình bày phải thu cao hơn giá trị có thể thu hồi', 'Làm giảm lợi nhuận', 'Cần nhiều ước tính'], a: 1, e: 'Chi phí ghi nhận muộn, không cùng kỳ với doanh thu.' },
    { q: 'Bán phải thu không truy đòi (factoring without recourse):', o: ['Phải thu vẫn trên sổ', 'Dừng ghi nhận phải thu, ghi nhận lỗ do bán phải thu', 'Ghi nhận khoản vay', 'Không ghi sổ'], a: 1, e: 'Bên mua chịu rủi ro tín dụng → chuyển giao phải thu.' },
    { q: 'Doanh thu thuần 800.000; phải thu thuần đầu năm 90.000, cuối năm 110.000. Vòng quay phải thu và kỳ thu tiền bình quân (365 ngày):', o: ['8 lần; 45,6 ngày', '7,27 lần; 50,2 ngày', '8,89 lần; 41 ngày', '10 lần; 36,5 ngày'], a: 0, e: '800.000 / 100.000 = 8; 365/8 = 45,6 ngày.' }
  ],
  exercises: [
    { id: 'c8e1', tag: 'E7.2', title: 'Xác định số dư tiền', q: '<p>Các tình huống độc lập; xác định số báo cáo là tiền, giải thích các khoản không phải tiền:</p><ol><li>TGNH không kỳ hạn $925.000; chứng chỉ tiền gửi $1.400.000; tạm ứng cho công ty con $980.000; tiền đặt cọc cho công ty điện lực $180.</li><li>TGNH $500.000; thấu chi $17.000 của tài khoản đặc biệt tại cùng ngân hàng; quỹ thanh toán trái phiếu $200.000; quỹ tiền mặt $300; tiền xu và tiền mặt $1.350.</li><li>TGNH $590.000; séc trả sau $11.000; $100.000 bị hạn chế do yêu cầu duy trì số dư tối thiểu; séc bảo chi của khách $9.800; tem bưu chính $620.</li><li>TGNH $42.000; quỹ thị trường tiền tệ có quyền viết séc $48.000; séc NSF nhận từ khách $800.</li><li>TGNH $700.000; tiền dành cho mở rộng nhà máy $500.000; trái phiếu kho bạc ngắn hạn $180.000; tiền nhận ứng trước từ khách $900 (chưa gồm trong số dư TGNH); tạm ứng $7.000 cho giám đốc; tiền đặt cọc hoàn lại $26.000 cho chính phủ đảm bảo hợp đồng xây dựng.</li></ol>',
      sol: '<ol><li><b>$925.000</b>. CD: đầu tư ngắn hạn (nếu thời hạn gốc ≤ 3 tháng thì là tương đương tiền); tạm ứng công ty con: phải thu; tiền đặt cọc: phải thu/tài sản khác.</li><li><b>$484.650</b> = 500.000 − 17.000 + 300 + 1.350 (thấu chi cùng ngân hàng được bù trừ). Quỹ thanh toán trái phiếu: đầu tư dài hạn.</li><li><b>$499.800</b> = 590.000 − 100.000 + 9.800; khoản bù trừ $100.000 trình bày riêng là tiền bị hạn chế (và thuyết minh). Séc trả sau: phải thu; tem: chi phí trả trước.</li><li><b>$90.000</b> = 42.000 + 48.000. Séc NSF: phải thu.</li><li><b>$700.900</b> = 700.000 + 900. Tiền mở rộng nhà máy: tài sản dài hạn (tiền bị hạn chế); trái phiếu kho bạc: đầu tư ngắn hạn (tương đương tiền nếu thời hạn gốc ≤ 3 tháng); tạm ứng giám đốc: phải thu; tiền đặt cọc: phải thu/tài sản khác.</li></ol>' },
    { id: 'c8e2', tag: 'BE7.7', title: 'Thương phiếu ngắn hạn – Milner', q: '<p>Ngày 01/11/2022, Milner bán hàng $30.000 cho Tung Decorators, nhận thương phiếu $30.000, kỳ hạn 6 tháng, lãi 6%/năm. Ghi bút toán ngày 01/11/2022, bút toán điều chỉnh 31/12/2022 và bút toán ngày 01/05/2023 nhận thương phiếu và lãi.</p>',
      sol: '<p>01/11/2022: Nợ Thương phiếu phải thu 30.000 / Có Doanh thu 30.000.<br>31/12/2022: Nợ Lãi phải thu 300 / Có Doanh thu lãi 300.<br>01/05/2023: Nợ Tiền 30.900 / Có Thương phiếu phải thu 30.000 / Có Lãi phải thu 300 / Có Doanh thu lãi 600.</p>' },
    { id: 'c8e3', tag: 'E7.5', title: 'Doanh thu gộp và doanh thu thuần – Bolton', q: '<p>Ngày 03/06, Bolton bán cho Arquette hàng giá £2.000, điều khoản 2/10, n/60. Arquette nhận hóa đơn vận chuyển £90 (n/30) ngày 08/06 từ John Booth Transport. Ngày 12/06, Bolton nhận séc thanh toán số dư đến hạn từ Arquette.</p><p>a. Ghi bút toán tại Bolton: (1) theo giá gộp; (2) theo giá sau chiết khấu. b. Ghi bút toán trường hợp (a)(2) nếu Arquette thanh toán ngày 29/07.</p>',
      sol: '<p><b>(1) Gộp:</b> 03/06 Nợ Phải thu 2.000 / Có Doanh thu 2.000. 12/06 Nợ Tiền 1.960; Nợ Chiết khấu bán hàng 40 / Có Phải thu 2.000.</p><p><b>(2) Thuần:</b> 03/06 Nợ Phải thu 1.960 / Có Doanh thu 1.960. 12/06 Nợ Tiền 1.960 / Có Phải thu 1.960.</p><p>Hóa đơn vận chuyển £90 là của Arquette với bên vận chuyển → Bolton không ghi.</p><p><b>b.</b> 29/07: Nợ Tiền 2.000 / Có Phải thu 1.960 / Có Chiết khấu bán hàng bị bỏ lỡ 40.</p>' },
    { id: 'c8e4', tag: 'P7.3', title: 'Dự phòng nợ khó đòi theo tuổi nợ – Manilow', q: '<p>Trước điều chỉnh cuối năm, Phải thu KH của Manilow $555.000; Dự phòng phải thu khó đòi dư Có $40.000. Bảng tuổi nợ (số tiền / khả năng thu hồi): Dưới 16 ngày 300.000 / 0,98; 16–30 ngày 100.000 / 0,90; 31–45 ngày 80.000 / 0,85; 46–60 ngày 40.000 / 0,80; 61–75 ngày 20.000 / 0,55; trên 75 ngày 15.000 / 0,00.</p><p>a. Số dư thích hợp của dự phòng cuối năm? b. Trình bày phải thu trên BC tình hình tài chính? c. Tác động của điều chỉnh đến LN trước thuế?</p>',
      sol: '<p>a. 300.000×2% = 6.000; 100.000×10% = 10.000; 80.000×15% = 12.000; 40.000×20% = 8.000; 20.000×45% = 9.000; 15.000×100% = 15.000 → <b>60.000</b>.</p><p>b. Phải thu khách hàng 555.000; trừ Dự phòng phải thu khó đòi (60.000); Phải thu thuần <b>495.000</b> (tài sản ngắn hạn).</p><p>c. Nợ Chi phí nợ khó đòi 20.000 / Có Dự phòng 20.000 → LN trước thuế <b>giảm 20.000</b>.</p>' },
    { id: 'c8e5', tag: 'P7.7', title: 'Thương phiếu dài hạn – Arden', q: '<p>Ngày 1/10/2022, Arden bán máy thu hoạch cho Valco Brothers, nhận thương phiếu kỳ hạn 2 năm, $120.000, lãi 8% (bằng lãi suất thị trường), trả lãi hằng năm vào 1/10. Arden lập BCTC theo năm dương lịch. Ghi các bút toán trong suốt thời gian nắm giữ thương phiếu.</p>',
      sol: '<p>1/10/2022: Nợ Thương phiếu phải thu 120.000 / Có Doanh thu 120.000.<br>31/12/2022: Nợ Lãi phải thu 2.400 / Có Doanh thu lãi 2.400 (120.000×8%×3/12).<br>1/10/2023: Nợ Tiền 9.600 / Có Lãi phải thu 2.400 / Có Doanh thu lãi 7.200.<br>31/12/2023: Nợ Lãi phải thu 2.400 / Có Doanh thu lãi 2.400.<br>1/10/2024: Nợ Tiền 129.600 / Có Thương phiếu phải thu 120.000 / Có Lãi phải thu 2.400 / Có Doanh thu lãi 7.200.</p>' }
  ]
});
