CHAPTERS.push({
  id: 'ch10', num: 10, short: 'HTK – vấn đề bổ sung',
  title: 'Hàng tồn kho: các vấn đề đo lường bổ sung',
  desc: 'Giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện (LCNRV), cam kết mua hàng, đo lường theo NRV, phân bổ theo giá bán tương đối, phương pháp lợi nhuận gộp, phương pháp giá bán lẻ, trình bày và phân tích HTK.',
  docs: [
    { type: 'Slide', file: '10-Slides VN HTK bo sung ch9.pdf' },
    { type: 'Giáo trình', file: 'ch Textbook Inventory Other measurement issues.pdf' },
    { type: 'Bài tập', file: '10-Bai tap HTK bo sung.pdf' }
  ],
  theory: [
    { h: 'Giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện (LCNRV)', html: `
<p>IAS 2 / VAS 02: HTK được đo lường theo <b>giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện</b>. Khi giá trị tài sản giảm dưới giá gốc, phải ghi giảm để không phóng đại tài sản và ghi nhận khoản lỗ vào kỳ phát sinh.</p>
<div class="formula">NRV = Giá bán ước tính trong điều kiện kinh doanh bình thường − Chi phí ước tính để hoàn thành − Chi phí ước tính cần thiết để bán</div>
<ul><li><b>Phạm vi áp dụng:</b> thường theo <b>từng mặt hàng</b> (item-by-item) – phổ biến nhất và thận trọng nhất; có thể theo nhóm hàng tương tự (category); <u>không</u> áp dụng theo tổng HTK.</li>
<li><b>Nguyên vật liệu:</b> không ghi giảm nếu thành phẩm chứa NVL đó dự kiến bán bằng hoặc cao hơn giá gốc.</li>
<li><b>Hoàn nhập:</b> khi NRV tăng trở lại, được hoàn nhập khoản ghi giảm, tối đa bằng số đã ghi giảm (không vượt giá gốc ban đầu). US GAAP không cho hoàn nhập.</li></ul>` },
    { h: 'Ghi nhận khoản giảm giá HTK: phương pháp giá vốn và phương pháp lỗ', html: `
<p>Ví dụ: giá gốc 82.000, NRV 70.000 → giảm 12.000.</p>
<table><tr><th>Phương pháp giá vốn (COGS method)</th><th>Phương pháp lỗ (loss method)</th></tr>
<tr><td><div class="je">Nợ Giá vốn hàng bán 12.000
   Có Hàng tồn kho 12.000</div>(ghi trực tiếp; khoản lỗ ẩn trong giá vốn)</td>
<td><div class="je">Nợ Lỗ do giảm giá HTK 12.000
   Có Dự phòng giảm giá HTK 12.000</div>(dùng tài khoản điều chỉnh giảm – allowance; khoản lỗ trình bày riêng)</td></tr></table>
<div class="note">Theo chế độ kế toán Việt Nam (TT 200): Nợ TK 632 / Có TK 2294 “Dự phòng giảm giá hàng tồn kho”; hoàn nhập ghi ngược lại.</div>` },
    { h: 'Cam kết mua hàng và đo lường theo NRV', html: `
<ul><li><b>Cam kết mua hàng không hủy ngang</b> (purchase commitments): nếu giá thị trường giảm dưới giá hợp đồng, ghi nhận <b>tổn thất</b> và <b>nợ phải trả</b> (dự phòng hợp đồng có rủi ro lớn – onerous contract): Nợ Lỗ do cam kết mua / Có Nợ phải trả từ cam kết mua. Khi nhận hàng: Nợ Mua hàng (theo giá thị trường), Nợ Nợ phải trả cam kết / Có Tiền.</li>
<li><b>Đo lường theo NRV (vượt giá gốc):</b> cho phép với nông sản sau thu hoạch, khoáng sản, kim loại quý khi có thị trường hoạt động và chi phí bán không đáng kể; hàng của nhà kinh doanh môi giới hàng hóa (broker-traders) đo theo giá trị hợp lý trừ chi phí bán.</li>
<li><b>Tài sản sinh học</b> (IAS 41): đo theo giá trị hợp lý trừ chi phí bán; thay đổi ghi vào lãi/lỗ; nông sản tại thời điểm thu hoạch trở thành HTK với giá gốc = FV − chi phí bán.</li>
<li><b>Phân bổ theo giá bán tương đối</b> (relative sales value): mua gộp một lô (ví dụ đất chia lô) → phân bổ giá gốc theo tỷ lệ giá bán của từng phần.</li></ul>` },
    { h: 'Phương pháp lợi nhuận gộp (gross profit method)', html: `
<p>Dùng để ước tính HTK khi không kiểm kê được (báo cáo giữa kỳ, hỏa hoạn, thiên tai, kiểm tra tính hợp lý của kiểm kê). <b>Không được chấp nhận</b> cho BCTC năm.</p>
<div class="formula">Giá vốn ước tính = Doanh thu thuần × (1 − Tỷ lệ LN gộp trên doanh thu)
HTK cuối kỳ ước tính = Hàng có sẵn để bán − Giá vốn ước tính
Quy đổi markup trên giá gốc sang tỷ lệ trên giá bán: % trên giá bán = markup / (1 + markup)
   ví dụ: 25% trên giá gốc → 20% trên giá bán; 33⅓% trên giá gốc → 25% trên giá bán</div>
<p><b>Ví dụ E9.14 Astaire:</b> hàng có sẵn 818.000; doanh thu thuần 930.000. (1) LN gộp 25% doanh thu: giá vốn 697.500 → HTK 120.500. (2) Markup 25% trên giá gốc (= 20% doanh thu): giá vốn 744.000 → HTK 74.000.</p>` },
    { h: 'Phương pháp giá bán lẻ (retail inventory method)', html: `
<p>Các DN bán lẻ theo dõi hàng theo giá bán; quy đổi về giá gốc bằng <b>tỷ lệ giá gốc/giá bán</b>.</p>
<ul><li><b>Markup</b> (tăng giá thêm) và <b>markup cancellation</b> (hủy tăng giá); <b>markdown</b> (giảm giá) và <b>markdown cancellation</b> (hủy giảm giá).</li>
<li><b>Phương pháp truyền thống (conventional – LCNRV xấp xỉ):</b> tỷ lệ = giá gốc / giá bán, trong đó mẫu số gồm hàng có sẵn theo giá bán + markup thuần, <u>không</u> trừ markdown thuần → tỷ lệ thấp hơn, HTK thận trọng hơn.</li>
<li><b>Phương pháp giá gốc:</b> mẫu số trừ cả markdown.</li>
<li>Hàng bán trả lại cộng lại vào doanh thu; chiết khấu cho nhân viên và hao hụt thông thường trừ vào giá bán của HTK cuối kỳ (không tính vào tỷ lệ); hao hụt bất thường trừ cả theo giá gốc và giá bán.</li></ul>
<div class="formula">HTK cuối kỳ theo giá bán = Hàng có sẵn theo giá bán (± markups/markdowns) − Doanh thu thuần
HTK cuối kỳ theo giá gốc = HTK cuối kỳ theo giá bán × Tỷ lệ giá gốc/giá bán</div>
<p><b>BE9-10 Boyne:</b> tỷ lệ 132.000/200.000 = 66%; HTK theo giá bán 200.000 − 154.000 = 46.000 → giá gốc 30.360.</p>` },
    { h: 'Trình bày và phân tích', html: `
<ul><li>Thuyết minh: chính sách kế toán HTK (phương pháp tính giá), giá trị ghi sổ theo từng loại, giá trị HTK ghi nhận là chi phí trong kỳ, số ghi giảm và hoàn nhập (lý do), HTK dùng để cầm cố/thế chấp.</li></ul>
<div class="formula">Vòng quay HTK = Giá vốn hàng bán / HTK bình quân
Số ngày tồn kho bình quân = 365 / Vòng quay HTK</div>
<p><b>BE9-11 Inditex:</b> HTK bình quân ≈ 1.439.153 (nghìn €) → vòng quay ≈ 4,51 lần; ≈ 81 ngày.</p>
<div class="key">Vòng quay cao → bán nhanh, ít vốn đọng nhưng có nguy cơ hết hàng; vòng quay thấp → tồn kho nhiều, chi phí lưu kho, rủi ro lỗi thời.</div>` }
  ],
  quiz: [
    { q: 'Theo IAS 2, HTK được đo lường theo:', o: ['Giá gốc', 'Giá trị hợp lý', 'Giá thấp hơn giữa giá gốc và giá trị thuần có thể thực hiện', 'Giá thị trường hiện hành'], a: 2, e: 'LCNRV.' },
    { q: 'Giá trị thuần có thể thực hiện bằng:', o: ['Giá bán ước tính', 'Giá bán ước tính − chi phí hoàn thành − chi phí bán', 'Giá thay thế hiện hành', 'Giá gốc + lợi nhuận bình thường'], a: 1, e: 'NRV = giá bán ước tính trừ chi phí hoàn thành và chi phí bán.' },
    { q: 'Hàng có giá gốc 950, giá bán 1.000, chi phí bán ước tính 80. Giá trị ghi sổ theo LCNRV:', o: ['950', '920', '1.000', '870'], a: 1, e: 'NRV = 920 < 950 → ghi 920.' },
    { q: 'Cách áp dụng LCNRV phổ biến và thận trọng nhất:', o: ['Theo tổng HTK', 'Theo từng mặt hàng', 'Theo nhóm hàng', 'Theo kho'], a: 1, e: 'Từng mặt hàng không cho phép bù trừ tăng/giảm giữa các mặt hàng.' },
    { q: 'Theo IFRS, khi NRV tăng trở lại sau khi đã ghi giảm HTK:', o: ['Không được hoàn nhập', 'Hoàn nhập không giới hạn', 'Hoàn nhập tối đa bằng số đã ghi giảm', 'Ghi vào OCI'], a: 2, e: 'Không được vượt giá gốc ban đầu.' },
    { q: 'Theo phương pháp lỗ (loss method), bút toán ghi giảm HTK là:', o: ['Nợ Giá vốn / Có HTK', 'Nợ Lỗ giảm giá HTK / Có Dự phòng giảm giá HTK', 'Nợ HTK / Có Thu nhập', 'Nợ Dự phòng / Có Giá vốn'], a: 1, e: 'Khoản lỗ trình bày riêng, dùng tài khoản điều chỉnh giảm.' },
    { q: 'Doanh nghiệp có cam kết mua không hủy ngang giá 640.000, giá thị trường cuối năm 600.000. Kế toán cần:', o: ['Không ghi gì, chỉ thuyết minh', 'Ghi lỗ 40.000 và nợ phải trả', 'Ghi giảm HTK 40.000', 'Ghi thu nhập 40.000'], a: 1, e: 'Hợp đồng có rủi ro lớn → ghi nhận lỗ và nợ phải trả.' },
    { q: 'Markup 25% trên giá gốc tương đương tỷ lệ LN gộp trên doanh thu:', o: ['25%', '20%', '33,3%', '18%'], a: 1, e: '0,25/1,25 = 20%.' },
    { q: 'E9.14 Astaire: Hàng có sẵn 818.000; doanh thu thuần 930.000; LN gộp 25% doanh thu. HTK cuối kỳ ước tính:', o: ['74.000', '120.500', '111.500', '97.500'], a: 1, e: 'Giá vốn = 930.000 × 75% = 697.500 → 818.000 − 697.500 = 120.500.' },
    { q: 'E9.14 Astaire: như trên nhưng markup 25% trên giá gốc. HTK cuối kỳ:', o: ['74.000', '120.500', '50.000', '86.000'], a: 0, e: 'Giá vốn = 930.000/1,25 = 744.000 → 74.000.' },
    { q: 'E9.15 Zidek: Hàng có sẵn 131.000; doanh thu thuần 120.000 (sau khi trừ trả lại); hàng không bị cháy theo giá gốc 10.900. Markup 33⅓% trên giá gốc. Thiệt hại do cháy:', o: ['30.100', '40.100', '41.000', '51.000'], a: 0, e: 'LN gộp = 25% doanh thu → giá vốn 90.000 → HTK 41.000 − 10.900 = 30.100.' },
    { q: 'Phương pháp lợi nhuận gộp KHÔNG được dùng để:', o: ['Lập báo cáo giữa niên độ', 'Ước tính thiệt hại do hỏa hoạn', 'Xác định HTK cho BCTC năm', 'Kiểm tra tính hợp lý của số kiểm kê'], a: 2, e: 'Chỉ là phương pháp ước tính.' },
    { q: 'BE9-10 Boyne: Hàng có sẵn theo giá gốc 132.000, theo giá bán 200.000; doanh thu 154.000. HTK cuối kỳ theo giá gốc (phương pháp bán lẻ):', o: ['46.000', '30.360', '33.000', '22.000'], a: 1, e: '66% × 46.000 = 30.360.' },
    { q: 'Theo phương pháp bán lẻ truyền thống (xấp xỉ LCNRV), tỷ lệ giá gốc/giá bán được tính:', o: ['Sau khi trừ markdown thuần', 'Bao gồm markup thuần nhưng chưa trừ markdown thuần', 'Không gồm markup', 'Chỉ dựa vào HTK đầu kỳ'], a: 1, e: 'Không trừ markdown làm mẫu số lớn hơn → tỷ lệ thấp hơn → HTK thận trọng.' },
    { q: 'Chiết khấu cho nhân viên trong phương pháp bán lẻ được:', o: ['Cộng vào giá gốc', 'Trừ như doanh thu (theo giá bán) khi tính HTK cuối kỳ', 'Đưa vào tỷ lệ giá gốc/giá bán', 'Bỏ qua'], a: 1, e: 'Giống doanh thu, trừ vào hàng có sẵn theo giá bán.' },
    { q: 'Vòng quay HTK được tính bằng:', o: ['Doanh thu / HTK cuối kỳ', 'Giá vốn / HTK bình quân', 'HTK bình quân / Giá vốn', '365 / Giá vốn'], a: 1, e: 'Cost of goods sold / average inventory.' },
    { q: 'BE9-11 Inditex: Vòng quay HTK ≈ 4,51 lần. Số ngày tồn kho bình quân xấp xỉ:', o: ['45 ngày', '81 ngày', '90 ngày', '60 ngày'], a: 1, e: '365 / 4,51 ≈ 81 ngày.' },
    { q: 'Mua gộp 1 khu đất 120.000 chia thành 3 lô có giá bán 60.000, 60.000 và 80.000. Giá gốc phân bổ cho lô 80.000:', o: ['40.000', '48.000', '60.000', '80.000'], a: 1, e: '80/200 × 120.000 = 48.000 (giá bán tương đối).' },
    { q: 'Nông sản tại thời điểm thu hoạch (IAS 41) được ghi nhận là HTK theo:', o: ['Giá gốc sản xuất', 'Giá trị hợp lý trừ chi phí bán', 'Giá bán', 'Giá thấp hơn giữa giá gốc và NRV'], a: 1, e: 'FV − costs to sell tại điểm thu hoạch là giá gốc của HTK.' },
    { q: 'Nguyên vật liệu có giá thị trường giảm nhưng thành phẩm dự kiến bán cao hơn giá gốc. Khi đó:', o: ['Phải ghi giảm NVL', 'Không ghi giảm NVL', 'Ghi giảm thành phẩm', 'Ghi giảm một nửa'], a: 1, e: 'IAS 2 đoạn 32.' }
  ],
  exercises: [
    { id: 'c10e1', tag: 'BE9-10', title: 'Phương pháp giá bán lẻ – Boyne', q: '<p>Boyne Ltd. (số liệu tóm tắt – xem đề đầy đủ trong tab Tài liệu): hàng có sẵn để bán (HTK đầu kỳ + mua thuần) theo giá gốc 132.000, theo giá bán 200.000; doanh thu thuần 154.000. Ước tính HTK cuối kỳ theo giá gốc bằng phương pháp giá bán lẻ.</p>',
      sol: '<p>Hàng có sẵn: giá gốc 132.000; giá bán 200.000 → tỷ lệ 66%.</p><p>HTK cuối kỳ theo giá bán = 200.000 − 154.000 = 46.000.</p><p>HTK cuối kỳ theo giá gốc = 46.000 × 66% = <b>30.360</b>.</p>' },
    { id: 'c10e2', tag: 'BE9-11', title: 'Vòng quay HTK – Inditex', q: '<p>Inditex (nghìn €, số liệu tóm tắt – đối chiếu đề gốc trong tab Tài liệu): HTK bình quân ≈ 1.439.153; giá vốn hàng bán ≈ 6.493.000. Tính vòng quay HTK và số ngày tồn kho bình quân.</p>',
      sol: '<p>HTK bình quân = (HTK đầu kỳ + HTK cuối kỳ)/2 ≈ 1.439.153.</p><p>Vòng quay = 6.493.000 / 1.439.153 ≈ <b>4,51 lần</b>.</p><p>Số ngày = 365 / 4,51 ≈ <b>81 ngày</b>.</p><p class="note">Nếu số liệu giá vốn trong file bài tập khác, áp dụng cùng công thức.</p>' },
    { id: 'c10e3', tag: 'E9.14', title: 'Phương pháp lợi nhuận gộp – Astaire', q: '<p>Astaire Company (số liệu tóm tắt – xem đề đầy đủ trong tab Tài liệu): tổng giá gốc hàng có sẵn để bán (HTK đầu kỳ + mua thuần + vận chuyển vào) là 818.000; doanh thu thuần (sau hàng bán trả lại) là 930.000. Ước tính HTK cuối kỳ nếu:</p><ol><li>Tỷ lệ LN gộp là 25% trên doanh thu;</li><li>Markup 25% trên giá gốc.</li></ol>',
      sol: '<p>Hàng có sẵn để bán = 818.000; doanh thu thuần = 930.000.</p><p><b>1.</b> Giá vốn = 930.000 × 75% = 697.500 → HTK cuối kỳ = 818.000 − 697.500 = <b>120.500</b>.</p><p><b>2.</b> Markup 25% trên giá gốc = 20% trên giá bán → giá vốn = 930.000 × 80% = 744.000 → HTK = <b>74.000</b>.</p>' },
    { id: 'c10e4', tag: 'E9.15', title: 'Thiệt hại hỏa hoạn – Zidek', q: '<p>Kho của Zidek bị cháy. Dữ liệu tóm tắt (xem đề đầy đủ trong tab Tài liệu): hàng có sẵn để bán theo giá gốc 131.000; doanh thu thuần 120.000 (sau trả lại). Hàng không bị cháy có giá gốc 10.900. Tính giá trị hàng bị cháy nếu:</p><ol type="a"><li>Markup 33⅓% trên giá gốc;</li><li>Tỷ lệ LN gộp 33⅓% trên doanh thu.</li></ol>',
      sol: '<p><b>a.</b> 33⅓% trên giá gốc = 25% trên giá bán → giá vốn = 120.000 × 75% = 90.000 → HTK ước tính = 131.000 − 90.000 = 41.000 → hàng bị cháy = 41.000 − 10.900 = <b>30.100</b>.</p><p><b>b.</b> Giá vốn = 120.000 × 66⅔% = 80.000 → HTK = 51.000 → hàng bị cháy = 51.000 − 10.900 = <b>40.100</b>.</p>' },
    { id: 'c10e5', tag: 'E9.16', title: 'Ước tính thiệt hại lũ lụt – Castlevania', q: '<p>Castlevania (số liệu tóm tắt – xem đề đầy đủ trong tab Tài liệu): hàng có sẵn để bán theo giá gốc 590.000; doanh thu thuần 626.000. Tỷ lệ LN gộp 30% trên doanh thu. Hàng không bị hư hỏng giá gốc 14.700; hàng hư hỏng còn bán được với giá trị thu hồi 5.300. Tính tổn thất.</p>',
      sol: '<p>Giá vốn ước tính = 626.000 × 70% = 438.200.</p><p>HTK ước tính = 590.000 − 438.200 = 151.800.</p><p>Tổn thất = 151.800 − 14.700 − 5.300 = <b>131.800</b>.</p>' },
    { id: 'c10e6', tag: 'Tự luyện', title: 'LCNRV từng mặt hàng và bút toán', q: '<p>DN có 3 mặt hàng: A (giá gốc 50.000; giá bán ước tính 56.000; chi phí bán 8.000), B (giá gốc 30.000; giá bán 40.000; chi phí bán 4.000), C (giá gốc 20.000; giá bán 19.000; chi phí bán 1.000).</p><ol><li>Xác định giá trị HTK theo LCNRV từng mặt hàng.</li><li>Lập bút toán theo phương pháp giá vốn và phương pháp lỗ.</li><li>Năm sau NRV của A tăng lên 55.000 (hàng chưa bán). Ghi hoàn nhập.</li></ol>',
      sol: '<p><b>1.</b> NRV: A = 48.000 (< 50.000 → 48.000); B = 36.000 (> 30.000 → 30.000); C = 18.000 (< 20.000 → 18.000). Tổng = <b>96.000</b>; giảm giá = 100.000 − 96.000 = 4.000.</p><p><b>2.</b> Giá vốn: Nợ Giá vốn 4.000 / Có HTK 4.000. Phương pháp lỗ: Nợ Lỗ giảm giá HTK 4.000 / Có Dự phòng giảm giá HTK 4.000.</p><p><b>3.</b> Hoàn nhập tối đa phần đã ghi giảm cho A là 2.000 (không vượt giá gốc 50.000): Nợ Dự phòng giảm giá HTK 2.000 / Có Hoàn nhập lỗ giảm giá HTK (hoặc giảm giá vốn) 2.000.</p>' }
  ]
});
