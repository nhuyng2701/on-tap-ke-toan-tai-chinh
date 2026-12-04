CHAPTERS.push({
  id: 'ch6', num: 6, short: 'Giá trị thời gian của tiền',
  title: 'Giá trị thời gian của tiền (Time Value of Money)',
  desc: 'Lãi đơn, lãi kép, giá trị tương lai và hiện tại của một khoản tiền và của chuỗi niên kim (thông thường, đầu kỳ, trả chậm), định giá trái phiếu, phương pháp lãi suất thực tế.',
  docs: [ { type: 'Giáo trình', file: 'ch 6 Time value of money Kieso.pdf' } ],
  theory: [
    { h: 'Ứng dụng trong kế toán và khái niệm lãi suất', html: `
<p>Giá trị thời gian của tiền: một đồng hôm nay có giá trị hơn một đồng trong tương lai do khả năng sinh lời. Ứng dụng trong kế toán: thương phiếu (phải thu/phải trả dài hạn), thuê tài sản, lương hưu, trái phiếu, khấu hao, đo lường giá trị hợp lý, quỹ chìm, kiểm tra suy giảm giá trị, hợp nhất kinh doanh, trả góp.</p>
<ul><li><b>Lãi (interest):</b> chi phí sử dụng tiền. Lãi suất gồm: lãi suất thuần (pure rate ~2–4%), phần bù rủi ro tín dụng, phần bù lạm phát kỳ vọng.</li>
<li><b>Lãi đơn:</b> chỉ tính trên vốn gốc: <span class="formula" style="display:inline;padding:2px 6px">I = P × i × n</span></li>
<li><b>Lãi kép:</b> tính trên gốc và lãi đã tích lũy các kỳ trước. Khi ghép lãi nhiều lần trong năm: lãi suất kỳ = i/m; số kỳ = n × m.</li></ul>
<div class="formula">Lãi suất thực tế năm (effective yield) = (1 + i/m)^m − 1
Ví dụ: 12%/năm ghép lãi theo quý → (1,03)^4 − 1 = 12,55%</div>
<p>Các biến cơ bản: lãi suất (i), số kỳ (n), giá trị tương lai (FV), giá trị hiện tại (PV), khoản thanh toán định kỳ (R).</p>` },
    { h: 'Một khoản tiền (single-sum)', html: `
<div class="formula">Giá trị tương lai: FV = PV × (1 + i)^n          → hệ số FVF(n,i)
Giá trị hiện tại:  PV = FV / (1 + i)^n           → hệ số PVF(n,i) = 1/(1+i)^n</div>
<p><b>Ví dụ:</b> Gửi 5.000 lãi kép 8%/năm trong 4 năm: FV = 5.000 × 1,36049 = <b>6.802,44</b>.<br>
Cần có 10.000 sau 3 năm, lãi 10%: PV = 10.000 × 0,75131 = <b>7.513,15</b>.</p>
<p>Giải tìm số kỳ hoặc lãi suất: tra bảng hệ số = FV/PV (hoặc PV/FV) rồi dò theo hàng/cột.</p>` },
    { h: 'Niên kim (annuities)', html: `
<p><b>Niên kim:</b> chuỗi các khoản thanh toán <i>bằng nhau</i>, <i>cách đều nhau</i>, lãi kép mỗi kỳ.</p>
<ul><li><b>Niên kim thông thường (ordinary annuity):</b> thanh toán <b>cuối</b> mỗi kỳ.</li><li><b>Niên kim đầu kỳ (annuity due):</b> thanh toán <b>đầu</b> mỗi kỳ.</li></ul>
<div class="formula">FV niên kim thông thường = R × [(1+i)^n − 1] / i
FV niên kim đầu kỳ     = FV niên kim thông thường × (1 + i)
PV niên kim thông thường = R × [1 − 1/(1+i)^n] / i
PV niên kim đầu kỳ     = PV niên kim thông thường × (1 + i)</div>
<table><tr><th>Ví dụ (i = 10%)</th><th class="r">Kết quả</th></tr>
<tr><td>FV của 1.000/năm cuối kỳ trong 5 năm (hệ số 6,10510)</td><td class="r">6.105,10</td></tr>
<tr><td>FV của 1.000/năm đầu kỳ trong 5 năm</td><td class="r">6.715,61</td></tr>
<tr><td>PV của 2.000/năm cuối kỳ trong 4 năm (hệ số 3,16987)</td><td class="r">6.339,73</td></tr>
<tr><td>PV của 2.000/năm đầu kỳ trong 4 năm (hệ số 3,48685)</td><td class="r">6.973,70</td></tr></table>
<p><b>Tìm khoản thanh toán định kỳ:</b> R = PV ÷ hệ số PV niên kim. Ví dụ vay 50.000, trả cuối mỗi năm trong 5 năm, lãi 8% (hệ số 3,99271) → R = <b>12.522,82</b>.</p>
<p><b>Niên kim trả chậm (deferred annuity):</b> các khoản thanh toán bắt đầu sau một số kỳ. PV = PV niên kim (n kỳ thanh toán) chiết khấu tiếp về hiện tại qua số kỳ trì hoãn; hoặc PV niên kim (tổng kỳ) − PV niên kim (kỳ trì hoãn).</p>` },
    { h: 'Ứng dụng: định giá trái phiếu và phương pháp lãi suất thực tế', html: `
<div class="formula">Giá phát hành trái phiếu = PV mệnh giá (hệ số một khoản tiền) + PV các khoản lãi định kỳ (hệ số niên kim)
                              — cả hai chiết khấu theo lãi suất THỊ TRƯỜNG</div>
<p><b>Ví dụ:</b> Trái phiếu mệnh giá 100.000, kỳ hạn 5 năm, lãi danh nghĩa 8% trả cuối năm, lãi thị trường 10%:</p>
<table><tr><td>PV mệnh giá: 100.000 × 0,62092</td><td class="r">62.092,13</td></tr><tr><td>PV tiền lãi: 8.000 × 3,79079</td><td class="r">30.326,29</td></tr><tr><th>Giá phát hành (chiết khấu 7.581,58)</th><th class="r">92.418,42</th></tr></table>
<ul><li>Lãi suất thị trường &gt; lãi danh nghĩa → phát hành <b>chiết khấu</b>; &lt; → phát hành <b>phụ trội</b>; = → bằng mệnh giá.</li>
<li><b>Phương pháp lãi suất thực tế:</b> Chi phí lãi = Giá trị ghi sổ đầu kỳ × lãi suất thực tế; Tiền lãi trả = Mệnh giá × lãi danh nghĩa; Phân bổ chiết khấu/phụ trội = chênh lệch.</li>
<li>Năm 1 ví dụ trên: chi phí lãi = 92.418,42 × 10% = 9.241,84; tiền trả 8.000; phân bổ chiết khấu 1.241,84 → giá trị ghi sổ 93.660,26.</li></ul>
<div class="note">Đo lường giá trị hiện tại trong IFRS 13 dùng dòng tiền kỳ vọng (expected cash flow) – bình quân gia quyền theo xác suất – chiết khấu theo lãi suất phi rủi ro.</div>` }
  ],
  quiz: [
    { q: 'Lãi đơn của 10.000 với lãi suất 6%/năm trong 3 năm là:', o: ['1.800', '1.910,16', '600', '1.200'], a: 0, e: '10.000 × 6% × 3 = 1.800.' },
    { q: 'Giá trị tương lai của 5.000 sau 4 năm, lãi kép 8%/năm (hệ số 1,36049):', o: ['6.600,00', '6.802,44', '6.400,00', '7.346,64'], a: 1, e: '5.000 × 1,36049 = 6.802,44.' },
    { q: 'Giá trị hiện tại của 10.000 nhận được sau 3 năm, lãi 10% (hệ số 0,75131):', o: ['7.000,00', '7.513,15', '7.692,31', '13.310,00'], a: 1, e: '10.000 / 1,331 = 7.513,15.' },
    { q: 'Lãi suất thực tế năm của lãi suất danh nghĩa 12% ghép lãi theo quý là:', o: ['12,00%', '12,36%', '12,55%', '12,68%'], a: 2, e: '(1,03)^4 − 1 = 12,55%. (12,36% là ghép lãi nửa năm; 12,68% là ghép lãi tháng.)' },
    { q: '10.000 gửi 2 năm, lãi 12%/năm ghép lãi nửa năm. Giá trị cuối kỳ:', o: ['12.400,00', '12.544,00', '12.624,77', '12.682,50'], a: 2, e: 'i = 6%, n = 4: 10.000 × 1,26248 = 12.624,77.' },
    { q: 'FV của chuỗi 1.000/năm, thanh toán cuối mỗi năm trong 5 năm, lãi 10% (hệ số 6,10510):', o: ['5.000,00', '6.105,10', '6.715,61', '3.790,79'], a: 1, e: 'Niên kim thông thường: 1.000 × 6,10510.' },
    { q: 'Cũng chuỗi trên nhưng thanh toán đầu mỗi năm (niên kim đầu kỳ):', o: ['6.105,10', '6.715,61', '5.550,09', '7.715,61'], a: 1, e: '6.105,10 × 1,1 = 6.715,61.' },
    { q: 'PV của chuỗi 2.000/năm, cuối mỗi năm trong 4 năm, lãi 10% (hệ số 3,16987):', o: ['8.000,00', '6.339,73', '6.973,70', '9.282,20'], a: 1, e: '2.000 × 3,16987 = 6.339,73.' },
    { q: 'Vay 50.000, trả đều cuối mỗi năm trong 5 năm, lãi 8% (hệ số PV niên kim 3,99271). Khoản trả mỗi năm:', o: ['10.000,00', '12.522,82', '11.595,23', '13.524,65'], a: 1, e: '50.000 / 3,99271 = 12.522,82.' },
    { q: 'Trái phiếu mệnh giá 100.000, 5 năm, lãi danh nghĩa 8% trả hằng năm, lãi thị trường 10%. Giá phát hành:', o: ['100.000,00', '92.418,42', '108.110,49', '62.092,13'], a: 1, e: '62.092,13 + 30.326,29 = 92.418,42 (chiết khấu vì lãi thị trường > lãi danh nghĩa).' },
    { q: 'Khi lãi suất thị trường thấp hơn lãi suất danh nghĩa, trái phiếu được phát hành:', o: ['Theo mệnh giá', 'Chiết khấu', 'Phụ trội (premium)', 'Không thể phát hành'], a: 2, e: 'Nhà đầu tư sẵn sàng trả cao hơn mệnh giá vì nhận lãi cao hơn thị trường.' },
    { q: 'Để xác định số tiền cần gửi định kỳ cuối mỗi năm nhằm tích lũy một số tiền mục tiêu, dùng hệ số:', o: ['PV một khoản tiền', 'FV một khoản tiền', 'FV niên kim thông thường', 'PV niên kim đầu kỳ'], a: 2, e: 'R = FV mục tiêu ÷ hệ số FV niên kim thông thường.' },
    { q: 'Theo phương pháp lãi suất thực tế, chi phí lãi kỳ đầu của trái phiếu phát hành 92.418,42 (lãi thực 10%, lãi danh nghĩa 8.000) và số chiết khấu được phân bổ là:', o: ['8.000 và 0', '9.241,84 và 1.241,84', '10.000 và 2.000', '9.241,84 và 8.000'], a: 1, e: '92.418,42 × 10% = 9.241,84; 9.241,84 − 8.000 = 1.241,84.' },
    { q: 'Niên kim mà các khoản thanh toán bắt đầu sau một số kỳ nhất định gọi là:', o: ['Niên kim đầu kỳ', 'Niên kim thông thường', 'Niên kim trả chậm (deferred annuity)', 'Niên kim vĩnh viễn'], a: 2, e: 'Deferred annuity.' },
    { q: 'Hệ số PV niên kim đầu kỳ bằng:', o: ['Hệ số PV niên kim thông thường × (1 + i)', 'Hệ số PV niên kim thông thường ÷ (1 + i)', 'Hệ số FV niên kim × (1 + i)', '1/(1+i)^n'], a: 0, e: 'Mỗi khoản thanh toán sớm hơn một kỳ.' },
    { q: 'Thành phần nào KHÔNG thuộc lãi suất?', o: ['Lãi suất thuần (pure rate)', 'Phần bù rủi ro tín dụng', 'Phần bù lạm phát kỳ vọng', 'Tỷ suất cổ tức'], a: 3, e: 'Lãi suất = lãi thuần + rủi ro tín dụng + lạm phát kỳ vọng.' }
  ],
  exercises: [
    { id: 'c6e1', tag: 'Tự luyện', title: 'Lập quỹ tích lũy', q: '<p>Công ty muốn có 100.000 sau 6 năm để thay thế máy móc. Lãi suất 8%/năm, ghép lãi hằng năm.</p><ol type="a"><li>Phải gửi bao nhiêu ngay hôm nay (một lần)?</li><li>Nếu gửi đều cuối mỗi năm trong 6 năm thì mỗi lần gửi bao nhiêu?</li><li>Nếu gửi đều đầu mỗi năm thì mỗi lần bao nhiêu?</li></ol>',
      sol: '<p>a. PV = 100.000 / (1,08)^6 = 100.000 × 0,63017 = <b>63.016,96</b>.<br>b. Hệ số FV niên kim (6; 8%) = 7,33593 → R = 100.000 / 7,33593 = <b>13.631,54</b>.<br>c. Hệ số FV niên kim đầu kỳ = 7,33593 × 1,08 = 7,92280 → R = <b>12.621,79</b>.</p>' },
    { id: 'c6e2', tag: 'Tự luyện', title: 'Lựa chọn phương án nhận tiền', q: '<p>Một nhân viên nghỉ hưu được chọn: (1) nhận 500.000 ngay; hoặc (2) nhận 60.000 vào cuối mỗi năm trong 15 năm. Lãi suất 8%. Nên chọn phương án nào? Nếu nhận vào đầu mỗi năm thì kết luận có thay đổi không?</p>',
      sol: '<p>PV phương án 2 = 60.000 × 8,55948 = <b>513.568,8</b> &gt; 500.000 → chọn phương án 2. Nếu nhận đầu năm: 513.568,8 × 1,08 = 554.654,3 → càng có lợi, kết luận không đổi.</p>' },
    { id: 'c6e3', tag: 'Tự luyện', title: 'Định giá trái phiếu và bảng phân bổ', q: '<p>Ngày 1/1/2022, công ty phát hành trái phiếu mệnh giá 100.000, kỳ hạn 5 năm, lãi danh nghĩa 8%, trả lãi cuối mỗi năm. Lãi suất thị trường 10%.</p><ol type="a"><li>Xác định giá phát hành.</li><li>Lập bút toán phát hành và bút toán trả lãi ngày 31/12/2022 theo phương pháp lãi suất thực tế.</li><li>Giá trị ghi sổ trái phiếu cuối năm 2022?</li></ol>',
      sol: '<p>a. 100.000 × 0,62092 + 8.000 × 3,79079 = <b>92.418,42</b>.</p><p>b. 1/1/2022: Nợ Tiền 92.418,42 / Có Trái phiếu phải trả 92.418,42 (hoặc ghi mệnh giá 100.000 và Nợ Chiết khấu 7.581,58).<br>31/12/2022: Nợ Chi phí lãi 9.241,84 / Có Tiền 8.000 / Có Trái phiếu phải trả (phân bổ chiết khấu) 1.241,84.</p><p>c. 92.418,42 + 1.241,84 = <b>93.660,26</b>.</p>' }
  ]
});
