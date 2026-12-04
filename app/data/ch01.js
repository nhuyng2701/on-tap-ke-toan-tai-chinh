CHAPTERS.push({
  id: 'ch1', num: 1, short: 'BCTC & chuẩn mực kế toán',
  title: 'Báo cáo tài chính và chuẩn mực kế toán',
  desc: 'Môi trường kế toán tài chính, mục tiêu báo cáo tài chính, các tổ chức thiết lập chuẩn mực quốc tế (IASB, IOSCO), quy trình ban hành và hệ thống IFRS.',
  docs: [
    { type: 'Slide', file: '1-BCTC CMKT slides VI.pdf' },
    { type: 'Giáo trình', file: 'Ch1 Textbook Kieso.pdf' },
    { type: 'Bài tập', file: '1-bai tap VI.pdf' }
  ],
  theory: [
    { h: 'Thị trường vốn toàn cầu và kế toán tài chính', html: `
<p>Thị trường vốn ngày càng toàn cầu hóa: nhà đầu tư, doanh nghiệp, sở giao dịch hoạt động xuyên quốc gia. Do đó cần một <b>ngôn ngữ kế toán chung</b> – IFRS – để thông tin so sánh được.</p>
<ul><li><b>Kế toán tài chính (financial accounting):</b> quá trình kết thúc bằng việc lập báo cáo tài chính về toàn bộ doanh nghiệp cho cả người sử dụng <i>bên trong và bên ngoài</i>.</li>
<li><b>Kế toán quản trị (managerial accounting):</b> xác định, đo lường, phân tích, truyền đạt thông tin cho <i>nhà quản lý</i> nội bộ để lập kế hoạch, kiểm soát, ra quyết định; không bị ràng buộc bởi chuẩn mực.</li></ul>
<h4>Báo cáo tài chính (Financial statements) – thường gồm</h4>
<ol><li>Báo cáo tình hình tài chính (Statement of financial position)</li><li>Báo cáo thu nhập/Báo cáo thu nhập toàn diện (Income statement / Statement of comprehensive income)</li><li>Báo cáo lưu chuyển tiền tệ (Statement of cash flows)</li><li>Báo cáo thay đổi vốn chủ sở hữu (Statement of changes in equity)</li><li>Thuyết minh (Notes)</li></ol>
<p><b>Công bố tài chính (Financial reporting)</b> rộng hơn BCTC: ngoài BCTC còn gồm báo cáo của chủ tịch, bản cáo bạch, báo cáo cho cơ quan quản lý, tin tức, dự báo của ban quản lý, báo cáo phát triển bền vững…</p>
<h4>Phân bổ vốn (capital allocation)</h4>
<p>Thông tin kế toán đáng tin cậy, thích hợp, so sánh được giúp nhà đầu tư và chủ nợ đánh giá cơ hội đầu tư → vốn được phân bổ hiệu quả, chi phí vốn thấp hơn; thông tin kém chất lượng → phân bổ vốn kém hiệu quả.</p>` },
    { h: 'Mục tiêu của báo cáo tài chính', html: `
<div class="key"><b>Mục tiêu:</b> cung cấp thông tin tài chính về đơn vị báo cáo <b>hữu ích cho nhà đầu tư, người cho vay và các chủ nợ khác hiện tại và tiềm năng</b> trong việc ra quyết định cung cấp nguồn lực cho đơn vị.</div>
<ul><li><b>BCTC cho nhiều mục đích (general-purpose financial statements):</b> phục vụ nhu cầu chung của nhiều người sử dụng <i>bên ngoài</i>, không thiết kế riêng cho từng nhu cầu cụ thể.</li>
<li><b>Nhà cung cấp vốn (capital providers):</b> nhà đầu tư vốn cổ phần và nhà đầu tư nợ là đối tượng sử dụng chính.</li>
<li><b>Quan điểm đơn vị (entity perspective):</b> doanh nghiệp được xem là đơn vị tách biệt với chủ sở hữu; thông tin báo cáo cho toàn đơn vị, không chỉ cho cổ đông.</li>
<li><b>Hữu ích cho ra quyết định (decision-usefulness):</b> mục tiêu nhấn mạnh tính hữu ích cho quyết định đầu tư/cho vay (không chỉ là cách tiếp cận trách nhiệm quản lý – stewardship).</li>
<li>Thông tin giúp đánh giá triển vọng các dòng tiền vào thuần tương lai (số tiền, thời điểm, mức độ không chắc chắn); kế toán dồn tích cho thấy kết quả tốt hơn so với kế toán tiền mặt.</li></ul>` },
    { h: 'Các tổ chức thiết lập chuẩn mực', html: `
<h4>Tổ chức quốc tế các ủy ban chứng khoán – IOSCO</h4>
<p>Tổ chức của các cơ quan quản lý chứng khoán; không ban hành chuẩn mực nhưng <b>bảo đảm thị trường toàn cầu hoạt động hiệu quả</b>, ủng hộ IFRS và giữ vai trò quan trọng trong việc <b>thực thi (enforcement)</b> IFRS thông qua các thành viên. Ở Mỹ, SEC giám sát; FASB ban hành US GAAP.</p>
<h4>Cấu trúc IFRS Foundation</h4>
<table><tr><th>Tổ chức</th><th>Vai trò</th></tr>
<tr><td>Monitoring Board (Hội đồng giám sát)</td><td>Liên kết giữa các cơ quan quản lý thị trường vốn với IFRS Foundation, bảo đảm trách nhiệm giải trình công chúng.</td></tr>
<tr><td>IFRS Foundation (Trustees)</td><td>Giám sát, quản trị, tài trợ cho IASB và các tổ chức liên quan; bổ nhiệm thành viên.</td></tr>
<tr><td>IASB – Hội đồng chuẩn mực kế toán quốc tế</td><td>Ban hành IFRS; độc lập; thành viên là chuyên gia toàn thời gian.</td></tr>
<tr><td>IFRS Interpretations Committee</td><td>Hỗ trợ IASB, ban hành diễn giải (IFRIC) cho các vấn đề thực tiễn.</td></tr>
<tr><td>IFRS Advisory Council</td><td>Tư vấn cho IASB về chương trình làm việc, ưu tiên.</td></tr></table>
<p>Hai tổ chức chính trong thiết lập chuẩn mực quốc tế: <b>IASB</b> và <b>IOSCO</b>.</p>` },
    { h: 'Quy trình ban hành chuẩn mực (due process) và hệ thống IFRS', html: `
<p>IASB tuân thủ quy trình chuẩn mực minh bạch, có sự tham gia của công chúng:</p>
<div class="formula">Nghiên cứu (Research) → Đánh giá sơ bộ (Discussion paper / Preliminary views) → Dự thảo xin ý kiến (Exposure draft) → Ban hành chuẩn mực (Standard)</div>
<p>Đặc điểm: quy trình độc lập; xem xét rộng rãi ý kiến; ra quyết định dựa trên đa số; công khai các cuộc họp.</p>
<h4>Các loại văn bản tạo thành IFRS</h4>
<ol><li><b>Chuẩn mực BCTC quốc tế (IFRS)</b> do IASB ban hành.</li><li><b>Chuẩn mực kế toán quốc tế (IAS)</b> do IASC (tiền thân) ban hành – có <b>giá trị thuân thủ ngang IFRS</b>.</li><li><b>Diễn giải</b> (IFRIC, SIC).</li></ol>
<p><b>Khuôn mẫu lý thuyết (Conceptual Framework):</b> không phải chuẩn mực; được sử dụng khi <b>không có chuẩn mực hoặc diễn giải</b> liên quan đến vấn đề báo cáo (theo IAS 8, ban quản lý dùng phán đoán dựa trên Khuôn mẫu).</p>` },
    { h: 'Những thách thức của báo cáo tài chính', html: `
<ul><li><b>Môi trường chính trị và ảnh hưởng kinh tế (economic consequences):</b> chuẩn mực mới có thể gây bất lợi cho đơn vị báo cáo; các nhóm lợi ích vận động hành lang. Chuẩn mực tốt phải trung lập, không mang động cơ chính trị. Ví dụ: áp lực chính trị lên IASB về kế toán giá trị hợp lý trong khủng hoảng tài chính (tình huống ông Sarkozy – CA 1.10): can thiệp làm giảm tính trung lập, minh bạch → giảm niềm tin nhà đầu tư, tăng chi phí vốn.</li>
<li><b>Khoảng cách kỳ vọng (expectations gap):</b> khác biệt giữa những gì <i>xã hội nghĩ</i> kế toán nên làm và những gì <i>kế toán nghĩ</i> họ có thể làm hợp lý.</li>
<li><b>Các vấn đề trọng yếu cần giải quyết:</b> thông tin phi tài chính, các chỉ số then chốt, thông tin định hướng tương lai, thông tin mềm (soft assets), tính kịp thời.</li>
<li><b>Đạo đức:</b> kế toán thường gặp tình huống áp lực phải “điều chỉnh” số liệu; cần tuân thủ chuẩn mực đạo đức nghề nghiệp.</li>
<li><b>Hội tụ quốc tế:</b> nỗ lực hội tụ IFRS và US GAAP.</li></ul>` }
  ],
  quiz: [
    { q: 'IFRS là viết tắt của:', o: ['International Federation of Reporting Services', 'Independent Financial Reporting Standards', 'International Financial Reporting Standards', 'Integrated Financial Reporting Services'], a: 2, e: 'IFRS = International Financial Reporting Standards – Chuẩn mực báo cáo tài chính quốc tế. (CA 1.3 câu 1)' },
    { q: 'Các tổ chức chính trong việc thiết lập chuẩn mực quốc tế gồm:', o: ['IASB và Hội đồng tư vấn IFRS', 'IOSCO và U.S. SEC', 'Sàn giao dịch cổ phiếu Luân Đôn và Sàn giao dịch chứng khoán quốc tế', 'IASB và IOSCO'], a: 3, e: 'IASB ban hành chuẩn mực; IOSCO (tổ chức của các ủy ban chứng khoán) hỗ trợ và thực thi. (CA 1.3 câu 2)' },
    { q: 'Tổ chức nào có ảnh hưởng quan trọng nhất trong việc thực thi IFRS?', o: ['Hội đồng giám sát (Monitoring Board)', 'Hội đồng cố vấn IFRS', 'Tổ chức quốc tế của các ủy ban chứng khoán (IOSCO)', 'IFRS Foundation'], a: 2, e: 'IOSCO – các thành viên là cơ quan quản lý chứng khoán có quyền cưỡng chế việc tuân thủ. (CA 1.3 câu 3)' },
    { q: 'Quy trình nào được sử dụng trong việc thiết lập chuẩn mực quốc tế?', o: ['Nghiên cứu, Dự thảo xin ý kiến, Phác thảo chuẩn mực, Ban hành', 'Phác thảo chuẩn mực, Nghiên cứu, Dự thảo xin ý kiến, Ban hành', 'Nghiên cứu, Đánh giá sơ bộ, Phác thảo chuẩn mực, Ban hành', 'Nghiên cứu, Đánh giá sơ bộ, Dự thảo xin ý kiến, Ban hành chuẩn mực'], a: 3, e: 'Research → Preliminary views (discussion paper) → Exposure draft → Standard. (CA 1.3 câu 4)' },
    { q: 'IFRS bao gồm:', o: ['IFRS và chuẩn mực FASB', 'IFRS, IAS và các diễn giải chuẩn mực', 'IAS và các diễn giải', 'Chuẩn mực FASB và IAS'], a: 1, e: 'Hệ thống IFRS gồm IFRS, IAS (do IASC ban hành trước đây) và các diễn giải (IFRIC/SIC). (CA 1.3 câu 5)' },
    { q: 'Giá trị thuân thủ (authoritative status) của Khuôn mẫu lý thuyết là:', o: ['Được sử dụng khi không có chuẩn mực hoặc diễn giải liên quan đến vấn đề báo cáo', 'Không có giá trị như chuẩn mực nhưng được ưu tiên hơn diễn giải', 'Được ưu tiên hơn tất cả văn bản khác', 'Không có giá trị pháp lý'], a: 0, e: 'Khuôn mẫu lý thuyết không phải chuẩn mực; dùng làm cơ sở khi không có IFRS/diễn giải áp dụng cho vấn đề. (CA 1.3 câu 6)' },
    { q: 'Mục tiêu của công bố tài chính (financial reporting) là:', o: ['Báo cáo cho các bên cung cấp vốn', 'Báo cáo trách nhiệm giải trình của ban quản lý', 'Cung cấp hướng dẫn riêng cho các nhu cầu cụ thể', 'Cung cấp thông tin cho chuyên gia trong lĩnh vực cụ thể'], a: 0, e: 'Mục tiêu: cung cấp thông tin hữu ích cho nhà cung cấp vốn (nhà đầu tư, người cho vay, chủ nợ). (CA 1.3 câu 7)' },
    { q: 'Báo cáo tài chính cho nhiều mục đích được lập chủ yếu cho:', o: ['Đối tượng sử dụng bên trong đơn vị', 'Đối tượng sử dụng bên ngoài đơn vị', 'Kiểm toán', 'Tổ chức chính phủ'], a: 1, e: 'General-purpose financial statements phục vụ người sử dụng bên ngoài. (CA 1.3 câu 8)' },
    { q: 'Ảnh hưởng kinh tế của việc ban hành chuẩn mực kế toán nghĩa là:', o: ['Tổ chức ban hành phải bảo đảm công ty không chịu bất kỳ tác động bất lợi nào', 'Tổ chức ban hành phải bảo đảm không phát sinh chi phí mới', 'Mục tiêu BCTC phải mang động cơ chính trị', 'Các chuẩn mực kế toán có thể gây ảnh hưởng bất lợi đến các đơn vị lập BCTC'], a: 3, e: 'Economic consequences: chuẩn mực có thể tác động bất lợi đến một số đơn vị/nhóm lợi ích. (CA 1.3 câu 9)' },
    { q: 'Khoảng cách kỳ vọng (expectations gap) là sự khác biệt giữa:', o: ['Thông tin nhà quản trị cung cấp và người sử dụng mong đợi', 'Những gì xã hội nghĩ kế toán nên làm và những gì kế toán nghĩ họ có thể làm', 'Mong muốn của chính phủ và những gì tổ chức ban hành cung cấp', 'Những gì người sử dụng muốn từ chính phủ và những gì được cung cấp'], a: 1, e: 'Định nghĩa expectations gap trong Kieso. (CA 1.3 câu 10)' },
    { q: 'Đúng hay sai: "Mục tiêu của BCTC nhấn mạnh cách tiếp cận quản lý (stewardship approach)".', o: ['Đúng', 'Sai'], a: 1, e: 'Sai – mục tiêu nhấn mạnh tính hữu ích cho việc ra quyết định (decision-usefulness) của nhà cung cấp vốn. (CA 1.2 câu 1)' },
    { q: 'Đúng hay sai: "Mục tiêu của kế toán tài chính là lập BC tình hình tài chính, BC thu nhập toàn diện, BC lưu chuyển tiền tệ và BC thay đổi VCSH".', o: ['Đúng', 'Sai'], a: 1, e: 'Sai – mục tiêu là cung cấp thông tin hữu ích cho nhà cung cấp vốn; các báo cáo chỉ là phương tiện truyền đạt thông tin. (CA 1.2 câu 2)' },
    { q: 'Đúng hay sai: "Điểm khác biệt giữa IAS và IFRS là IAS có giá trị thuân thủ nhiều hơn".', o: ['Đúng', 'Sai'], a: 1, e: 'Sai – IAS và IFRS có giá trị thuân thủ như nhau. (CA 1.2 câu 3)' },
    { q: 'Đúng hay sai: "Mục tiêu của BCTC sử dụng khái niệm đơn vị kinh tế (entity perspective) để xác định thông tin cần báo cáo".', o: ['Đúng', 'Sai'], a: 0, e: 'Đúng – mục tiêu BCTC theo quan điểm đơn vị: doanh nghiệp tách biệt với chủ sở hữu. (CA 1.2 câu 4)' },
    { q: 'Khác biệt cơ bản giữa kế toán tài chính và kế toán quản trị là:', o: ['Kế toán tài chính chỉ phục vụ nhà quản lý', 'Kế toán tài chính cung cấp BCTC cho người sử dụng bên ngoài và phải tuân thủ chuẩn mực; kế toán quản trị phục vụ nội bộ, linh hoạt', 'Kế toán quản trị phải tuân thủ IFRS', 'Không có khác biệt'], a: 1, e: 'Kế toán tài chính hướng tới người sử dụng bên ngoài, theo chuẩn mực; kế toán quản trị phục vụ quản lý nội bộ.' },
    { q: 'Tổ chức nào ban hành các diễn giải (interpretations) cho IFRS?', o: ['IFRS Advisory Council', 'IFRS Interpretations Committee', 'Monitoring Board', 'IOSCO'], a: 1, e: 'IFRS Interpretations Committee (trước là IFRIC) ban hành diễn giải, được IASB phê duyệt.' },
    { q: 'Thông tin kế toán chất lượng cao giúp thị trường vốn:', o: ['Phân bổ vốn hiệu quả hơn và giảm chi phí vốn', 'Loại bỏ hoàn toàn rủi ro đầu tư', 'Tăng chi phí vốn', 'Không có ảnh hưởng'], a: 0, e: 'Thông tin thích hợp, đáng tin cậy, so sánh được giúp phân bổ vốn hiệu quả (capital allocation).' }
  ],
  exercises: [
    { id: 'c1e1', tag: 'CA 1.4', title: 'Các khái niệm cơ bản', q: '<p>Hãy cho biết:</p><ol><li>Điểm khác biệt giữa kế toán tài chính và kế toán quản trị.</li><li>Báo cáo tài chính thường bao gồm những báo cáo nào?</li><li>Điểm khác biệt giữa Báo cáo tài chính (Financial Statements) và Công bố tài chính (Financial Reporting).</li></ol>',
      sol: '<ol><li>Kế toán tài chính: lập BCTC về toàn bộ DN cho người sử dụng bên trong và bên ngoài, tuân thủ chuẩn mực (IFRS/VAS). Kế toán quản trị: xác định, đo lường, phân tích, truyền đạt thông tin cho nhà quản lý để lập kế hoạch, đánh giá, kiểm soát; không bắt buộc theo chuẩn mực, linh hoạt theo nhu cầu.</li><li>BC tình hình tài chính; BC thu nhập (thu nhập toàn diện); BC lưu chuyển tiền tệ; BC thay đổi vốn chủ sở hữu; Thuyết minh BCTC.</li><li>BCTC là phương tiện chủ yếu để truyền đạt thông tin tài chính ra bên ngoài. Công bố tài chính (financial reporting) rộng hơn: gồm BCTC và các thông tin khác như báo cáo thường niên của chủ tịch, bản cáo bạch, báo cáo cho cơ quan quản lý, dự báo của ban quản lý, tin tức, báo cáo xã hội/môi trường.</li></ol>' },
    { id: 'c1e2', tag: 'CA 1.10', title: 'Can thiệp chính trị vào chuẩn mực kế toán', q: '<p>Cách đây vài năm, Tổng thống Pháp Nicolas Sarkozy đã thúc giục các đối tác ở Liên minh Châu Âu gây áp lực lên IASB để thay đổi các quy tắc kế toán về giá trị hợp lý nhằm hỗ trợ các ngân hàng và công ty bảo hiểm trong bối cảnh thị trường hỗn loạn, vì cho rằng các quy tắc này làm cuộc khủng hoảng trầm trọng hơn.</p><p>Theo bạn, sự can thiệp này của chính phủ có thể ảnh hưởng đến thị trường vốn như thế nào?</p>',
      sol: '<ul><li>Chuẩn mực kế toán cần <b>trung lập</b>; khi chính phủ can thiệp vì mục tiêu chính trị/kinh tế ngắn hạn, thông tin có thể bị thiên lệch, che giấu tổn thất thực tế của ngân hàng.</li><li>Nhà đầu tư mất niềm tin vào tính minh bạch, so sánh được của BCTC → tăng rủi ro cảm nhận, tăng chi phí vốn, phân bổ vốn kém hiệu quả.</li><li>Làm suy yếu tính độc lập của IASB và mục tiêu một bộ chuẩn mực toàn cầu chất lượng cao; có thể dẫn đến các phiên bản IFRS “cắt xén” giữa các quốc gia.</li><li>Ngược lại, lập luận ủng hộ: tránh vòng xoáy bán tháo do giá trị hợp lý (pro-cyclicality). Tuy nhiên, giải pháp nên qua quy trình due process minh bạch thay vì áp lực chính trị.</li></ul>' }
  ]
});
