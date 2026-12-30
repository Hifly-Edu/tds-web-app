/* Mẫu dùng chung và 4 công cụ Phụ huynh đại sứ. 12 công cụ tư vấn và marketing nằm ở cong-cu.js.
   Tất cả chạy bằng mẫu viết sẵn, không cần AI, miễn phí.
   Mỗi mẫu tự điền theo Hồ sơ phụ huynh. Muốn sửa câu chữ: sửa ngay trong file này.
   Mã dùng trong câu: {m}/{M} chị/Chị, {goi} chị Hương, {e}/{E} em/Em, {con}/{Con} tên gọi của bé, {coso}, {ct}, {truong}, {can}, {lop} */
window.MauSan = (() => {
const up = s => s ? s[0].toUpperCase() + s.slice(1) : s, low = s => s ? s[0].toLowerCase() + s.slice(1) : s;
/* viết thường chữ đầu, trừ khi câu mở đầu bằng tên của bé */
let ten = ''; const ke = s => ten && s.startsWith(ten) ? s : low(s);
const tr = n => n.toLocaleString('vi-VN', { maximumFractionDigits: 1 });

/* Điều ba mẹ mong: câu hỏi khơi gợi, điều trường có, góc nhìn cho bài viết */
const MONG = {
 'Tiếng Anh vững': { hoi: 'Khi nào thì {con} thoải mái dùng tiếng Anh nhất ạ?', noi: '{Con} dùng tiếng Anh để học và làm việc nhóm mỗi ngày, chứ không chỉ học thêm giờ tiếng Anh. Chương trình theo chuẩn Common Core của Mỹ.', loi: 'Tiếng Anh dùng được thật, không chỉ để thi', bai: 'Con học tiếng Anh nhiều năm, mà gặp người nước ngoài vẫn im lặng?' },
 'Con tự lập': { hoi: 'Ở nhà, việc gì {con} tự làm mà không cần ba mẹ nhắc ạ?', noi: 'Trường dạy theo hướng trải nghiệm: {con} tự tìm hiểu, tự làm, sai thì tự sửa. Sự tự lập đến từ những việc nhỏ như vậy mỗi ngày.', loi: 'Con tự làm được việc của mình', bai: 'Có một lúc ba mẹ phải lùi lại một bước để con tự làm.' },
 'Con hạnh phúc': { hoi: 'Điều gì làm {con} vui nhất khi đi học về ạ?', noi: 'Trường chăm sóc cả đời sống tinh thần của học sinh, có tư vấn tâm lý học đường khi con cần.', loi: 'Con vui khi đến trường', bai: 'Câu đầu tiên hỏi con sau giờ học: “Hôm nay được mấy điểm?” hay “Hôm nay có gì vui?”' },
 'Hướng nghiệp sớm': { hoi: '{Con} đã từng nói lớn lên muốn làm gì chưa ạ?', noi: 'Trường có chương trình hướng nghiệp theo từng em, bắt đầu sớm để con hiểu mình trước khi chọn ngành.', loi: 'Con hiểu mình trước khi chọn ngành', bai: 'Lớp 12 mới hỏi con thích gì thì có muộn không?' },
 'Du học': { hoi: 'Gia đình mình nghĩ đến nước nào, và khoảng lớp mấy ạ?', noi: 'Học sinh của trường đã trúng tuyển đại học ở 16 quốc gia và vùng lãnh thổ. Trường liên kết đào tạo với Mount Vernon School ở Mỹ.', loi: 'Chuẩn bị du học mà vẫn ở gần ba mẹ', bai: 'Chuẩn bị cho con du học bắt đầu từ đâu, nếu chưa muốn xa con sớm?' },
 'Đỗ đại học tốt trong nước': { hoi: '{M} đang nghĩ đến trường hay khối ngành nào cho {con} ạ?', noi: 'Ở Explore và Discover, {con} học chương trình của Bộ Giáo dục và Đào tạo tích hợp với chương trình Mỹ và tốt nghiệp bằng THPT Việt Nam.', loi: 'Vững chương trình trong nước, thêm lợi thế tiếng Anh', bai: 'Học trường song ngữ rồi có thi được đại học trong nước không?' },
 'Kỹ năng sống': { hoi: '{M} thấy {con} cần luyện thêm điều gì nhất khi ở cùng bạn bè ạ?', noi: '{Con} được làm dự án cùng bạn, tập trình bày, chia việc và giải quyết vấn đề thật.', loi: 'Con biết hợp tác và nói lên ý mình', bai: 'Điểm cao mà không dám giơ tay phát biểu, ba mẹ có lo không?' } };
/* Điều ba mẹ lo: sau câu nói là gì, trả lời, câu hỏi tiếp, bản ngắn cho bảng hỏi đáp */
const LO = {
 'Học phí': { cau: 'Học phí cao quá em ạ.', sau: 'Ba mẹ muốn biết khoản tiền này có đáng và có theo được lâu dài không.', tra: 'Dạ, {e} hiểu, đây là khoản lớn và đi cùng {con} nhiều năm. {PHI} {E} gửi {m} bảng tính đủ các khoản để cả nhà cân nhắc cho thoải mái ạ.', hoi: '{M} muốn {e} tính thêm xe đưa đón và ăn sáng luôn không ạ?', h: 'Chi phí một năm khoảng bao nhiêu?', d: '{PHINGAN}', bai: 'Nhìn học phí thế nào cho đúng: đừng chỉ hỏi “bao nhiêu”, hãy hỏi “đã gồm những gì”.' },
 'Kiến thức nền yếu đi': { cau: 'Học nhiều tiếng Anh thì Toán, Văn có yếu đi không?', sau: 'Ba mẹ sợ con mất gốc và khó quay lại chương trình trong nước.', tra: 'Dạ, {m} lo vậy là rất phải. {NEN} Toán được dạy phân hoá từ cơ bản đến nâng cao, còn Văn – Tiếng Việt là chương trình riêng của trường.', hoi: '{M} thấy {con} đang vững môn nào nhất ạ?', h: 'Toán và Văn có yếu đi không?', d: '{NENNGAN}', bai: 'Học song ngữ có làm con yếu Toán, Văn? Ba điều nên hỏi trường trước khi chọn.' },
 'Con khó thích nghi': { cau: 'Con nhà {m} nhát, sợ con không theo được.', sau: 'Ba mẹ sợ con buồn, và sợ mình chọn sai cho con.', tra: 'Dạ, đổi trường thì bạn nào cũng cần thời gian, {m} lo vậy là đúng ạ. {E} mời {con} đến trường chơi trước để làm quen, chưa cần quyết định gì. Khi vào học, trường có tư vấn tâm lý học đường nếu con cần.', hoi: 'Ở lớp bây giờ, {con} thường chơi với bạn như thế nào ạ?', h: '{Con} có thích nghi được không?', d: 'Con đến trường làm quen trước, làm đánh giá đầu vào để chọn mức vừa sức, và có tư vấn tâm lý học đường khi cần.', bai: 'Con nhút nhát có nên chuyển trường? Bắt đầu bằng một buổi đến chơi.' },
 'Đường đi học xa': { cau: 'Nhà {m} xa trường quá.', sau: 'Ba mẹ thương con phải dậy sớm và lo không sắp xếp được việc đưa đón.', tra: 'Dạ, dậy sớm mỗi ngày thì ai cũng xót con ạ. Trường có xe đưa đón, {XE} {E} kiểm tra tuyến và giờ đón gần nhà mình rồi báo {m}. [Tư vấn viên kiểm tra tuyến xe]', hoi: 'Nhà mình ở khu nào để {e} xem tuyến cho đúng ạ?', h: 'Đi học xa thì sao?', d: 'Trường có xe đưa đón, {XE} Gia đình nên đi thử một buổi để biết thời gian thật.', bai: 'Chọn trường gần nhà hay trường hợp con? Cách tính cả thời gian trên đường.' },
 'Chất lượng giáo viên': { cau: 'Giáo viên bên em thế nào, có hay thay không?', sau: 'Ba mẹ cần biết ai ở cạnh con mỗi ngày và ai kiểm tra chất lượng.', tra: 'Dạ, thầy cô là người ở cạnh {con} mỗi ngày nên {m} hỏi vậy rất đúng. Trường có Hội đồng Khoa học và Sư phạm hơn 45 chuyên gia, lo việc thiết kế chương trình, đào tạo giáo viên và dự giờ. {E} xếp để {m} gặp thầy cô khi đến trường nhé. [Tư vấn viên xác nhận lịch]', hoi: '{M} mong thầy cô để ý điều gì nhất ở {con} ạ?', h: 'Ai lo chất lượng giáo viên?', d: 'Hội đồng hơn 45 chuyên gia thiết kế chương trình, đào tạo giáo viên và dự giờ thường xuyên.', bai: 'Đi tham quan trường, đừng chỉ nhìn phòng học. Hãy hỏi về thầy cô.' },
 'Đầu ra chưa rõ': { cau: 'Học xong thì đầu ra thế nào?', sau: 'Ba mẹ cần bằng chứng để tin và để nói lại với gia đình.', tra: 'Dạ, {m} cần bằng chứng là đúng ạ. Theo website trường, 91% học sinh đạt SAT từ 1400 và 43% trúng tuyển các đại học hàng đầu thế giới. Mỗi bạn một khác, nên trường có lộ trình hướng nghiệp riêng cho từng em.', hoi: 'Gia đình mình hướng {con} học trong nước hay du học ạ?', h: 'Đầu ra của trường thế nào?', d: '91% học sinh đạt SAT từ 1400, trúng tuyển đại học ở 16 quốc gia. Mỗi em có lộ trình hướng nghiệp riêng.', bai: 'Đọc số liệu đầu ra của một trường thế nào cho đúng?' },
 'Áp lực học': { cau: 'Chị không muốn con học căng quá.', sau: 'Ba mẹ từng thấy con mệt mỏi và không muốn lặp lại.', tra: 'Dạ, {e} rất hiểu, không ba mẹ nào muốn con học trong căng thẳng. Trường xây dựng hệ sinh thái chăm sóc tinh thần cho học sinh, có tư vấn tâm lý học đường, và chọn chương trình theo sức của từng em.', hoi: '{M} thấy {con} hay căng thẳng nhất vào lúc nào ạ?', h: '{Con} có bị áp lực không?', d: 'Con học chương trình vừa sức theo đánh giá đầu vào, và có tư vấn tâm lý học đường đồng hành.', bai: 'Con học giỏi mà không vui, ba mẹ nên bắt đầu từ đâu?' } };
const MONG0 = t => ({ hoi: `{M} kể thêm giúp {e} về điều này được không ạ: ${low(t)}?`, noi: `{E} ghi lại điều gia đình mong: ${low(t)}. [Tư vấn viên bổ sung trường đáp ứng thế nào]`, loi: up(t), bai: `Ba mẹ mong ${low(t)}, nên hỏi trường điều gì?` });
const LO0 = t => ({ cau: `${up(t).replace(/[.?!]$/, '')}.`, sau: 'Đây là điều riêng của gia đình, nên hỏi thêm trước khi trả lời.', tra: `Dạ, {e} hiểu điều này làm {m} băn khoăn. Để trả lời cho chắc, {e} hỏi lại nhà trường rồi báo {m} trong hôm nay ạ. [Tư vấn viên bổ sung câu trả lời về: ${low(t)}]`, hoi: 'Chuyện này đang ảnh hưởng đến {con} thế nào ạ?', h: up(t).replace(/[.?!]$/, '') + '?', d: '[Tư vấn viên bổ sung câu trả lời sau khi hỏi nhà trường]', bai: `${up(t).replace(/[.?!]$/, '')}: ba mẹ nên hỏi trường những gì?` });

/* Đọc hồ sơ thành dữ liệu để điền */
function doc(c) {
 const p = c.p, v = c.v || 0, dx = p.dx || 'Chị', m = dx.toLowerCase(), e = /Cô|Chú/.test(dx) ? 'cháu' : 'em', F = c.FEES[p.coso];
 const con = p.con || 'con'; ten = p.con || ''; const so = +String(p.lop || '').replace(/\D/g, '') || 0, g = p.lop ? Math.min(12, so + 1) : 0, co = p.coso && p.coso !== 'Chưa chọn';
 const hop = l => { const q = l.match(/(\d+)(?:–(\d+))?/); return q ? g >= +q[1] && g <= +(q[2] || q[1]) : l === (g < 6 ? 'Tiểu học' : g < 10 ? 'THCS' : 'THPT'); };
 const mong = c.vals(p, 'mong'), lo = c.vals(p, 'lo'), ns = (String(p.ns || '').replace(/(\d)[.](\d{3})\b/g, '$1$2').match(/\d+(?:,\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.'))).filter(x => x >= 50 && x < 2000).pop() || 0;
 const mo = window.TRUONG?.S[c.sch]?.ct, ds = F && g ? Object.entries(F.p).filter(([k]) => !mo || mo.includes(k)).flatMap(([k, d]) => d.r.filter(x => hop(x[0])).slice(0, 1).map(x => ({ k, cap: x[0], hp: x[1], pt: d.dev, an: x[2], tong: x[1] + d.dev + x[2], i: c.PROG[0].indexOf(k) }))) : [];
 ds.forEach(x => { x.d = (p.ct === x.k ? 3 : 0) + (ns && x.tong > ns * 1.05 ? -3 : 0) + (mong.includes('Du học') && /Adventure|Journey/.test(x.k) ? 2 : 0) + (mong.includes('Tiếng Anh vững') && x.k !== 'Explore' ? 1 : 0) + (mong.includes('Đỗ đại học tốt trong nước') && /Explore|Discover/.test(x.k) ? 1 : 0) + (lo.includes('Kiến thức nền yếu đi') && /Explore|Discover/.test(x.k) ? 1 : 0) + (lo.includes('Học phí') ? -x.tong / 400 : 0); });
 ds.sort((a, b) => b.d - a.d); const chon = p.ct && p.ct !== 'Chưa rõ' ? p.ct : ds[0]?.k || (mo?.length === 1 ? mo[0] : ''), ph = ds.find(x => x.k === chon), i = c.PROG[0].indexOf(chon), pt = i > 0 ? parseInt(c.PROG[2][i]) : 0;
 const x = { m, M: dx, e, E: up(e), goi: p.ten ? `${m} ${p.ten}` : m, Goi: p.ten ? `${dx} ${p.ten}` : dx, con, Con: up(con), coso: co ? p.coso : '[cơ sở]', ct: chon || '[chương trình]', truong: p.truong ? low(p.truong) : 'trường hiện tại', can: p.can ? low(p.can) : 'một trường khác', lop: g ? 'lớp ' + g : 'năm học tới', nay: p.lop ? p.lop.toLowerCase() : '',
  PHI: ph ? `${ph.k} ${ph.cap} ở ${p.coso} khoảng ${tr(ph.tong)} triệu một năm, gồm học phí, phí phát triển trường và tiền ăn.` : 'Học phí tuỳ chương trình và cơ sở. [Tư vấn viên bổ sung mức phí]',
  PHINGAN: ph ? `${ph.k} ${ph.cap} khoảng ${tr(ph.tong)} triệu, gồm học phí, phí phát triển trường và tiền ăn. Chưa gồm xe và ưu đãi.` : 'Tuỳ chương trình và cơ sở. [Tư vấn viên bổ sung mức phí]',
  NEN: pt && pt < 50 ? `Ở ${chon}, khoảng ${100 - pt}% thời lượng học bằng tiếng Việt, theo chương trình của Bộ Giáo dục và Đào tạo tích hợp với chương trình Mỹ.` : chon ? `${chon} có khoảng ${pt}% thời lượng học bằng tiếng Anh, nên mình cùng xem kỹ con cần giữ phần tiếng Việt đến đâu. Nếu muốn nhiều tiếng Việt hơn, gia đình có thể xem Explore hoặc Discover.` : 'Ở Explore và Discover, hơn một nửa thời lượng học bằng tiếng Việt.',
  NENNGAN: pt && pt < 50 ? `Khoảng ${100 - pt}% thời lượng học bằng tiếng Việt, theo chương trình của Bộ Giáo dục và Đào tạo tích hợp với chương trình Mỹ.` : 'Mỗi chương trình có tỉ lệ tiếng Việt khác nhau. Explore và Discover giữ hơn một nửa thời lượng tiếng Việt.',
  XE: F ? `phí khoảng ${F.bus[0]} triệu một năm nếu dưới 12 km và ${F.bus[1]} triệu nếu từ 12 km.` : 'phí tính theo quãng đường.' };
 const f = s => { for (let k = 0; k < 3; k++) s = s.replace(/\{([A-Za-z]+)\}/g, (q, n) => n in x ? x[n] : q); return s.replace(/(^|[.?!“"]\s*|\n|: )con (có|đang|thích|nghe|hay)/g, (q, a, b) => a.endsWith(': ') ? q : `${a}Con ${b}`); };
 const MO = (mong.length ? mong : ['Con hạnh phúc', 'Con tự lập']).map(t => ({ t, ...(MONG[t] || MONG0(t)) })), LL = (lo.length ? lo : ['Con khó thích nghi', 'Học phí']).map(t => ({ t, ...(LO[t] || LO0(t)) }));
 const tinh = String(p.tinh || '').split(/(?<=[.!])\s+/).map(s => s.trim().replace(/\.$/, '')).filter(Boolean).map(s => /^(Thích|Hơi|Nhút|Nhát|Ngoan|Giỏi|Hay|Ít|Mê|Rất|Năng|Hiếu|Tự|Nhanh|Chăm|Vui|Nhạy|Hướng|Trầm|Có|Học|Yêu|Sợ|Dễ|Khó|Thông|Tò|Lanh|Chậm)/.test(s) ? con + ' ' + low(s) : s), dc = c.CAMP.find(a => a[0] === p.coso)?.[1] || '[địa chỉ cơ sở]';
 return { p, v, x, f, MO, LL, ds, ph, chon, ns, F, tinh, dc, g, co, mongThat: mong, loThat: lo, extra: (c.extra || '').trim(), sch: c.sch || 'gen', PROG: c.PROG, i, a: (...o) => o[v % o.length] };
}
const doiTuong = d => `ba mẹ có con sắp vào ${d.g ? 'lớp ' + d.g : 'năm học mới'}${d.co ? ' ở khu vực ' + d.p.coso : ''}`;
const dongPhi = r => `| ${r.k} · ${r.cap} | ${tr(r.hp)} | ${tr(r.pt)} | ${tr(r.an)} | **${tr(r.tong)}** |`;
const bangPhi = d => d.ds.length ? `| Chương trình | Học phí | Phát triển trường | Ăn trưa và xế | Tổng (triệu/năm) |\n|---|---|---|---|---|\n${d.ds.map(dongPhi).join('\n')}\n\nNăm học 2026–2027, chưa trừ ưu đãi, chưa gồm phí tuyển sinh, xe, ăn sáng, đồng phục, sách vở.` : '[Tư vấn viên chọn cơ sở và lớp của con trong Hồ sơ để có bảng phí]';
const thich = d => d.tinh[0] ? `{E} nhớ {m} kể: ${ke(d.tinh[0])}.` : '';

const T = {
goi: d => `## Mở lời
“${d.a(`Dạ {e} chào {goi}, {e} gọi từ The Dewey Schools. {M} vừa quan tâm đến ${d.g ? 'lớp ' + d.g : 'chương trình học'} cho {con}${d.co ? ' ở {coso}' : ''}. {M} tiện nói chuyện với {e} khoảng năm phút không ạ?`, `Dạ {goi} ơi, {e} ở The Dewey Schools ạ. {E} gọi để nghe {m} kể thêm về {con}, rồi mới tư vấn cho đúng. Giờ này {m} nghe máy có tiện không ạ?`)}”

## Câu hỏi huấn luyện
Hỏi từng câu, đợi ba mẹ nói hết, chưa vội tư vấn.
- “${d.p.truong ? '{Con} đang học ở {truong}, {m}' : '{M}'} thấy {con} vui nhất ở điều gì, và còn điều gì {m} chưa yên tâm ạ?”
${d.MO.slice(0, 2).map(x => `- “${x.hoi}”`).join('\n')}
- “Ba năm nữa, {m} mong thấy {con} khác bây giờ ở điểm nào ạ?”
- “Nếu chấm từ 1 đến 10, hiện giờ {m} yên tâm về việc học của {con} ở mức mấy ạ? Điều gì sẽ giúp lên thêm một điểm?”

## Nghe và nhắc lại
“{E} nhắc lại xem đã hiểu đúng chưa nhé. {M} mong {con} có được: ${low(d.MO[0].loi)}. Và {m} còn băn khoăn chuyện ${low(d.LL[0].t)}. {E} hiểu vậy đã đủ chưa, {m} muốn thêm gì không ạ?”

## Kết nối với Dewey
“${thich(d)} ${d.MO[0].noi}”

## Ba mẹ chọn bước tiếp theo
“Theo {m}, bước nào sẽ giúp nhà mình rõ hơn lúc này ạ: xem trước bảng chi phí, nói chuyện với thầy cô, hay cho {con} đến trường một buổi?”

Nếu ba mẹ muốn đến trường: “${d.a('{E} mời cả nhà ghé trường để {con} xem lớp học thật, {m} cũng tiện hỏi thêm. Sáng thứ Bảy hay chiều Chủ nhật thì hợp với nhà mình hơn ạ?', 'Nghe {e} nói không bằng để {con} tự nhìn. {M} cho {con} đến chơi một buổi, chưa cần quyết định gì đâu ạ. Cuối tuần này hay đầu tuần sau thì tiện hơn ạ?')}” [Tư vấn viên xác nhận lịch đón khách]

## Khi ba mẹ ngần ngại
${d.LL.slice(0, 2).map(x => `**“${x.cau}”**\n“${x.tra} ${x.hoi}”`).join('\n\n')}

**“Để {m} bàn lại với gia đình đã.”**
“Dạ đúng rồi ạ, chuyện của {con} thì cả nhà cùng bàn là tốt nhất. {E} gửi {m} bản tóm tắt để {m} tiện đưa mọi người xem nhé.”

## Kết cuộc gọi
“{E} cảm ơn {m} đã chia sẻ. {E} nhắn lại nội dung vừa trao đổi qua Zalo ngay bây giờ. {M} cần gì cứ nhắn {e} ạ.”`,

zalo: d => `## Tin ngay sau gọi
Dạ {e} chào {goi}, {e} là [tên tư vấn viên] ở The Dewey Schools vừa nói chuyện với {m} ạ. {E} cảm ơn {m} đã kể cho {e} nghe về {con}. {E} ghi lại hai điều {m} quan tâm nhất: ${low(d.MO[0].loi)}, và chuyện ${low(d.LL[0].t)}. {E} chuẩn bị thông tin đúng hai điều này rồi gửi {m} nhé.

## Tin sau 1 ngày
${d.a('{Goi} ơi, {e} gửi {m} phần hôm qua mình nói dở ạ.', 'Dạ {e} chào {goi}, như đã hẹn, {e} gửi {m} thông tin ạ.')}
${d.LL[0].d}
${d.MO[0].noi}
{M} xem khi nào rảnh cũng được, chỗ nào chưa rõ cứ nhắn {e} ạ.

## Tin nhắc hẹn
Dạ {e} chào {goi}, {e} nhắc lịch cả nhà ghé trường ạ:
- Thời gian: [giờ, ngày]
- Địa điểm: Dewey {coso}, ${d.dc}
- Người đón: [tên tư vấn viên, số điện thoại]
${d.tinh[0] ? `{Con} mang theo một món con thích để kể cho thầy cô nghe nhé.` : '{Con} mặc thoải mái để chạy nhảy nhé.'} Nếu nhà mình bận đột xuất, {m} nhắn {e} đổi lịch, không sao đâu ạ.`,

hoi: d => `## Hiện tại
- “Một ngày đi học của {con} bây giờ thế nào ạ?”
- “${d.p.truong ? 'Ở {truong}, điều' : 'Điều'} gì {m} thấy ổn và muốn giữ lại cho {con}?”
${d.tinh[0] ? `- “{M} có nói ${ke(d.tinh[0])}. {M} nhận ra điều đó từ khi nào ạ?”` : '- “{Con} thích làm gì nhất khi rảnh ạ?”'}

## Điều chưa ổn
${d.LL.map(x => `- “${x.t === 'Học phí' ? 'Gia đình mình đã nghĩ đến khoảng nào cho việc học của {con} mỗi năm chưa ạ?' : x.hoi}” (tìm hiểu về: ${low(x.t)})`).join('\n')}
- “Nếu một năm nữa mọi thứ vẫn như bây giờ, {m} thấy sao ạ?”

## Mong muốn
${d.MO.map(x => `- “${x.hoi}” (tìm hiểu về: ${low(x.t)})`).join('\n')}
- “Trong những điều {m} vừa kể, điều nào quan trọng nhất ạ?”

## Cách ra quyết định
- “Ngoài {m}, còn ai trong nhà cùng chọn trường cho {con} ạ?”
- “${d.p.can ? 'Nhà mình đang xem thêm {can}. {M} so sánh theo những tiêu chí nào ạ?' : '{M} có đang xem thêm trường nào để so sánh không ạ?'}”
- “Khi nào thì gia đình muốn chọn xong để {con} có thời gian chuẩn bị ạ?”

## Câu nên tránh
- “Sao {m} không cho con học trường tốt hơn?” Nghe như chê lựa chọn cũ.
- “Ngân sách của {m} bao nhiêu?” khi vừa mới gọi. Hãy hỏi sau khi đã hiểu về {con}.
- Hỏi liền ba câu. Mỗi lần một câu, rồi im lặng để nghe.`,

chan: d => `## Điều đã biết
- Con: ${[d.p.con, d.p.lop && 'đang học ' + d.p.lop.toLowerCase(), d.p.truong && low(d.p.truong)].filter(Boolean).join(', ') || '[chưa có thông tin]'}.
${d.p.tinh ? `- Tính cách: ${low(d.p.tinh)}\n` : ''}- Mong: ${d.mongThat.join(', ') || '[chưa hỏi]'}.
- Lo: ${d.loThat.join(', ') || '[chưa hỏi]'}.
${d.p.can ? `- Đang cân nhắc: ${low(d.p.can)}.\n` : ''}${d.p.ns ? `- Ngân sách: ${low(d.p.ns)}.\n` : ''}- Đang ở bước: ${low(d.p.gd || 'mới để lại thông tin')}.

## Điều đang phỏng đoán
Đây là suy đoán để chuẩn bị, cần hỏi lại, không nói thẳng với ba mẹ.
${d.LL.map(x => `- Khi nhắc đến **${low(x.t)}**: ${low(x.sau)}`).join('\n')}

## Cách tiếp cận
- Mở đầu bằng chuyện của {con}, chưa nói về trường.
- Công nhận nỗi lo ${low(d.LL[0].t)} trước, rồi mới đưa thông tin.
- Điểm chạm chính: **${d.MO[0].loi}**. ${d.MO[0].noi}
${d.p.ghi ? `- Lưu ý từ ghi chú: ${low(d.p.ghi)}\n` : ''}- ${/Đã tham quan|cân nhắc/.test(d.p.gd || '') ? 'Gia đình đã đi xa trong hành trình, nên giúp họ gỡ nốt điều còn vướng, không giới thiệu lại từ đầu.' : 'Mục tiêu của lần gặp tới chỉ là một bước nhỏ: mời {con} đến trường.'}

## Điều cần hỏi thêm
${[!d.p.tinh && '- Tính cách và điều con thích.', !d.p.ns && '- Mức chi phí gia đình thấy thoải mái.', !d.p.can && '- Trường khác gia đình đang xem.', '- Ai là người quyết định cuối cùng.', '- Vì sao gia đình muốn đổi trường vào lúc này.'].filter(Boolean).join('\n')}`,

chon: d => { const [n, h] = [d.ph || d.ds[0], d.ds.find(x => x !== (d.ph || d.ds[0]))], P = d.PROG, mo = r => `- Tiếng Anh khoảng ${P[2][r.i]} thời lượng, ${P[3][r.i]} tiết mỗi tuần.\n- Bằng tốt nghiệp: ${P[4][r.i]}.\n- Mục tiêu: ${P[5][r.i]}.\n- Chi phí khoảng **${tr(r.tong)} triệu** một năm${d.ns ? r.tong > d.ns ? `, cao hơn ngân sách ${tr(d.ns)} triệu khoảng ${tr(r.tong - d.ns)} triệu` : `, trong ngân sách ${tr(d.ns)} triệu` : ''}.`;
 if (!n) return `## Gợi ý chính\n[Tư vấn viên chọn cơ sở và lớp của con trong Hồ sơ để app gợi ý chương trình và chi phí]\n\n## So sánh nhanh\n| | ${P[0].slice(1).join(' | ')} |\n|---|---|---|---|---|---|\n${P.slice(1).map(r => '| ' + r.join(' | ') + ' |').join('\n')}`;
 return `## Gợi ý chính: ${n.k}
${mo(n)}
- Vì sao hợp: gia đình mong ${d.MO.map(x => low(x.t)).join(', ')}. ${d.MO[0].noi}
${d.chon && !d.ph ? `\nLưu ý: ${d.p.coso} chưa có ${d.chon} cho ${d.x.lop} trong bảng phí đã công bố. [Tư vấn viên kiểm tra lại với cơ sở]\n` : ''}
## Phương án hai${h ? ': ' + h.k : ''}
${h ? mo(h) + `\n- Nên chọn khi: ${h.tong < n.tong ? 'gia đình muốn nhẹ chi phí hơn hoặc con cần thêm thời gian làm quen với tiếng Anh.' : 'con đã quen học bằng tiếng Anh và gia đình hướng đến bằng quốc tế.'}` : `Ở ${d.p.coso}, bảng phí hiện chỉ có một chương trình cho ${d.x.lop}. Gia đình có thể xem thêm cơ sở khác.`}

## Chi phí công bố
${bangPhi(d)}

## Điều cần kiểm tra
- Kết quả đánh giá đầu vào của {con}. Mỗi bạn được làm tối đa hai lần, cách nhau ít nhất một tháng.
- Cơ sở còn chỗ ở {lop} không. [Tư vấn viên kiểm tra]
- Ưu đãi đang áp dụng. [Tư vấn viên bổ sung]

## Câu nói gợi ý
“{E} nghiêng về ${n.k} cho {con}, vì điều gia đình mong nhất là ${low(d.MO[0].loi)}. Nhưng {e} muốn {con} làm đánh giá đầu vào trước, rồi mình mới quyết cho chắc ạ.”`; },

tour: d => `## Trước khi đến
- Nhắn {goi} giờ hẹn, chỗ gửi xe, tên người đón. Địa chỉ: ${d.dc}.
- Báo trước với lớp sẽ ghé và người gặp gia đình. [Tư vấn viên xác nhận với cơ sở]
- Chuẩn bị ${d.ds.length ? 'bảng chi phí ' + d.chon : 'bảng chi phí'} và ${d.tinh[0] ? `một hoạt động hợp với con (${ke(d.tinh[0])})` : 'một hoạt động nhỏ cho con'}.

## Đón tiếp
Chào {con} trước, ngồi xuống ngang tầm mắt con: “Chào {con}, hôm nay con dẫn ba mẹ đi xem trường nhé. Con muốn xem chỗ nào trước?”

## Từng điểm dừng
| Điểm dừng | Nói gì | Hỏi gì |
|---|---|---|
| Lớp học | ${d.MO[0].noi} | “{M} thấy không khí lớp thế nào ạ?” |
| Thư viện, phòng chức năng | Con được tự tìm hiểu và làm dự án cùng bạn | “{Con} thích góc nào nhất?” |
| Khu ăn, sân chơi | Bữa trưa và bữa xế đã có trong chi phí năm học | “Ở nhà {con} ăn uống có dễ không ạ?” |
| Gặp thầy cô | Hơn 45 chuyên gia đào tạo giáo viên và dự giờ | “{M} muốn hỏi thầy cô điều gì ạ?” |

## Con trải nghiệm
Để {con} tham gia một hoạt động 15–20 phút, ba mẹ quan sát từ xa. Ghi lại một chi tiết thật về con để kể lại khi ngồi nói chuyện.

## Ngồi lại
- “Đi một vòng rồi, điều gì làm {m} thấy yên tâm nhất ạ?”
- “Còn điều gì {m} vẫn chưa yên tâm?”
${d.LL.slice(0, 2).map(x => `- Nếu nhắc đến ${low(x.t)}: “${x.tra}”`).join('\n')}
- Kết: “Bước tiếp theo là cho {con} làm đánh giá đầu vào. {M} muốn {e} giữ lịch buổi nào ạ?”`,

chot: d => `## Mở đầu
“{E} cảm ơn {goi} đã dành thời gian. {E} chuẩn bị phần này riêng cho {con}. Chỗ nào chưa đúng với con, {m} cứ dừng {e} lại ạ.”

## Câu chuyện của con
“${d.tinh.length ? `{M} kể với {e}: ${d.tinh.map(ke).join('; ')}.` : '{E} muốn nghe {m} kể thêm về {con} trước.'} {E} nghĩ con không cần một nơi hoàn hảo, con cần một nơi hiểu con.”
(Dừng lại, hỏi: “{E} hiểu vậy đã đúng chưa ạ?”)

## Điều gia đình mong
${d.MO.map(x => `- **${x.loi}.** “${x.noi}”`).join('\n')}

## Ba lý do phù hợp
1. **Chương trình ${d.chon || 'phù hợp'}.** “${d.i > 0 ? `Khoảng ${d.PROG[2][d.i]} thời lượng học bằng tiếng Anh, bằng tốt nghiệp là ${d.PROG[4][d.i]}, mục tiêu ${d.PROG[5][d.i]}.` : '{E} so các chương trình rồi chọn cùng {m}.'}”
2. **Cách học.** “{Con} học bằng trải nghiệm: tự tìm hiểu, tự làm, sai rồi sửa.”
3. **Người đồng hành.** “Hơn 45 chuyên gia trong Hội đồng Khoa học và Sư phạm thiết kế chương trình, đào tạo giáo viên và dự giờ.”

## Trả lời điều còn lo
${d.LL.map(x => `**${x.t}.** “${x.tra}”`).join('\n\n')}

## Bằng chứng
“Theo website trường: 91% học sinh đạt SAT từ 1400, 43% trúng tuyển đại học hàng đầu thế giới, tổng học bổng và hỗ trợ tài chính 253,5 tỷ đồng. {Con} sẽ có con đường của riêng mình, đây chỉ là điều các bạn đi trước đã làm được.”

## Chi phí
${bangPhi(d)}
${d.ph && d.ns ? `\n“${d.ph.tong <= d.ns ? `Mức này nằm trong khoản ${tr(d.ns)} triệu nhà mình dự tính. Nếu đi xe thì thêm ${d.F.bus[0]} đến ${d.F.bus[1]} triệu, {e} nói trước để {m} cân nhắc ạ.` : `Mức này cao hơn khoản ${tr(d.ns)} triệu nhà mình dự tính khoảng ${tr(d.ph.tong - d.ns)} triệu. {E} nói rõ để mình cùng xem phương án khác nếu cần ạ.`}”` : ''}
Ưu đãi đang áp dụng: [Tư vấn viên bổ sung]

## Lời chốt
“Từ đầu đến giờ, điều gì làm {m} thấy hợp với {con} nhất ạ?”
(Nghe hết, rồi nhắc lại bằng lời của {m}.)
“Vậy mình đi từng bước nhỏ nhé: {con} làm đánh giá đầu vào trước, có kết quả rồi cả nhà quyết định. {E} giữ lịch sáng thứ Bảy hay một buổi trong tuần thì tiện hơn ạ?” [Tư vấn viên xác nhận lịch]`,

phan: d => [...d.LL, { t: 'Để về bàn lại', cau: 'Để {m} về bàn lại với gia đình.', sau: 'Có thể còn một điều chưa nói ra, hoặc cần thêm người đồng ý.', tra: 'Dạ đúng rồi ạ, cả nhà cùng bàn là tốt nhất. {E} gửi bản tóm tắt để {m} dễ nói lại.', hoi: '{M} đoán mọi người sẽ hỏi điều gì nhiều nhất ạ?' }, ...(d.p.can ? [{ t: 'Đang xem trường khác', cau: `{M} đang xem {can} nữa.`, sau: 'Ba mẹ cần một cách so sánh công bằng.', tra: 'Dạ, đi xem cả hai nơi là đúng ạ. Trường nào cũng có điểm tốt, quan trọng là nơi nào hợp với {con}.', hoi: '{M} đặt tiêu chí nào lên đầu để {e} trả lời đúng phần đó ạ?' }] : [])].map(x => `## “${x.cau}”
- **Điều phía sau:** ${x.sau}
- **Trả lời:** “${x.tra}”
- **Hỏi tiếp:** “${x.hoi}”`).join('\n\n') + `

## Nhớ ba điều
1. Đồng cảm trước, thông tin sau.
2. Không chắc thì hẹn trả lời, đừng đoán.
3. Không hối, không nói “sắp hết chỗ” nếu không đúng.`,

so: d => { const L = d.extra.split('\n').map(x => x.trim()).filter(Boolean), P = d.PROG, i = d.i;
 return `## Tiêu chí của gia đình
${[...d.MO.map(x => x.loi), ...d.LL.map(x => 'Yên tâm về ' + low(x.t))].map((x, k) => `${k + 1}. ${x}`).join('\n')}

## Bảng so sánh
| Tiêu chí | Dewey ${d.x.coso} | ${up(d.x.can)} |
|---|---|---|
| Chương trình | ${d.chon || '[chương trình]'} | [cần hỏi] |
| Tiếng Anh | ${i > 0 ? P[2][i] + ' thời lượng' : 'từ 35% đến 95%'} | [cần hỏi] |
| Bằng tốt nghiệp | ${i > 0 ? P[4][i] : 'tuỳ chương trình'} | [cần hỏi] |
| Mục tiêu đầu ra | ${i > 0 ? P[5][i] : 'tuỳ chương trình'} | [cần hỏi] |
| Chi phí một năm | ${d.ph ? tr(d.ph.tong) + ' triệu, gồm học phí, phí phát triển trường, ăn' : '[chọn cơ sở và lớp trong Hồ sơ]'} | [cần hỏi, nhớ hỏi đã gồm những gì] |

## Thông tin đã nhập về trường kia
${L.length ? L.map(x => '- ' + x).join('\n') : 'Chưa có. Nhập điều đã kiểm chứng vào ô “Yêu cầu thêm” ở trên, mỗi ý một dòng, app sẽ đưa vào đây.'}

## Câu nói gợi ý
“{M} đi xem cả hai nơi là đúng ạ. {E} không so giúp {m} trường nào hơn, {e} chỉ giúp {m} so theo điều nhà mình cần nhất: ${low(d.MO[0].loi)}. Ở Dewey, ${ke(d.f(d.MO[0].noi))} {M} hỏi bên kia cùng câu này nhé.”

## Năm câu {m} nên hỏi cả hai trường
1. Học phí đã gồm những khoản nào, mỗi năm tăng ra sao?
2. Con học bao nhiêu phần tiếng Việt, bao nhiêu phần tiếng Anh?
3. Ai dự giờ và đào tạo giáo viên?
4. Tháng đầu tiên, trường giúp học sinh mới thế nào?
5. Con có được đến trải nghiệm trước không?`; },

nuoi: d => `## Lịch 14 ngày
| Ngày | Kênh | Mục đích |
|---|---|---|
| 1 | Zalo | Cảm ơn, tóm tắt điều gia đình quan tâm |
| 3 | Zalo | Gửi thông tin về ${low(d.LL[0].t)} |
| 5 | Gọi 5 phút | Hỏi thăm {con}, nghe thêm |
| 8 | Zalo | Gửi hình ảnh hoạt động ở trường |
| 11 | Zalo | Mời đến trường |
| 14 | Gọi | Chốt bước tiếp hoặc hẹn thời điểm khác |

## Nội dung từng lần
**Ngày 1.** Dạ {e} cảm ơn {goi} đã trò chuyện hôm nay. {E} nhớ nhất điều {m} mong cho {con}: ${low(d.MO[0].loi)}. {E} sẽ gửi {m} thông tin đúng phần này ạ.

**Ngày 3.** Dạ {goi} ơi, về chuyện ${low(d.LL[0].t)}, {e} gửi {m}: ${d.LL[0].d} {M} đọc khi rảnh nhé.

**Ngày 5 (gọi).** “{E} gọi hỏi thăm {con} tuần này đi học có vui không ạ? ${d.LL[1] ? d.LL[1].hoi : d.MO[0].hoi}”

**Ngày 8.** Dạ {e} gửi {m} vài hình các bạn đang học ở trường. ${d.tinh[0] ? `{E} nghĩ đến {con} vì {m} có kể ${ke(d.tinh[0])}.` : '{E} nghĩ {con} sẽ thích.'} [đính kèm hình được phép chia sẻ]

**Ngày 11.** Dạ cuối tuần này trường đón gia đình đến tham quan. {M} cho {con} ghé chơi một buổi nhé, chưa cần quyết định gì ạ. [Tư vấn viên xác nhận lịch]

**Ngày 14 (gọi).** “{E} muốn hỏi thật {m}: gia đình mình đang nghiêng về hướng nào ạ? Nếu chưa phải lúc này, {e} xin phép hẹn lại sau, {m} đừng ngại nói nhé.”

## Dấu hiệu nên gọi
- Hỏi về chi phí, lịch nhập học, hồ sơ.
- Chuyển tin cho người khác trong nhà hoặc hỏi thay người khác.
- Hỏi lại cùng một điều lần thứ hai.

## Dấu hiệu nên dừng
Không trả lời ba lần liền, hoặc nói đã chọn trường. Khi đó gửi một lời chúc {con} và để lại số liên hệ.`,

fb: d => `Dành cho: ${doiTuong(d)}. Các bài không nhắc tên gia đình trong hồ sơ.

## Bài cảm xúc
**${d.f(d.MO[0].bai).replace(d.x.con, 'con')}**

Nhiều ba mẹ kể với chúng tôi rằng điều khó nhất không phải là tìm một trường tốt. Khó nhất là biết nơi nào hợp với con mình.

Ở The Dewey Schools, con học bằng cách tự tìm hiểu, tự làm, và được phép sai để làm lại. Sự thay đổi thường bắt đầu từ những việc nhỏ: con kể chuyện lớp nhiều hơn, tự soạn cặp, dám giơ tay.

Con của bạn đang thích điều gì nhất? Kể cho chúng tôi nghe ở phần bình luận nhé.

**Gợi ý hình:** học sinh cùng làm một việc bằng tay, ánh sáng tự nhiên.

## Bài kiến thức
**${d.LL[0].bai}**

Trước khi chọn trường, ba mẹ thử hỏi ba câu này:
1. Một ngày học của con diễn ra thế nào?
2. Khi con gặp khó, ai là người đầu tiên giúp con?
3. Chi phí một năm đã gồm những khoản nào?

Trường nào trả lời rõ được cả ba câu là trường đáng để ba mẹ ghé thăm. Lưu bài này lại để mang theo khi đi xem trường nhé.

**Gợi ý hình:** thẻ chữ ba câu hỏi, nền xanh navy, chữ trắng, số màu vàng.

## Bài mời gọi
**Mời ba mẹ${d.g ? ` có con sắp vào lớp ${d.g}` : ''} đến thăm Dewey${d.co ? ' ' + d.p.coso : ''}**

Đến trường, con được xem lớp học thật, ba mẹ được hỏi thầy cô mọi điều còn băn khoăn. Gia đình chưa cần quyết định gì cả.

Thời gian: [ngày, giờ]
Địa điểm: ${d.dc}
Đăng ký: nhắn tin cho trang hoặc gọi 1900 3293

**Gợi ý hình:** khuôn viên ${d.co ? d.p.coso : 'trường'}, có học sinh đi vào cổng.

#TheDeweySchools #GiaoDucTraiNghiem`,

lich: d => { const a = d.MO[0], b = d.MO[1] || MONG['Con hạnh phúc'], q = d.LL[0], w = d.LL[1] || LO['Chất lượng giáo viên'], n = s => d.f(s).replaceAll(d.x.con, 'con').replaceAll(d.x.Con, 'Con'); return `## Mục tiêu
- Đối tượng: ${doiTuong(d)}.
- Sau 2 tuần: có danh sách ba mẹ quan tâm và lịch hẹn tham quan. [đặt con số mục tiêu]
- Tỉ lệ: 5 bài chia sẻ, 3 bài giải đáp, 2 bài mời gọi.

## Lịch đăng
| Ngày | Kênh | Chủ đề | Lời kêu gọi |
|---|---|---|---|
| Thứ Hai, tuần 1 | Facebook | ${n(a.bai)} | Kể chuyện của con |
| Thứ Ba, tuần 1 | Zalo của trường | ${n(q.bai)} | Lưu bài |
| Thứ Năm, tuần 1 | Video ngắn | Một ngày ở Dewey | Nhắn tin hỏi lịch tham quan |
| Thứ Sáu, tuần 1 | Facebook | ${n(w.bai)} | Đặt câu hỏi |
| Chủ nhật, tuần 1 | Facebook | Album hoạt động trong tuần | Gắn thẻ bạn bè |
| Thứ Hai, tuần 2 | Facebook | ${n(b.bai)} | Bình luận |
| Thứ Tư, tuần 2 | Zalo của trường | Cách đọc bảng học phí cho đúng | Nhận bảng tính chi phí |
| Thứ Năm, tuần 2 | Video ngắn | Thầy cô trả lời một câu hỏi của ba mẹ | Gửi câu hỏi |
| Thứ Sáu, tuần 2 | Facebook | Mời tham quan cuối tuần | Đăng ký |
| Chủ nhật, tuần 2 | Facebook | Hình ảnh buổi tham quan | Đăng ký buổi sau |

## Ba bài mẫu
**1. ${n(a.bai)}**
Có những điều con chỉ học được khi tự làm. Ở Dewey, mỗi bài học là một lần con được thử. Còn ở nhà, tuần này con đã tự làm được việc gì?

**2. ${n(q.bai)}**
${n(q.d)} Ba mẹ còn câu hỏi nào khác, để lại bình luận, chúng tôi trả lời từng câu.

**3. Mời ba mẹ ghé thăm trường**
Một buổi đến trường trả lời được nhiều hơn mười bài viết. Nhắn “THAM QUAN” để nhận lịch${d.co ? ' ở ' + d.p.coso : ''}.`; },

video: d => { const n = s => d.f(s).replaceAll(d.x.con, 'con').replaceAll(d.x.Con, 'Con'); return `Video dọc 45–60 giây, dành cho ${doiTuong(d)}.

## Câu mở
“${d.a(n(d.MO[0].bai), n(d.LL[0].bai))}”

## Phân cảnh và lời thoại
| Giây | Hình | Lời |
|---|---|---|
| 0–5 | Cận mặt một bạn nhỏ đang tập trung làm việc | “${n(d.MO[0].bai)}” |
| 5–15 | Các bạn làm dự án, trao đổi với nhau | “Ở đây, con học bằng cách tự làm. Sai thì làm lại.” |
| 15–30 | Thầy cô ngồi cạnh, nghe học sinh trình bày | “${n(d.MO[0].noi)}” |
| 30–42 | Một bạn kể điều mình thích ở trường, lời thật | [Để học sinh tự nói, không viết sẵn] |
| 42–55 | Ba mẹ và con đi qua cổng trường | “Đưa con đến xem thử một buổi. Con sẽ cho ba mẹ câu trả lời.” |
| 55–60 | Logo, hotline | The Dewey Schools · 1900 3293 |

## Chú thích
${n(d.LL[0].bai)} Xem hết video rồi nhắn “THAM QUAN” để nhận lịch${d.co ? ' ở ' + d.p.coso : ''} nhé.

## Trước khi quay
- Xin phép phụ huynh của các bạn có mặt trong hình.
- Quay ánh sáng tự nhiên, thu tiếng riêng.
- Có chữ trên màn hình, vì nhiều người xem không bật tiếng.`; },

moi: d => `## Thư mời
Kính gửi {goi},

${d.a(`{E} nhớ {m} từng chia sẻ mong {con} có được điều này: ${low(d.MO[0].loi)}. Vì vậy {e} nghĩ ngay đến gia đình mình khi trường chuẩn bị buổi [tên sự kiện].`, `Trường sắp tổ chức [tên sự kiện], và {e} rất mong được gặp {m} cùng {con}.`)}

Tại buổi này, gia đình mình sẽ:
- Xem một giờ học thật và trò chuyện với thầy cô.
- Nghe chia sẻ về ${low(d.LL[0].t)}, điều nhiều ba mẹ đang quan tâm.
- Để {con} tham gia hoạt động cùng các bạn.

Thời gian: [giờ, ngày]
Địa điểm: The Dewey Schools {coso}, ${d.dc}

{M} nhắn lại cho {e} số người đi cùng để {e} giữ chỗ trước [ngày] nhé ạ.

Trân trọng,
[Tên tư vấn viên] · The Dewey Schools · 1900 3293

## Tin Zalo
Dạ {goi} ơi, [ngày] này trường có [tên sự kiện] ở {coso}. {Con} được chơi và học thử cùng các bạn, còn {m} gặp thầy cô để hỏi về ${low(d.LL[0].t)}. {M} đi được thì nhắn {e} giữ chỗ nhé ạ.

## Tin nhắc
**Trước 2 ngày:** Dạ {e} nhắc {goi}, [thứ, ngày] mình gặp nhau ở trường lúc [giờ] ạ. Nhà mình đi mấy người để {e} chuẩn bị ạ?
**Sáng hôm đó:** Dạ {e} chờ nhà mình ở cổng chính ạ. Đến nơi {m} gọi {e} số [điện thoại] nhé.`,

open: d => `## Mục tiêu
- Đón ${doiTuong(d)}.
- Mỗi gia đình ra về với một điều đã rõ và một bước tiếp theo. [số gia đình dự kiến]

## Khung chương trình (150 phút)
| Thời gian | Nội dung | Phụ trách |
|---|---|---|
| 0–20 phút | Đón khách, con chọn thẻ màu theo sở thích | Tuyển sinh |
| 20–35 phút | Chào mừng, giới thiệu ngắn | Ban giám hiệu |
| 35–80 phút | Con vào lớp trải nghiệm, ba mẹ đi tham quan theo nhóm nhỏ | Giáo viên, tư vấn viên |
| 80–110 phút | Hỏi đáp: ${d.LL.map(x => low(x.t)).join(', ')} | Học thuật, tuyển sinh |
| 110–130 phút | Con kể lại điều mình vừa làm | Giáo viên |
| 130–150 phút | Tư vấn riêng, đặt lịch đánh giá đầu vào | Tư vấn viên |

## Lời dẫn
**Mở đầu:** “Chào mừng ba mẹ và các con đến với Dewey${d.co ? ' ' + d.p.coso : ''}. Hôm nay xin mời các con làm chủ nhà. Ba mẹ cứ đi, cứ hỏi, và nhớ nhìn xem con mình cười ở chỗ nào.”
**Chuyển sang hỏi đáp:** “Chúng tôi biết ba mẹ còn nhiều điều muốn hỏi. Không có câu hỏi nào là khó nói ở đây.”
**Kết:** “Cảm ơn các con đã kể chuyện. Ba mẹ chưa cần quyết định hôm nay. Tối nay, xin hỏi con một câu: con thích điều gì nhất?”

## Phân công
- Trước 7 ngày: chốt khách mời, gửi thư, kiểm tra phòng.
- Trước 1 ngày: nhắn nhắc, in thẻ tên, tập dượt đường đi.
- Trong ngày: mỗi tư vấn viên phụ trách tối đa 5 gia đình. Có người chụp ảnh, xin phép ba mẹ trước khi đăng.

## Sau sự kiện
- Trong 24 giờ: nhắn cảm ơn, kèm một chi tiết thật về con.
- Trong 3 ngày: gọi cho gia đình có câu hỏi chưa được trả lời.
- Trong 7 ngày: mời làm đánh giá đầu vào.`,

ads: d => { const n = s => d.f(s).replaceAll(d.x.con, 'con').replaceAll(d.x.Con, 'Con'); return `Dành cho: ${doiTuong(d)}.

## Tiêu đề (chọn một, thử hai mẫu)
1. ${d.g ? `Con sắp vào lớp ${d.g}? ` : ''}Đưa con đến xem trường trước đã
2. ${n(d.MO[0].loi)}
3. Ba mẹ hỏi, thầy cô Dewey trả lời
4. Một buổi ở trường, nhiều câu hỏi được giải đáp

## Nội dung
**Bản ngắn:** ${n(d.MO[0].loi)}. Đăng ký một buổi tham quan Dewey${d.co ? ' ' + d.p.coso : ''}, con được trải nghiệm, ba mẹ được hỏi trực tiếp thầy cô.

**Bản dài:** Chọn trường cho con là quyết định lớn, nên ba mẹ cần nhìn tận mắt. Đến Dewey${d.co ? ' ' + d.p.coso : ''}, con tham gia hoạt động cùng các bạn, ba mẹ xem lớp học thật và nhận bảng chi phí đủ từng khoản. Gia đình chưa cần quyết định gì trong buổi này.

**Nút:** Đăng ký tham quan

## Khung trang đăng ký
1. **Đầu trang:** tiêu đề số 1, ảnh khuôn viên, nút đăng ký.
2. **Điều con nhận được:** ${d.MO.map(x => low(n(x.loi))).join('; ')}.
3. **Con số từ website trường:** 91% đạt SAT từ 1400; trúng tuyển ở 16 quốc gia; hơn 45 chuyên gia.
4. **Ba mẹ hay hỏi:** ${d.LL.map(x => n(x.h)).join(' ')}
5. **Buổi tham quan diễn ra thế nào:** đón tiếp, con trải nghiệm, ba mẹ đi xem, hỏi đáp.
6. **Cuối trang:** biểu mẫu, địa chỉ, hotline 1900 3293.

## Câu hỏi biểu mẫu
- Ba mẹ tên gì?
- Số điện thoại
- Con đang học lớp mấy?
- Cơ sở muốn đến
- Điều ba mẹ quan tâm nhất (chọn một): ${[...d.LL, ...d.MO].slice(0, 5).map(x => x.t).join(' / ')}

Lưu ý: không viết “cam kết”, “số 1”, “chỉ còn vài suất” nếu không có căn cứ.`; },

dsu: d => `## Tiêu chí
- Con đã học ở trường đủ lâu để gia đình có trải nghiệm thật.
- Gia đình hài lòng, và cũng nói thẳng khi có điều chưa ổn.
- Sẵn lòng trò chuyện với ba mẹ khác, không ngại được hỏi.
- Có hoàn cảnh gần với nhóm đang tư vấn: ${d.g ? 'con khoảng lớp ' + d.g : 'con cùng độ tuổi'}, từng lo về ${d.LL.map(x => low(x.t)).join(', ')}.

## Dấu hiệu phù hợp
- Tự giới thiệu trường cho bạn bè.
- Hay tham gia hoạt động, họp phụ huynh.
- Kể được một thay đổi cụ thể của con.

## Lời ngỏ
${/nhập học/.test(d.p.gd || '') ? 'Lời nhắn này viết cho {goi}.' : 'Hồ sơ hiện tại chưa phải phụ huynh của trường. Khi dùng, hãy đổi tên cho đúng người.'}

“Dạ {goi} ơi, {e} có một lời nhờ ạ. Nhiều ba mẹ mới đang lo về ${low(d.LL[0].t)}, giống như mình ngày trước. {E} nghĩ câu chuyện thật của gia đình sẽ giúp họ nhiều hơn lời {e} nói. {M} có thể dành khoảng 15 phút chia sẻ với một, hai gia đình không ạ? {M} thấy không tiện thì cứ nói {e}, không sao đâu ạ.”

## Điều cần thống nhất
- Chia sẻ điều thật, kể cả điều chưa hài lòng.
- Không phải trả lời về học phí hay chính sách, chuyển câu đó cho tư vấn viên.
- Tối đa bao nhiêu cuộc mỗi tháng, giờ nào tiện.
- Được dừng bất cứ lúc nào.
- Nếu có quà cảm ơn hay ưu đãi, nói rõ với cả hai bên. [chính sách của trường]`,

pvan: d => `## Xin phép
“Dạ {e} cảm ơn {goi}. {E} xin phép hỏi khoảng 20 phút và ghi chép lại. {E} viết xong sẽ gửi {m} đọc trước, {m} đồng ý thì trường mới dùng ạ. Câu nào {m} không muốn trả lời thì mình bỏ qua nhé.”

## Câu hỏi
1. Trước khi đến Dewey, {con} đi học thế nào ạ?
2. Lúc đó điều gì làm {m} lo nhất? (gợi ý: ${d.LL.map(x => low(x.t)).join(', ')})
3. Vì sao gia đình quyết định đến xem trường?
4. Có lúc nào {m} suýt không chọn Dewey không ạ? Vì sao?
5. Tuần đầu tiên của {con} ở trường mới ra sao?
6. {M} nhận ra con thay đổi lần đầu tiên là khi nào?
7. Còn điều gì {m} mong trường làm tốt hơn?
8. Nếu một người bạn đang phân vân, {m} sẽ nói gì với họ?

## Câu đào sâu
- “{M} kể {e} nghe một hôm cụ thể được không ạ?”
- “Lúc đó con nói gì ạ?”
- “{M} cảm thấy thế nào khi thấy điều đó?”
- Im lặng ba giây sau mỗi câu trả lời. Phần hay nhất thường đến sau đó.

## Phiếu đồng ý
Tôi đồng ý cho The Dewey Schools sử dụng câu chuyện của gia đình tôi.
- Nơi sử dụng: [ ] Tư vấn trực tiếp  [ ] Website  [ ] Mạng xã hội  [ ] Tài liệu in
- Tên hiển thị: [ ] Tên thật  [ ] Chỉ tên gọi  [ ] Ẩn tên
- Hình ảnh của con: [ ] Đồng ý  [ ] Không đồng ý
- Tôi có thể rút lại sự đồng ý bất cứ lúc nào bằng cách báo cho trường.
Họ tên, ngày, chữ ký: ____________________

Phiếu này là bản nháp, nhà trường nên xem lại trước khi dùng.`,

chuyen: d => { const N = d.extra.split('\n').map(x => x.trim().replace(/^[-•*]\s*/, '')).filter(Boolean), c = k => N[k] ? up(N[k]).replace(/[^.?!”"]$/, '$&.') : null; return N.length ? `## Câu chuyện
**[Tiêu đề: một câu nói thật của ba mẹ hoặc của con]**

${c(0)}

${c(1) || '[Điều làm ba mẹ lo nhất lúc đó]'}

${c(2) || '[Vì sao gia đình đến xem trường và quyết định chọn]'}

${N.slice(3).map((_, k) => c(k + 3)).join(' ') || '[Con thay đổi thế nào, kể bằng một hôm cụ thể]'}

Mỗi bạn nhỏ có một nhịp riêng. Đây là câu chuyện của một gia đình, được kể lại với sự đồng ý của ba mẹ.

## Bản ngắn
“${c(0)} ${c(N.length > 1 ? N.length - 1 : 1) || '[Thay đổi lớn nhất của con]'}” [tên hiển thị ba mẹ đã đồng ý]

## Chỗ cần xác nhận với gia đình
- Các chi tiết trên đã đúng chưa, có gì muốn bỏ ra không?
- Tên hiển thị và hình ảnh được dùng thế nào?
- Được đăng ở đâu, trong bao lâu?
- Đã ký phiếu đồng ý chưa?` : `## Cách dùng
App không tự nghĩ ra câu chuyện phụ huynh. Dán ghi chú thật vào ô **Yêu cầu thêm** ở trên, mỗi ý một dòng theo thứ tự này, câu chuyện sẽ hiện ra ngay:

1. Trước khi đến Dewey, con và gia đình thế nào
2. Điều ba mẹ lo nhất lúc đó
3. Vì sao gia đình chọn trường
4. Con thay đổi ra sao, kể bằng một hôm cụ thể
5. Câu ba mẹ muốn nói với gia đình khác

Chưa có ghi chú? Mở công cụ **Phỏng vấn lấy câu chuyện** để có bộ câu hỏi và phiếu đồng ý.`; },

gt: d => `${/nhập học/.test(d.p.gd || '') ? '' : 'Hồ sơ hiện tại chưa phải phụ huynh của trường. Khi dùng, hãy đổi tên cho đúng người.\n\n'}## Thời điểm
- Sau khi con có một tin vui ở trường.
- Sau buổi họp phụ huynh mà ba mẹ khen.
- Khi ba mẹ tự nhắc đến bạn bè đang tìm trường.
- Tránh: ngay sau khi đóng học phí, hoặc khi gia đình đang có điều chưa hài lòng.

## Tin nhắn
Dạ {e} chào {goi}, {e} vừa nghe thầy cô kể [một chi tiết vui thật về {con}], {e} vui quá nên nhắn {m} ngay. Nếu {m} có bạn bè cũng đang tìm trường cho con, {m} giới thiệu giúp {e} nhé. {E} sẽ tư vấn nhẹ nhàng như đã làm với nhà mình, không làm phiền bạn của {m} đâu ạ.

## Tin chuyển tiếp
(Để {m} gửi cho bạn, sửa lại theo lời của mình)

“Mình đang cho con học ở Dewey${d.co ? ' ' + d.p.coso : ''}. Hồi trước mình cũng lo về [điều gia đình từng lo], đến xem trường rồi mới yên tâm. Bạn thử cho con ghé chơi một buổi xem sao. Liên hệ: [tên tư vấn viên, số điện thoại].”

## Lời cảm ơn
**Khi vừa giới thiệu:** Dạ {e} cảm ơn {goi} đã tin {e}. {E} sẽ chăm sóc gia đình bạn của {m} thật chu đáo ạ.
**Khi bạn đã đến trường:** Dạ gia đình bạn của {m} vừa ghé trường ạ. {E} cảm ơn {m} nhiều. (Không kể chi tiết trao đổi của gia đình bạn.)
**Quà hoặc ưu đãi giới thiệu:** [Tư vấn viên kiểm tra chính sách hiện hành trước khi nhắc đến]`
};

/* Hỏi đáp và lời nói cho bài PowerPoint 15 trang */
function deck(c) { const d = doc(c), Z = T.goc(d), L = d.LL.slice(0, 3), f = d.f; while (L.length < 3) { const k = ['Con khó thích nghi', 'Học phí', 'Chất lượng giáo viên'].find(t => !L.some(x => x.t === t)); L.push({ t: k, ...LO[k] }); }
 return { s6: [`Vì sao chọn Dewey${d.co ? ' ' + d.p.coso : ''}`, Z.pod.map(x => x.n)], hoi_dap: L.map(x => [f(x.h), f(x.d)]), loi: Object.fromEntries([
 '{E} cảm ơn {goi} đã dành thời gian. {E} chuẩn bị phần này riêng cho {con}. Chỗ nào chưa đúng với con, {m} cứ dừng {e} lại ạ.',
 `Lần trước {m} chia sẻ điều gia đình mong cho {con}. {E} hiểu vậy đã đúng chưa ạ? Trong các điều này, điều nào quan trọng nhất ạ?`,
 `{E} cũng ghi lại những điều {m} còn lo. Đây đều là câu hỏi rất đáng hỏi. {E} trả lời từng điều trong phần sau, không bỏ qua điều nào ạ.`,
 `${d.tinh[0] ? `{M} kể với {e}: ${ke(d.tinh[0])}.` : '{M} kể thêm cho {e} về {con} nhé.'} Ở nhà, khi nào thì con vui nhất ạ?`,
 'Đây là vài con số trên website trường. {E} không đọc hết, chỉ muốn {m} hình dung các bạn đi trước đã làm được gì. {Con} sẽ có con đường riêng của mình.',
 Z.pod.map(x => x.d).join(' '),
 `${d.i > 0 ? `{E} gợi ý {ct}: khoảng ${d.PROG[2][d.i]} thời lượng học bằng tiếng Anh, bằng tốt nghiệp là ${d.PROG[4][d.i]}.` : '{E} muốn cùng {m} chọn chương trình sau khi con làm đánh giá đầu vào.'} ${d.MO[0].noi}`,
 'Bảng này để {m} nhìn toàn cảnh năm chương trình. Mỗi cơ sở mở chương trình khác nhau, {e} sẽ nói rõ phần của {coso}.',
 `Con không cần nói đúng ngay, con cần được dùng tiếng Anh nhiều. ${MONG['Tiếng Anh vững'].hoi}`,
 LO['Chất lượng giáo viên'].tra, LO['Con khó thích nghi'].tra,
 'Gia đình chưa cần chọn trong nước hay du học ngay bây giờ. Trường giúp con hiểu mình trước, rồi mới chọn ngành, chọn trường.',
 `${d.x.PHI} ${d.ph && d.ns ? d.ph.tong <= d.ns ? `Mức này nằm trong khoản ${tr(d.ns)} triệu nhà mình dự tính, chưa tính xe đưa đón.` : `Mức này cao hơn khoản ${tr(d.ns)} triệu nhà mình dự tính, {e} nói rõ để mình cùng cân nhắc.` : ''} Ưu đãi hiện hành: [Tư vấn viên bổ sung].`,
 'Đây là những câu {m} hỏi {e} nhiều nhất. Còn câu nào {e} chưa trả lời không ạ?',
 'Mình đi từng bước nhỏ thôi ạ. {E} mời {con} đến trường trước. Sáng thứ Bảy hay một buổi trong tuần thì tiện hơn ạ? [Tư vấn viên xác nhận lịch]'].map((t, i) => [i + 1, f(t)])) }; }

return { T, doc, MONG, LO, tr, up, low, ke, bangPhi, thich, doiTuong, make: (id, c) => { const d = doc(c); return d.f(T[id](d)).replace(/“ /g, '“').replace(/ {2,}/g, ' '); }, deck, co: id => !!T[id], dungThem: id => ['chuyen', 'tuchoi', 'ql', 'c21'].includes(id) };
})();
