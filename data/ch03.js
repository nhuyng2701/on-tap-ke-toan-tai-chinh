CHAPTERS.push({
  id: 'ch3', num: 3, short: 'Hệ thống thông tin kế toán',
  title: 'Hệ thống thông tin kế toán (The Accounting Information System)',
  desc: 'Thuật ngữ cơ bản, nguyên tắc ghi Nợ – Có, phương trình kế toán, chu trình kế toán: ghi nhật ký, chuyển sổ, bảng cân đối thử, bút toán điều chỉnh, khóa sổ.',
  docs: [ { type: 'Giáo trình', file: 'ch3 Textbook Kieso.pdf' } ],
  theory: [
    { h: 'Thuật ngữ cơ bản', html: `
<table><tr><th>Thuật ngữ</th><th>Ý nghĩa</th></tr>
<tr><td>Sự kiện (event)</td><td>Hoạt động có hậu quả; có thể là bên ngoài (giao dịch với bên thứ ba, thay đổi giá…) hoặc nội bộ (sử dụng máy móc, chuyển NVL vào sản xuất).</td></tr>
<tr><td>Giao dịch (transaction)</td><td>Sự kiện bên ngoài liên quan đến chuyển giao/trao đổi giữa hai hay nhiều đơn vị.</td></tr>
<tr><td>Tài khoản (account)</td><td>Ghi chép có hệ thống tăng/giảm của một khoản mục tài sản, nợ, VCSH, doanh thu, chi phí.</td></tr>
<tr><td>TK thực (real/permanent)</td><td>TK tài sản, nợ phải trả, VCSH – có số dư chuyển sang kỳ sau.</td></tr>
<tr><td>TK danh nghĩa (nominal/temporary)</td><td>Doanh thu, chi phí, cổ tức – được khóa sổ cuối kỳ (số dư về 0).</td></tr>
<tr><td>Sổ cái (ledger)</td><td>Tập hợp tất cả tài khoản; sổ cái tổng hợp (general ledger) và sổ chi tiết (subsidiary ledger).</td></tr>
<tr><td>Nhật ký (journal)</td><td>“Sổ ghi chép ban đầu” – nghiệp vụ ghi theo trình tự thời gian.</td></tr>
<tr><td>Chuyển sổ (posting)</td><td>Chuyển số liệu từ nhật ký vào tài khoản sổ cái.</td></tr>
<tr><td>Bảng cân đối thử (trial balance)</td><td>Danh sách các tài khoản và số dư tại một thời điểm để kiểm tra tổng Nợ = tổng Có.</td></tr>
<tr><td>Bút toán điều chỉnh / khóa sổ</td><td>Điều chỉnh để ghi nhận đúng kỳ theo dồn tích / đưa số dư TK tạm thời về 0, chuyển kết quả vào lợi nhuận giữ lại.</td></tr></table>` },
    { h: 'Nguyên tắc ghi Nợ – Có và phương trình kế toán', html: `
<div class="formula">Tài sản = Nợ phải trả + Vốn chủ sở hữu
VCSH = Vốn cổ phần + Lợi nhuận giữ lại;  LN giữ lại = LN đầu kỳ + Doanh thu − Chi phí − Cổ tức</div>
<table><tr><th>Loại TK</th><th>Tăng</th><th>Giảm</th><th>Số dư thông thường</th></tr>
<tr><td>Tài sản</td><td>Nợ</td><td>Có</td><td>Nợ</td></tr>
<tr><td>Nợ phải trả</td><td>Có</td><td>Nợ</td><td>Có</td></tr>
<tr><td>Vốn cổ phần, LN giữ lại</td><td>Có</td><td>Nợ</td><td>Có</td></tr>
<tr><td>Doanh thu</td><td>Có</td><td>Nợ</td><td>Có</td></tr>
<tr><td>Chi phí</td><td>Nợ</td><td>Có</td><td>Nợ</td></tr>
<tr><td>Cổ tức</td><td>Nợ</td><td>Có</td><td>Nợ</td></tr></table>
<p>Kế toán kép (double-entry): mỗi giao dịch ghi Nợ ít nhất một TK và Có ít nhất một TK với tổng số tiền bằng nhau → phương trình kế toán luôn cân bằng.</p>
<div class="note">Bảng cân đối thử cân bằng <b>không</b> đảm bảo không có sai sót: bỏ sót nghiệp vụ, ghi trùng, ghi sai tài khoản nhưng đúng số tiền, hai sai sót bù trừ nhau… đều không phát hiện được.</div>` },
    { h: 'Chu trình kế toán', html: `
<ol><li>Nhận diện và đo lường giao dịch, sự kiện</li><li>Ghi nhật ký (journalization)</li><li>Chuyển sổ cái (posting)</li><li>Lập bảng cân đối thử (trial balance)</li><li>Bút toán điều chỉnh (adjusting entries)</li><li>Bảng cân đối thử sau điều chỉnh</li><li>Lập báo cáo tài chính (BC thu nhập → BC lợi nhuận giữ lại → BC tình hình tài chính → BC LCTT)</li><li>Bút toán khóa sổ (closing)</li><li>Bảng cân đối thử sau khóa sổ (post-closing trial balance)</li><li>(Tùy chọn) Bút toán đảo (reversing entries) đầu kỳ sau</li></ol>
<p>Bảng tính nháp (worksheet) có thể dùng để tập hợp số liệu điều chỉnh và lập BCTC nhanh – không phải sổ kế toán chính thức.</p>` },
    { h: 'Bút toán điều chỉnh', html: `
<p>Cần thiết để doanh thu được ghi nhận trong kỳ thực hiện nghĩa vụ và chi phí được ghi nhận trong kỳ phát sinh (cơ sở dồn tích, giả định kỳ kế toán). Mỗi bút toán điều chỉnh ảnh hưởng <b>một TK báo cáo thu nhập và một TK báo cáo tình hình tài chính</b> (không bao giờ là Tiền).</p>
<table><tr><th>Loại</th><th>Trước điều chỉnh</th><th>Bút toán</th></tr>
<tr><td><b>Chi phí trả trước</b> (bảo hiểm, vật tư, thuê trả trước, khấu hao)</td><td>Tài sản cao, chi phí thấp</td><td>Nợ Chi phí / Có Tài sản trả trước (hoặc Khấu hao lũy kế)</td></tr>
<tr><td><b>Doanh thu nhận trước</b> (unearned revenue)</td><td>Nợ phải trả cao, doanh thu thấp</td><td>Nợ Doanh thu chưa thực hiện / Có Doanh thu</td></tr>
<tr><td><b>Doanh thu dồn tích</b> (accrued revenue)</td><td>Tài sản thấp, doanh thu thấp</td><td>Nợ Phải thu / Có Doanh thu</td></tr>
<tr><td><b>Chi phí dồn tích</b> (accrued expense: lương, lãi vay)</td><td>Chi phí thấp, nợ thấp</td><td>Nợ Chi phí / Có Phải trả</td></tr></table>
<div class="formula">Lãi vay = Gốc × Lãi suất năm × Thời gian (tháng/12)
Khấu hao đường thẳng = (Nguyên giá − Giá trị thanh lý) / Thời gian sử dụng</div>
<p><b>Khấu hao lũy kế</b> là tài khoản điều chỉnh giảm tài sản (contra asset), số dư Có. Giá trị ghi sổ = Nguyên giá − Khấu hao lũy kế.</p>
<p><b>Nợ khó đòi:</b> Nợ Chi phí nợ khó đòi / Có Dự phòng phải thu khó đòi (contra asset).</p>` },
    { h: 'Bút toán khóa sổ và bút toán đảo', html: `
<div class="je">Nợ Doanh thu (các TK)            xxx
    Có Xác định KQ (Income summary)     xxx
Nợ Xác định KQ                    xxx
    Có Các TK chi phí                   xxx
Nợ Xác định KQ (nếu lãi)          xxx
    Có Lợi nhuận giữ lại                xxx
Nợ Lợi nhuận giữ lại              xxx
    Có Cổ tức                           xxx</div>
<p><b>Bút toán đảo</b> (reversing): lập đầu kỳ sau, đảo ngược các bút toán điều chỉnh dồn tích (accruals) để đơn giản hóa ghi chép nghiệp vụ thu/chi tiếp theo. Không bắt buộc.</p>
<p><b>Ví dụ:</b> 31/12 trích trước lương 4.000 (Nợ CP lương / Có Phải trả lương). Ngày 1/1 đảo: Nợ Phải trả lương / Có CP lương 4.000. Ngày 5/1 trả lương 10.000: Nợ CP lương 10.000 / Có Tiền 10.000 → CP lương kỳ mới = 6.000 (đúng).</p>` }
  ],
  quiz: [
    { q: 'Tài khoản nào sau đây là tài khoản danh nghĩa (tạm thời)?', o: ['Phải thu khách hàng', 'Lợi nhuận giữ lại', 'Doanh thu dịch vụ', 'Khấu hao lũy kế'], a: 2, e: 'Doanh thu, chi phí, cổ tức là tài khoản tạm thời, khóa sổ cuối kỳ.' },
    { q: 'Tài khoản nào có số dư thông thường bên Nợ?', o: ['Doanh thu chưa thực hiện', 'Cổ tức', 'Phải trả người bán', 'Vốn cổ phần'], a: 1, e: 'Cổ tức làm giảm VCSH nên tăng bên Nợ, số dư Nợ.' },
    { q: 'Bảng cân đối thử cân bằng chứng tỏ:', o: ['Không có sai sót nào', 'Tổng số dư Nợ bằng tổng số dư Có', 'Mọi nghiệp vụ đã được ghi sổ', 'BCTC đã đúng'], a: 1, e: 'Chỉ kiểm tra cân bằng Nợ – Có; nhiều sai sót không phát hiện được.' },
    { q: 'Sai sót nào sẽ làm bảng cân đối thử KHÔNG cân bằng?', o: ['Bỏ sót toàn bộ một nghiệp vụ', 'Ghi nhầm tài khoản nhưng đúng bên Nợ/Có', 'Chuyển sổ một khoản Nợ 500 thành Nợ 50, bên Có ghi đúng 500', 'Ghi trùng một nghiệp vụ hai lần'], a: 2, e: 'Chỉ sai lệch một bên làm tổng Nợ ≠ tổng Có.' },
    { q: 'Bút toán điều chỉnh không bao giờ liên quan đến tài khoản:', o: ['Doanh thu', 'Chi phí', 'Tiền', 'Phải thu'], a: 2, e: 'Bút toán điều chỉnh ghi nhận dồn tích/phân bổ; không liên quan Tiền.' },
    { q: 'Công ty trả trước 12.000 tiền bảo hiểm 12 tháng từ 1/10. Bút toán điều chỉnh 31/12 là:', o: ['Nợ CP bảo hiểm 3.000 / Có Bảo hiểm trả trước 3.000', 'Nợ CP bảo hiểm 9.000 / Có Bảo hiểm trả trước 9.000', 'Nợ Bảo hiểm trả trước 3.000 / Có Tiền 3.000', 'Không cần điều chỉnh'], a: 0, e: '12.000 × 3/12 = 3.000 đã sử dụng trong năm.' },
    { q: 'Nhận trước 6.000 tiền dịch vụ 6 tháng từ 1/11 (ghi vào Doanh thu chưa thực hiện). Điều chỉnh 31/12:', o: ['Nợ DT chưa thực hiện 2.000 / Có Doanh thu dịch vụ 2.000', 'Nợ Doanh thu dịch vụ 2.000 / Có DT chưa thực hiện 2.000', 'Nợ Tiền 2.000 / Có Doanh thu 2.000', 'Nợ DT chưa thực hiện 4.000 / Có Doanh thu 4.000'], a: 0, e: 'Đã thực hiện 2 tháng: 6.000 × 2/6 = 2.000.' },
    { q: 'Thương phiếu phải trả 60.000, lãi 10%/năm, ký 1/10. Chi phí lãi dồn tích đến 31/12:', o: ['6.000', '1.500', '500', '4.500'], a: 1, e: '60.000 × 10% × 3/12 = 1.500.' },
    { q: 'Thiết bị nguyên giá 50.000, giá trị thanh lý 5.000, sử dụng 5 năm, khấu hao đường thẳng. Chi phí khấu hao năm:', o: ['10.000', '9.000', '11.000', '5.000'], a: 1, e: '(50.000 − 5.000)/5 = 9.000.' },
    { q: 'Nếu quên ghi bút toán điều chỉnh chi phí lương dồn tích cuối năm, ảnh hưởng là:', o: ['Chi phí bị ghi cao, nợ phải trả bị ghi cao', 'Chi phí bị ghi thấp, lợi nhuận bị ghi cao, nợ phải trả bị ghi thấp', 'Tài sản bị ghi thấp', 'Không ảnh hưởng'], a: 1, e: 'Thiếu Nợ CP lương / Có Phải trả lương → CP thấp, LN cao, nợ thấp.' },
    { q: 'Khấu hao lũy kế là:', o: ['Tài khoản chi phí', 'Tài khoản nợ phải trả', 'Tài khoản điều chỉnh giảm tài sản (contra asset)', 'Tài khoản vốn chủ sở hữu'], a: 2, e: 'Contra asset, số dư Có, trừ vào nguyên giá.' },
    { q: 'Bước nào diễn ra SAU khi lập báo cáo tài chính trong chu trình kế toán?', o: ['Bút toán điều chỉnh', 'Bảng cân đối thử chưa điều chỉnh', 'Bút toán khóa sổ', 'Chuyển sổ nghiệp vụ trong kỳ'], a: 2, e: 'Khóa sổ và cân đối thử sau khóa sổ diễn ra sau khi lập BCTC.' },
    { q: 'Bảng cân đối thử sau khóa sổ chỉ gồm:', o: ['Các tài khoản thực (tài sản, nợ, VCSH)', 'Các tài khoản doanh thu, chi phí', 'Tất cả tài khoản', 'Tài khoản Xác định kết quả'], a: 0, e: 'TK tạm thời đã về 0 sau khóa sổ.' },
    { q: 'Bút toán đảo thường được lập cho:', o: ['Chi phí trả trước đã ghi vào tài sản', 'Các khoản dồn tích (doanh thu, chi phí dồn tích)', 'Khấu hao', 'Bút toán khóa sổ'], a: 1, e: 'Reversing entries áp dụng cho accrued revenues/expenses (và prepayments ghi ban đầu vào TK thu nhập).' },
    { q: 'Trả cổ tức bằng tiền ảnh hưởng phương trình kế toán:', o: ['Tài sản giảm, VCSH giảm', 'Tài sản giảm, chi phí tăng', 'Nợ tăng, VCSH giảm', 'Không ảnh hưởng'], a: 0, e: 'Tiền giảm và lợi nhuận giữ lại giảm (cổ tức không phải chi phí).' },
    { q: 'Doanh thu dồn tích (accrued revenue) phát sinh khi:', o: ['Đã nhận tiền nhưng chưa thực hiện dịch vụ', 'Đã thực hiện dịch vụ nhưng chưa thu tiền và chưa ghi sổ', 'Đã chi tiền nhưng chưa sử dụng', 'Đã sử dụng dịch vụ nhưng chưa trả tiền'], a: 1, e: 'Điều chỉnh: Nợ Phải thu / Có Doanh thu.' }
  ],
  exercises: [
    { id: 'c3e1', tag: 'Tự luyện', title: 'Lập bút toán điều chỉnh cuối năm', q: '<p>Công ty Lotus kết thúc năm tài chính 31/12/2022. Thông tin cần điều chỉnh:</p><ol><li>Ngày 1/7/2022 trả trước 24.000 tiền thuê văn phòng 2 năm, ghi Nợ Tiền thuê trả trước.</li><li>Vật tư văn phòng đầu năm 1.200, mua trong năm 3.800 (ghi Nợ Vật tư), kiểm kê cuối năm còn 900.</li><li>Ngày 1/12/2022 nhận trước 9.000 cho hợp đồng tư vấn 3 tháng, ghi Có Doanh thu chưa thực hiện.</li><li>Lương nhân viên tuần cuối năm chưa trả: 2.500.</li><li>Vay ngân hàng 40.000 ngày 1/9/2022, lãi suất 9%/năm, trả lãi khi đáo hạn.</li><li>Thiết bị nguyên giá 72.000, giá trị thanh lý 0, thời gian sử dụng 6 năm (đường thẳng).</li><li>Dịch vụ đã thực hiện cho khách hàng nhưng chưa lập hóa đơn: 3.600.</li></ol><p>Yêu cầu: Lập các bút toán điều chỉnh ngày 31/12/2022.</p>',
      sol: '<ol><li>Nợ CP thuê 6.000 / Có Tiền thuê trả trước 6.000 (24.000 × 6/24).</li><li>Nợ CP vật tư 4.100 / Có Vật tư 4.100 (1.200 + 3.800 − 900).</li><li>Nợ DT chưa thực hiện 3.000 / Có Doanh thu dịch vụ 3.000 (9.000 × 1/3).</li><li>Nợ CP lương 2.500 / Có Phải trả lương 2.500.</li><li>Nợ CP lãi vay 1.200 / Có Lãi vay phải trả 1.200 (40.000 × 9% × 4/12).</li><li>Nợ CP khấu hao 12.000 / Có Khấu hao lũy kế – Thiết bị 12.000.</li><li>Nợ Phải thu khách hàng 3.600 / Có Doanh thu dịch vụ 3.600.</li></ol>' },
    { id: 'c3e2', tag: 'Tự luyện', title: 'Ghi nhật ký và phương trình kế toán', q: '<p>Trong tháng 1, công ty Bamboo có các nghiệp vụ: (1) Cổ đông góp vốn 50.000 tiền mặt; (2) Mua thiết bị 18.000, trả 6.000 bằng tiền, còn nợ người bán; (3) Cung cấp dịch vụ thu tiền 7.500; (4) Cung cấp dịch vụ chưa thu tiền 4.200; (5) Trả lương 3.100; (6) Trả cổ tức 1.000; (7) Thu nợ khách hàng 2.000.</p><p>Yêu cầu: Ghi nhật ký các nghiệp vụ và tính tổng tài sản, nợ phải trả, vốn chủ sở hữu cuối tháng (bỏ qua khấu hao).</p>',
      sol: '<ol><li>Nợ Tiền 50.000 / Có Vốn cổ phần 50.000</li><li>Nợ Thiết bị 18.000 / Có Tiền 6.000 / Có Phải trả người bán 12.000</li><li>Nợ Tiền 7.500 / Có Doanh thu dịch vụ 7.500</li><li>Nợ Phải thu KH 4.200 / Có Doanh thu dịch vụ 4.200</li><li>Nợ CP lương 3.100 / Có Tiền 3.100</li><li>Nợ Cổ tức 1.000 / Có Tiền 1.000</li><li>Nợ Tiền 2.000 / Có Phải thu KH 2.000</li></ol><p>Tiền = 50.000 − 6.000 + 7.500 − 3.100 − 1.000 + 2.000 = 49.400; Phải thu = 2.200; Thiết bị = 18.000 → Tổng tài sản 69.600. Nợ phải trả 12.000. VCSH = 50.000 + (11.700 − 3.100) − 1.000 = 57.600. Kiểm tra: 12.000 + 57.600 = 69.600.</p>' },
    { id: 'c3e3', tag: 'Lý thuyết', title: 'Vì sao cần bút toán điều chỉnh?', q: '<p>Giải thích vì sao cần lập bút toán điều chỉnh cuối kỳ. Phân biệt chi phí trả trước, doanh thu nhận trước, doanh thu dồn tích và chi phí dồn tích; mỗi loại cho một ví dụ kèm bút toán.</p>',
      sol: '<p>Do giả định kỳ kế toán và cơ sở dồn tích: một số nghiệp vụ ảnh hưởng nhiều kỳ hoặc chưa được ghi sổ tại ngày lập BCTC; điều chỉnh giúp doanh thu ghi nhận đúng kỳ thực hiện, chi phí đúng kỳ phát sinh, số dư tài sản/nợ đúng.</p><ul><li>Chi phí trả trước: trả trước bảo hiểm → Nợ CP bảo hiểm / Có Bảo hiểm trả trước.</li><li>Doanh thu nhận trước: nhận trước phí dịch vụ → Nợ DT chưa thực hiện / Có Doanh thu.</li><li>Doanh thu dồn tích: lãi tiền gửi chưa thu → Nợ Lãi phải thu / Có Doanh thu lãi.</li><li>Chi phí dồn tích: lương chưa trả → Nợ CP lương / Có Phải trả lương.</li></ul>' }
  ]
});
