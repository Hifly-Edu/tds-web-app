/* Luyện vai không cần AI: phụ huynh ảo chạy ngay trong trình duyệt, miễn phí.
   Cách hoạt động: nhận ra tư vấn viên đang làm gì qua từ khoá (đồng cảm, đặt câu hỏi, trả lời đúng nỗi lo, mời hẹn, thúc ép...),
   rồi chọn câu đáp theo tình huống đã nhập. Muốn sửa câu nói của ba mẹ: sửa trong TOPIC.
   {m} = chị/anh, {M} = Chị/Anh, {p} = chồng/vợ của người đang nói. */
window.LuyenVai = (() => {
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ');
const pick = (st, a) => { st.n = (st.n * 7 + 3) % 9973; return a[st.n % a.length]; };
const TOPIC = {
 phi: { re: /hoc phi|bao gia|gia ca|chi phi|bao nhieu tien|\btien\b|trieu|ngan sach|tai chinh|dong hoc|cac khoan|\bphi\b/,
  q: ['Học phí bên em một năm hết bao nhiêu, đã gồm ăn uống xe cộ chưa?', '{M} nghe nói học phí bên em cao lắm. So với trường con đang học thì gấp mấy lần.'],
  more: ['Em nói con số cụ thể đi, chứ nói chung chung vậy {m} khó tính lắm.', 'Ừ, nhưng số tiền đó đi cùng con nhiều năm. {M} được gì khác so với trường bây giờ?'],
  ok: ['Em nói rõ từng khoản vậy {m} dễ tính hơn.', 'Ừ, có bảng chi tiết để hai vợ chồng cùng xem thì được.'],
  hint: 'Dạ, em hiểu, đây là khoản lớn và đi cùng con nhiều năm. Em gửi {m} bảng tính đủ học phí, phí phát triển trường, tiền ăn và xe để mình nhìn được tổng cả năm. {M} đang dự tính khoảng bao nhiêu một năm để em tư vấn cho sát ạ?' },
 nen: { re: /toan|\bvan\b|kien thuc|nen tang|chuong trinh bo|bo gd|hong kien thuc|co ban/,
  q: ['Học nhiều tiếng Anh thế thì Toán, Văn của con có yếu đi không em?', '{M} sợ con ra ngoài thi lại không theo được chương trình của Bộ.'],
  more: ['Cụ thể một tuần con học bao nhiêu phần tiếng Việt?', 'Nhưng lỡ sau này con quay lại trường công thì sao em?'],
  ok: ['À, vậy vẫn học theo chương trình của Bộ là {m} yên tâm một phần rồi.', 'Ừ, nghe tỉ lệ vậy {m} hình dung được.'],
  hint: 'Dạ, {m} lo vậy là rất phải. Ở chương trình Discover, khoảng 55% thời lượng vẫn học bằng tiếng Việt, tích hợp với chương trình của Bộ. {M} thấy con đang vững môn nào và cần thêm ở môn nào nhất ạ?' },
 nghi: { re: /thich nghi|\bnhat\b|rut re|ban moi|ket ban|lam quen|theo kip|theo duoc|hoa nhap|ho tro tam ly|tam ly|trai nghiem/,
  q: ['Con {m} hơi nhát, sang trường mới có theo được không em?', '{M} sợ con đổi trường rồi buồn, không có bạn.'],
  more: ['Nhưng nếu một hai tháng đầu con không chịu đi học thì trường làm gì?', 'Em có cách nào cụ thể không, chứ bạn nào cũng nói là con sẽ quen thôi.'],
  ok: ['Được đến thử trước thì con cũng đỡ sợ.', 'Ừ, có người để ý con lúc đầu là {m} nhẹ người.'],
  hint: 'Dạ, đổi trường thì bạn nào cũng cần thời gian, {m} lo vậy là đúng ạ. Em mời con đến chơi trước để làm quen, và trường có tư vấn tâm lý học đường khi con cần. Ở lớp bây giờ, con thường chơi với bạn như thế nào ạ?' },
 xa: { re: /\bxa\b|\bgan\b|xe dua|dua don|di lai|quang duong|\bkm\b|phut di/,
  q: ['Nhà {m} cách trường hơi xa, sáng nào cũng dậy sớm thì tội con.', 'Đường đi học xa quá em, {m} ngại nhất khoản đó.'],
  more: ['Xe đón mấy giờ, con ngồi trên xe bao lâu?', 'Tiền xe tính thêm hay đã gồm rồi em?'],
  ok: ['Có xe đón tận nơi thì {m} đỡ lo hơn.', 'Ừ, để {m} đi thử một buổi xem mất bao lâu.'],
  hint: 'Dạ, dậy sớm mỗi ngày thì ai cũng xót con ạ. Trường có xe đưa đón, phí tính theo quãng đường dưới hay từ 12 km. Nhà mình ở khu nào để em kiểm tra tuyến và giờ đón cho {m} ạ?' },
 gv: { re: /giao vien|thay co|\bco giao\b|\bthay\b|chuyen gia|nguoi nuoc ngoai|ban ngu|du gio/,
  q: ['Giáo viên bên em thế nào? {M} nghe nói trường tư hay thay thầy cô lắm.', 'Thầy cô nước ngoài có thật sự dạy con không, hay chỉ vài tiết cho có?'],
  more: ['Ai là người kiểm tra xem thầy cô dạy tốt hay không?', 'Lớp con có mấy thầy cô, có ai theo sát từng bé không?'],
  ok: ['Có người dự giờ, theo dõi thường xuyên thì {m} yên tâm.', 'Ừ, {m} muốn gặp thử thầy cô một lần.'],
  hint: 'Dạ, thầy cô là người ở cạnh con mỗi ngày nên {m} hỏi vậy là rất đúng. Trường có Hội đồng Khoa học và Sư phạm hơn 45 chuyên gia thiết kế chương trình, đào tạo giáo viên và dự giờ. {M} mong thầy cô để ý điều gì nhất ở con ạ?' },
 ra: { re: /dau ra|dai hoc|ielts|\bsat\b|tu tai|du hoc|hoc bong|huong nghiep|cong nhan|bang cap/,
  q: ['Học xong thì đầu ra thế nào, có gì chứng minh không em?', 'Bằng của trường được công nhận ở đâu? {M} cần thông tin rõ ràng.'],
  more: ['Con số đó tính trên bao nhiêu học sinh vậy em?', 'Đó là các bạn giỏi sẵn rồi. Còn một bạn bình thường thì sao?'],
  ok: ['Có số liệu rõ vậy thì {m} dễ so hơn.', 'Ừ, em gửi {m} đường link để {m} xem lại nhé.'],
  hint: 'Dạ, {m} cần bằng chứng là đúng ạ. Theo website trường, 91% học sinh đạt SAT từ 1400 và học sinh đã trúng tuyển ở 16 quốc gia. Mỗi bạn một khác, nên cho em hỏi: gia đình mình hướng con học trong nước hay du học ạ?' },
 ap: { re: /ap luc|cang thang|met|hanh phuc|bai tap|nhe nhang|well/,
  q: ['Học bên em có áp lực không? {M} không muốn con học đến khuya.', 'Con {m} trước đây từng bị căng thẳng vì điểm số rồi em.'],
  more: ['Vậy một ngày của con ở trường thế nào?', 'Bài tập về nhà nhiều không em?'],
  ok: ['Ừ, con vui thì {m} mới yên tâm được.', 'Nghe vậy {m} thấy nhẹ hơn.'],
  hint: 'Dạ, em rất hiểu, không ba mẹ nào muốn con học trong căng thẳng. Trường chăm sóc cả đời sống tinh thần của học sinh và có tư vấn tâm lý học đường. {M} thấy con hay căng thẳng nhất vào lúc nào ạ?' },
 ban: { re: /\bchong\b|\bvo\b|ca nha|gia dinh|hai anh chi|hai vo chong|\bong ba\b|cung (xem|den|ban)|\banh nha\b/,
  q: ['Để {m} về bàn lại với {p} đã em nhé.', '{M} thì thấy được, nhưng còn phải hỏi {p}.'],
  more: ['{P} hay hỏi kỹ lắm, {m} sợ nói lại không đủ ý.', 'Chắc cuối tuần {m} mới nói chuyện được, em đừng gọi nhiều quá.'],
  ok: ['Ừ, em gửi {m} bản tóm tắt để {m} đưa {p} xem.', 'Vậy cũng được, cả hai cùng nghe một lần cho tiện.'],
  hint: 'Dạ đúng rồi ạ, chuyện của con thì cả nhà cùng bàn là tốt nhất. {M} đoán {p} sẽ quan tâm điều gì nhất để em gửi đúng phần đó ạ? Hoặc em mời cả hai anh chị cùng ghé trường một buổi cho tiện hỏi.' },
 khac: { re: /truong (kia|khac|do|ben)|so sanh|so voi|khac biet|ben do/,
  q: ['{M} đang xem {can} nữa. Bên em hơn họ ở chỗ nào?', 'Trường kia gần nhà {m} hơn mà học phí cũng mềm hơn.'],
  more: ['Nói vậy thì trường nào chẳng nói. Có gì khác thật sự không em?', 'Bên đó họ cũng có học tiếng Anh nhiều mà.'],
  ok: ['Em nói công bằng vậy {m} thích.', 'Ừ, để {m} đi xem cả hai nơi rồi so.'],
  hint: 'Dạ, trường đó cũng có điểm tốt, {m} đi xem cả hai nơi là đúng ạ. Điều quan trọng là nơi nào hợp với con hơn. Với con, {m} đặt tiêu chí nào lên đầu để em nói đúng phần đó ạ?' },
 voi: { re: /khong voi|tu tu|thong tha|co thoi gian|them thoi gian|han (nop|dang ky)|ky (toi|sau)|nam hoc (toi|sau)|chuan bi truoc|cho ngoi/,
  q: ['Chắc {m} cứ xem đã, chưa vội đâu em.', 'Còn sớm mà em, sang năm {m} tính cũng được.'],
  more: ['Xem sớm thì được gì hả em?', 'Đừng nói với {m} là sắp hết chỗ nhé, chỗ nào cũng nói vậy.'],
  ok: ['Ừ, xem trước cho có thời gian nghĩ cũng được.', 'Vậy {m} cứ đến chơi, chưa quyết gì đâu nhé.'],
  hint: 'Dạ, {m} cứ thong thả ạ, chọn trường cho con thì không nên vội. Xem sớm thì con có thêm thời gian làm quen, mình cũng đỡ gấp. Điều gì sẽ giúp {m} thấy đã đến lúc quyết định ạ?' },
 viet: { re: /tieng viet|mat goc|van hoa viet|\bvan\b|nguoi viet/,
  q: ['{M} sợ con học nhiều tiếng Anh rồi quên tiếng Việt, nói chuyện với ông bà không được.', 'Bé nhà bạn {m} học trường quốc tế, giờ viết tiếng Việt sai hết.'],
  more: ['Một tuần con được học mấy phần tiếng Việt?', 'Con có đọc sách, viết văn tiếng Việt không em?'],
  ok: ['Vẫn học Văn tử tế thì {m} yên tâm.', 'Ừ, giữ được tiếng Việt là {m} mừng rồi.'],
  hint: 'Dạ, giữ tiếng Việt cho con là điều rất nên lo ạ. Trường có chương trình Văn – Tiếng Việt riêng, và ở Explore, Discover thì hơn nửa thời lượng học bằng tiếng Việt. Ở nhà con hay đọc hay kể chuyện với ông bà không ạ?' },
 giam: { re: /uu dai|giam|chiet khau|khuyen mai|hoc bong|chinh sach|anh chi em|hai (be|con|dua)/,
  q: ['Có giảm thêm được không em? Chỗ khác họ giảm nhiều lắm.', 'Nếu {m} đăng ký luôn thì được ưu đãi gì?'],
  more: ['Em hỏi lại sếp giúp {m} đi, chứ mức này {m} chưa chốt được.', 'Vậy là không giảm được đồng nào hả em?'],
  ok: ['Ừ, em kiểm tra đúng chính sách rồi báo {m}, đừng hứa trước.', 'Có gì em gửi {m} văn bản rõ ràng nhé.'],
  hint: 'Dạ, em hiểu {m} muốn tối ưu cho gia đình. Ưu đãi có chính sách riêng theo từng đợt, em kiểm tra đúng trường hợp nhà mình rồi gửi {m} bằng văn bản, em không hứa trước khi chắc chắn ạ. Ngoài học phí, còn điều gì khiến {m} chưa yên tâm không ạ?' } };
const LO = { 'Học phí': 'phi', 'Kiến thức nền yếu đi': 'nen', 'Con khó thích nghi': 'nghi', 'Đường đi học xa': 'xa', 'Chất lượng giáo viên': 'gv', 'Đầu ra chưa rõ': 'ra', 'Áp lực học': 'ap',
 'Học phí cao': 'phi', 'Để về bàn với chồng/vợ': 'ban', 'Trường khác gần hơn': 'khac', 'Chưa vội': 'voi', 'Sợ mất gốc tiếng Việt': 'viet', 'Muốn được giảm thêm': 'giam' };
const STOP = new Set('anh chi em con cua cho voi khong duoc mot cac nhung nay kia the nao thi la ma va hay den tai trong tren duoi khi neu bi rat hon nhieu gia dinh hai deu nha truong hoc lop tieng tot gioi nghe noi hai gan cong lap muon cung quyet rat dang biet chua'.split(' '));
const words = s => [...new Set(norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)))];
const fill = (st, s) => { const me = st.r.vai === 'Ba' ? 'anh' : 'chị', p = st.r.vai === 'Ba' ? 'vợ anh' : 'chồng chị', U = x => x[0].toUpperCase() + x.slice(1);
 return s.replace(/\{m\}/g, me).replace(/\{M\}/g, U(me)).replace(/\{p\}/g, p).replace(/\{P\}/g, U(p)).replace(/\{can\}/g, st.r.can ? st.r.can[0].toLowerCase() + st.r.can.slice(1) : 'một trường khác'); };
const topicOf = s => { const n = norm(s); let best = '', c = 0; for (const k in TOPIC) { const m = (n.match(new RegExp(TOPIC[k].re.source, 'g')) || []).length; if (m > c) { c = m; best = k; } } return best; };

/* Đọc lượt nói của tư vấn viên */
function read(t, st) {
 const n = norm(t), has = re => re.test(n), wc = n.split(' ').filter(Boolean).length;
 const f = { n, wc,
  chao: has(/\bchao\b/), camon: has(/cam on/),
  dongcam: has(/em hieu|hieu (cam giac|noi|long|dieu|su)|rat phai|lo (lang )?vay|(chi|anh) lo (la|cung)|dung la|chia se|thong cam|de hieu|em nghe ra|rat dung|nen lo|ai cung (lo|xot|muon)|xot con/),
  hoi: /\?/.test(t) || has(/(the nao|ra sao|bao nhieu|khi nao|vi sao|tai sao|dieu gi|duoc khong|co phai|khong a|chua a)\b/),
  ep: has(/chot (luon|ngay|di)|dang ky (ngay|luon|di)|(sap|gan) het (cho|suat|han)|chi con (vai|may|\d+) (cho|suat)|phai quyet dinh|quyet (luon|ngay)|nhanh (len|di)|dong (tien|coc) (ngay|luon)|coc (ngay|luon)|het uu dai (hom nay|ngay)/),
  hua: has(/(cam ket|dam bao|bao dam|chac chan) .{0,40}(dau|dat|gioi|do|duoc|thanh cong|se)|100%/) && !has(/khong (dam )?(cam ket|dam bao|hua|chac)|chua (dam|the)/),
  chetruong: has(/(truong|ben) (kia|do|ay|khac)[^.?!]{0,30}\b(te|kem|do|chan|khong tot|khong bang|lua)\b/),
  moi: has(/\b(moi|ghe|den|qua)\b[^.?!]{0,40}(truong|tham quan|trai nghiem|choi|co so|hoc thu|mot buoi)|dat lich|tham quan|hen (lich|gap|minh|chi|anh)|sap xep (mot )?(buoi|lich)/),
  gio: has(/thu (hai|ba|tu|nam|sau|bay|[2-7])|chu nhat|cuoi tuan|\b(sang|chieu|toi)\b (thu|chu|mai|nay)|ngay mai|\d+ ?(h|gio)\b|tuan (nay|sau|toi)/),
  gui: has(/em (se )?(gui|nhan)|qua zalo|bang (tinh|phi|chi phi)|ban tom tat/) };
 f.mo = f.hoi && has(/the nao|ra sao|dieu gi|\bgi\b|vi sao|tai sao|khi nao|bao nhieu|\bnao\b|mong|ke (them|cho|em)/);
 f.topics = Object.keys(TOPIC).filter(k => TOPIC[k].re.test(n));
 const mine = words([st.r.tinh, st.r.truong, st.r.can, st.r.ten].join(' ')); f.rieng = mine.filter(w => new RegExp('\\b' + w + '\\b').test(n));
 if (st.r.lop && n.includes(norm(st.r.lop))) f.rieng.push(st.r.lop);
 f.canhbao = checkFacts(n); f.solieu = facts(n) || dungPhi(n); if (f.gio && st.hen > 0) f.moi = true; return f; }
function dungPhi(n) { const p = window.TDS_PHI || []; return [...n.matchAll(/(\d+(?:[.,]\d+)?) ?(trieu|tr)\b/g)].some(m => { const v = parseFloat(m[1].replace(',', '.')); return v >= 60 && p.some(x => Math.abs(x - v) <= 1); }); }
function facts(n) { return /253[.,]5|\b(91|50|44|43)%|16 quoc gia|45 chuyen gia|hon 45|mount vernon|common core|cis\b|(35|45|55|65)%/.test(n); }
function checkFacts(n) { const o = [];
 if (/ocean park/.test(n) && /\bcis\b/.test(n) && !/chua/.test(n)) o.push('Ocean Park chưa có tên trong thông báo đạt kiểm định CIS');
 if (/\bib\b/.test(n) && /(ocean park|cau giay|hai phong)/.test(n) && !/khong|chua/.test(n)) o.push('IB được công bố ở Tây Hồ Tây, hãy kiểm tra lại cơ sở');
 const nums = new Set(window.TDS_PHI || []); for (const m of n.matchAll(/(\d+(?:[.,]\d+)?) ?(trieu|tr)\b/g)) { const v = parseFloat(m[1].replace(',', '.')); if (v >= 60 && nums.size && ![...nums].some(x => Math.abs(x - v) <= 1)) o.push(`Con số ${m[1]} triệu không khớp khoản nào trong bảng phí`); }
 return o; }

/* Bắt đầu */
function start(r) {
 const st = { r: JSON.parse(JSON.stringify(r)), n: Date.now() % 997, tin: { 'Cở': 2 }[(r.thai || '').slice(0, 2)] ?? (/Khó/.test(r.thai) ? -1 : 0), ds: [], cur: null, tries: 0, used: [], log: [], hen: 0, xong: false, hoiTiep: false };
 const cust = String(r.cau || '').split('\n').map(x => x.trim()).filter(Boolean), seen = {};
 cust.forEach(q => { const k = topicOf(q) || 'rieng'; if (k !== 'rieng' && seen[k]) { seen[k].q2 = q; return; } const it = { k, q, kq: '' }; if (k !== 'rieng') seen[k] = it; st.ds.push(it); });
 [...(r.lo || []), ...(r.phan || [])].forEach(x => { const k = LO[x] || topicOf(x); if (k && seen[k]) return; const it = { k: k || 'rieng', q: k ? '' : x, kq: '' }; if (k) seen[k] = it; st.ds.push(it); });
 [[r.lo_k, r.lo_o], [r.phan_k, r.phan_o]].forEach(([a, b]) => { b = (b || '').trim(); if (a && b) st.ds.push({ k: 'rieng', q: /[?.!]$/.test(b) ? b : `Còn chuyện này nữa em: ${b[0].toLowerCase() + b.slice(1)}.`, goc: b, kq: '' }); });
 if (!st.ds.length) ['nghi', 'phi', 'ban'].forEach(k => st.ds.push({ k, q: '', kq: '' }));
 if (/Vội/.test(r.thai)) st.ds.sort((a, b) => (b.k === 'phi') - (a.k === 'phi'));
 const last = st.ds.findIndex(x => x.k === 'ban'); if (last > -1) st.ds.push(...st.ds.splice(last, 1));
 st.ds = st.ds.slice(0, 8);
 const T = r.thai || '', o = /Dè/.test(T) ? ['A lô, {m} nghe.', 'Ừ, {m} nghe đây. Có việc gì em?'] : /Khó/.test(T) ? ['{M} nghe đây. Em gọi từ trường nào? Nói ngắn gọn giúp {m} nhé.'] : /Vội/.test(T) ? ['{M} đang bận, em nói nhanh giúp {m}. Trường em học phí thế nào?'] : /Lo/.test(T) ? ['A lô, {m} chào em. {M} đang tìm trường cho con mà lo quá, không biết chọn sao.'] : ['Chào em. {M} có để lại thông tin, đang muốn tìm hiểu trường cho con đây.'];
 const say = fill(st, pick(st, o)); if (/Vội/.test(T) && st.ds[0]?.k === 'phi') { st.cur = 0; st.ds[0].q = say; st.ds[0].da = 1; } return { st, say }; }

const hoiCua = (st, it) => fill(st, it.q || pick(st, TOPIC[it.k].q));
function next(st) { const i = st.ds.findIndex(x => !x.da); if (i < 0) { st.cur = null; return ''; } st.cur = i; st.tries = 0; st.ds[i].da = 1; return hoiCua(st, st.ds[i]); }
const NOI = ['Mà em ơi, ', 'Còn chuyện này nữa. ', 'À, ', 'Với lại, '];
const noi = (st, q) => { if (!q) return ''; const a = st.ds.filter(x => x.da).length < 2 ? 'Mà em ơi, ' : pick(st, NOI); return a.endsWith('. ') ? a + q : a + q[0].toLowerCase() + q.slice(1); };

/* Trả lời khi được hỏi */
function traLoi(st, f) {
 const n = f.n, cau = String(st.r.tinh || '').split(/\n|(?<=[.!])\s+/).map(x => x.trim()).filter(x => x && !/^Quan tâm:/.test(x)), con = [], nha = [], tien = [], mong = [];
 cau.forEach(x => { const k = norm(x); if (/^mong:/.test(k)) mong.push('{M} mong nhất là ' + x.slice(5).trim().toLowerCase().replace(/\.$/, '') + '.'); else if (/ngan sach|trieu/.test(k)) tien.push('Nhà {m} dự tính ' + x.replace(/^Ngân sách:\s*/i, '').toLowerCase().replace(/\.$/, '') + ' một năm.'); else if (/^(me|ba|bo) |vo chong|\bchong\b|\bvo\b|ong ba|quyet dinh/.test(k)) nha.push(x.replace(/^(Mẹ|Ba|Bố) /, '{M} ')); else con.push(x); });
 const once = a => { const x = a.find(y => !st.used.includes(y)); if (x) st.used.push(x); return x; };
 let a = '';
 if (/tien nghe|noi chuyen (duoc|voi em)|ranh|lam phien|may phut/.test(n)) a = 'Ừ, em nói đi, {m} nghe.';
 else if (/thich|tinh cach|so truong|manh nhat|gioi mon/.test(n) && con.length) a = once(con);
 else if (/ngan sach|du tinh|chi phi khoang|bao nhieu (mot|1) nam/.test(n)) a = once(tien) || 'Khoản đó {m} chưa tính kỹ, em cứ nói mức bên em trước đi.';
 else if (/truong nao|xem (them )?truong|can nhac|tim hieu truong|tham khao/.test(n) && st.r.can) a = once(['{M} đang xem ' + st.r.can[0].toLowerCase() + st.r.can.slice(1) + '.']);
 else if (/dang hoc (o|truong|dau)|truong (hien|cu|bay gio)|hoc o dau/.test(n) && st.r.truong) a = once(['Con đang học ' + st.r.truong[0].toLowerCase() + st.r.truong.slice(1) + '.']);
 else if (/lop may|may tuoi/.test(n) && st.r.lop) a = once(['Con đang ' + st.r.lop.toLowerCase() + ' em ạ.']);
 else if (/quyet dinh|cung ban|\bchong\b|\bvo\b|anh nha|ai trong/.test(n)) a = once(nha) || 'Chuyện này hai vợ chồng {m} cùng quyết.';
 else if (/mong|uoc|muon con|dieu gi nhat|uu tien|tieu chi/.test(n)) a = once(mong) || once(['{M} chỉ mong con vui, tự tin hơn, rồi học hành tiến bộ từ từ.']);
 a = a || once(con) || (/\b(con|be)\b/.test(n) && f.mo ? once(['Con thì học đều đều em ạ, cũng bình thường thôi.']) : once(nha)) || '';
 return a && fill(st, a); }

/* Một lượt trò chuyện */
function reply(st, text) {
 const f = read(text, st), it = st.cur == null ? null : st.ds[st.cur], out = []; let ans = '';
 const conLai = () => st.ds.filter(x => !x.da).length, L = { t: text, f: { ...f, n: undefined }, k: it?.k || '' }; st.log.push(L);
 const ket = s => ({ st, say: fill(st, s) });
 if (st.xong) return ket(pick(st, ['Ừ, vậy hẹn em nhé. {M} cảm ơn em.', 'Rồi, có gì em nhắn {m} trước một ngày nhé.']));
 if (f.wc < 3 && !f.chao) return ket(pick(st, ['Em nói rõ hơn giúp {m} được không?', 'Ừ, rồi sao nữa em?']));
 if (f.ep) { st.tin -= 2; return ket(pick(st, ['Em đừng hối {m}. Chọn trường cho con chứ có phải mua mớ rau đâu.', 'Em nói vậy {m} thấy bị ép quá. Để {m} nghĩ đã.'])); }
 if (f.chetruong) { st.tin -= 1; return ket('Em đừng nói về trường khác như vậy, {m} không thích. Em nói về trường em thôi.'); }
 if (f.hua) { st.tin -= 1; return ket(pick(st, ['Em nói chắc vậy, lỡ không được như thế thì sao?', 'Ai mà dám chắc chuyện con cái hả em. Em dựa vào đâu mà nói vậy?'])); }
 if (f.dongcam) st.tin += 1; if (f.rieng.length) st.tin += .5; if (f.wc > 130) st.tin -= .5;
 if (f.mo || f.hoi) ans = traLoi(st, f);

 const dung = it && !it.kq && (it.k === 'rieng' ? words(it.goc || it.q).some(w => f.n.includes(w)) || (f.dongcam && f.wc > 14) : f.topics.includes(it.k) || (f.dongcam && f.wc > 22));
 if (it && !it.kq) {
  const diem = (dung ? 1 : 0) + (f.dongcam ? 1 : 0) + (f.hoi ? .5 : 0) + (f.solieu || f.gui || f.moi || f.rieng.length ? .5 : 0) + (f.wc >= 18 ? .5 : 0), can = /Khó/.test(st.r.thai) ? 2.5 : 2;
  if (dung && diem >= can) { it.kq = 'ok'; st.tin += 1; out.push(it.k === 'rieng' ? pick(st, ['Ừ, em nói vậy {m} yên tâm hơn chút.', 'Được, {m} hiểu ý em rồi.']) : pick(st, TOPIC[it.k].ok)); }
  else if (f.moi && !dung && conLai() > 0 && st.tries < 1) { st.tries++; return ket(pick(st, ['Khoan đã em, câu {m} hỏi em chưa trả lời mà. ', 'Đến thì đến được, nhưng em trả lời {m} câu này trước đã. ']) + hoiCua(st, it)); }
  else if (st.tries < 1) { st.tries++;
   if (dung) return ket((ans && f.mo ? ans + ' ' : '') + (it.q2 && !it.d2 ? (it.d2 = 1, it.q2) : it.k === 'rieng' ? 'Nhưng cụ thể thì trường làm thế nào hả em?' : pick(st, TOPIC[it.k].more)));
   if (ans) return ket(ans + ' Nhưng câu {m} vừa hỏi thì sao em?');
   return ket(pick(st, ['Em chưa trả lời câu {m} hỏi. ', 'Ừ, nhưng ý {m} là: ']) + (it.q || fill(st, pick(st, TOPIC[it.k].q)))); }
  else { it.kq = dung ? 'tam' : 'chua'; if (!dung) st.tin -= 1; out.push(dung ? pick(st, ['Ừ, tạm vậy, để {m} nghĩ thêm.', 'Thôi được, chỗ đó {m} hỏi sau.']) : pick(st, ['Thôi, chỗ này {m} vẫn chưa thấy rõ.', 'Ừ, em cũng chưa trả lời được cho {m}.'])); } }
 else if (!it && !st.log[1] && f.chao) { if (!f.hoi) out.push('Ừ, chào em.'); }

 if (f.moi) { const con = conLai();
  if (st.tin >= 1 && con <= 1) { st.hen = f.gio ? 2 : 1; if (f.gio) { st.xong = true; return ket((out[0] ? out[0] + ' ' : '') + pick(st, ['Vậy {m} sắp xếp được buổi đó. Em nhắn {m} địa chỉ với giờ nhé.', 'Ừ, hôm đó được. Để {m} cho con đi cùng luôn.'])); } return ket((out[0] ? out[0] + ' ' : '') + 'Ừ, đến xem thì được. Hôm nào tiện hả em?'); }
  st.hen = Math.max(st.hen, .5); const q = next(st); return ket((out[0] ? out[0] + ' ' : '') + (st.tin < 0 ? '{M} chưa muốn đến đâu, còn nhiều thứ chưa rõ. ' : 'Để {m} hỏi thêm đã rồi tính. ') + q); }
 if (st.hen === 1 && f.gio) { st.xong = true; st.hen = 2; return ket('Được, hôm đó {m} rảnh. Em nhắn lại cho {m} nhớ nhé.'); }

 if (ans) out.push(ans);
 const ngan = /Dè/.test(st.r.thai) && st.tin < 2, q = ans && f.mo && !(it && it.kq === 'ok') && st.log.length % 2 === 1 ? '' : next(st);
 if (q) out.push(out.length ? noi(st, q) : q);
 else if (st.cur == null || !st.ds.some(x => !x.da)) { if (!ans || st.hoiTiep) out.push(st.tin >= 1 ? 'Vậy bây giờ {m} cần làm gì tiếp hả em?' : 'Để {m} suy nghĩ thêm. Em có muốn nói gì nữa không?'); st.hoiTiep = true; }
 let s = out.filter(Boolean); if (ngan && s.length > 2) s = s.slice(-2); return ket(s.join(' ') || 'Ừ, {m} nghe, em nói tiếp đi.'); }

function hint(st) { const it = st.cur == null ? null : st.ds[st.cur]; let g, vi;
 if (st.xong) { g = 'Dạ em cảm ơn {m}. Em nhắn lại địa chỉ, giờ hẹn và tên người đón qua Zalo ngay ạ. Hẹn gặp {m} và con!'; vi = 'Xác nhận lại rõ ràng để lịch hẹn không bị quên.'; }
 else if (st.hen === 1) { g = 'Dạ, sáng thứ Bảy hay chiều Chủ nhật thì tiện cho nhà mình hơn ạ? Em giữ lịch và đón {m} ở cổng.'; vi = 'Đưa hai lựa chọn cụ thể thì ba mẹ dễ quyết hơn. Nhớ kiểm tra lịch đón khách của cơ sở.'; }
 else if (it && !it.kq) { g = it.k === 'rieng' ? 'Dạ, em hiểu điều này làm {m} băn khoăn. Để em trả lời đúng ý, {m} kể thêm giúp em chuyện này đang ảnh hưởng đến con thế nào ạ? Phần nào em chưa chắc, em sẽ hỏi lại trường rồi báo {m} trong hôm nay.' : TOPIC[it.k].hint; vi = 'Công nhận nỗi lo trước, trả lời đúng điều được hỏi, rồi hỏi lại để hiểu thêm.'; }
 else if (!st.log.length) { g = 'Dạ em chào {m}, em gọi từ The Dewey Schools. {M} tiện nói chuyện với em khoảng năm phút không ạ? Em muốn nghe {m} kể thêm về con trước khi tư vấn.'; vi = 'Xin phép và hỏi về con trước, ba mẹ sẽ thoải mái hơn.'; }
 else { g = 'Dạ, em nghĩ cách tốt nhất là {m} đưa con đến trường xem một buổi. Sáng thứ Bảy hay chiều Chủ nhật thì tiện hơn ạ?'; vi = 'Ba mẹ đã nói hết điều cần hỏi, đây là lúc mời một bước nhỏ và cụ thể.'; }
 return fill(st, `Gợi ý: ${g}\nVì sao: ${vi}`); }

function score(st, ten) { const L = st.log, F = L.map(x => x.f), cnt = k => F.filter(f => f[k]).length, q = s => `“${s.length > 90 ? s.slice(0, 88).trim() + '…' : s}”`, find = k => { const t = L.find(x => x.f[k])?.t || ''; return k === 'mo' ? (t.match(/[^.?!]+\?/)?.[0].trim() || t) : t; };
 const da = st.ds.filter(x => x.kq), ok = da.filter(x => x.kq === 'ok').length, tam = da.filter(x => x.kq === 'tam').length, no = st.ds.find(x => x.kq && x.kq !== 'ok') || st.ds.find(x => x.da && !x.kq) , c10 = x => Math.max(0, Math.min(10, Math.round(x)));
 const cb = [...new Set(F.flatMap(f => f.canhbao))], mo = cnt('mo'), hoi = cnt('hoi'), dc = cnt('dongcam'), rieng = new Set(F.flatMap(f => f.rieng)).size, sl = cnt('solieu'), H = k => fill(st, TOPIC[k]?.hint || 'Dạ, em hiểu điều đó làm {m} băn khoăn. {M} kể thêm giúp em được không ạ?');
 const base = Math.min(1, L.length / 4), t = [
  { diem: c10((2 + dc / Math.max(2, Math.ceil(L.length / 2)) * 7 + (cnt('camon') ? 1 : 0)) * base - cnt('ep') * 2 - cnt('chetruong') * 2), ly_do: cnt('ep') ? `Có câu tạo cảm giác bị ép: ${q(find('ep'))}.` : dc ? `Có ${dc} lượt thể hiện sự đồng cảm, ví dụ ${q(find('dongcam'))}.` : 'Chưa có lượt nào công nhận nỗi lo trước khi trả lời.', cau_hay_hon: fill(st, 'Dạ, {m} lo vậy là rất phải. Ai làm ba mẹ cũng sẽ nghĩ như {m} ạ.') },
  { diem: c10((1 + mo * 2.2 + (hoi - mo)) * base), ly_do: mo ? `Có ${mo} câu hỏi mở, ví dụ ${q(find('mo'))}.` : hoi ? 'Có hỏi, nhưng chủ yếu là câu trả lời có hoặc không.' : 'Chưa đặt câu hỏi nào cho phụ huynh.', cau_hay_hon: fill(st, 'Ba năm nữa, {m} mong thấy con khác bây giờ ở điểm nào ạ?') },
  { diem: c10((5 + Math.min(3, sl * 1.5) + (cnt('gui') ? 1 : 0)) * base + base - cb.length * 3 - cnt('hua') * 2), ly_do: cb.length ? cb[0] + '.' : cnt('hua') ? `Câu này hứa quá chắc: ${q(find('hua'))}.` : sl ? `Có dùng thông tin của trường: ${q(find('solieu'))}.` : 'Chưa đưa thông tin cụ thể nào của trường để ba mẹ tin.', cau_hay_hon: 'Dạ, theo website trường, 91% học sinh đạt SAT từ 1400. Phần nào em chưa chắc, em sẽ kiểm tra lại rồi báo ạ.' },
  { diem: c10((1 + rieng * 2) * base), ly_do: rieng ? `Có nhắc đến chi tiết riêng của gia đình (${rieng} chi tiết).` : 'Lời nói còn chung, chưa nhắc đến điều riêng của con hay gia đình.', cau_hay_hon: fill(st, st.r.tinh ? `Dạ, em nhớ {m} có kể: “${st.r.tinh.split(/\n|(?<=[.!])\s/)[0].replace(/\.$/, '')}”. Vì vậy em nghĩ điều hợp với con là…` : 'Dạ, em nhớ {m} có kể về con. Vì vậy em nghĩ điều hợp với con là…') },
  { diem: c10(da.length ? (ok + tam * .4) / Math.max(da.length, Math.min(3, st.ds.length)) * 10 : 0), ly_do: da.length ? `Trả lời thỏa đáng ${ok} trong ${da.length} điều ba mẹ nêu ra.` : 'Chưa đi đến phần ba mẹ nêu băn khoăn.', cau_hay_hon: H(no?.k || st.ds[0].k) },
  { diem: c10(st.hen === 2 ? 10 : st.hen === 1 ? 7 : cnt('moi') ? 4 + (cnt('gio') ? 1 : 0) : cnt('gui') ? 3 : 0), ly_do: st.hen === 2 ? 'Đã chốt được lịch hẹn cụ thể.' : st.hen === 1 ? 'Ba mẹ đồng ý đến, nhưng chưa chốt ngày giờ.' : cnt('moi') ? 'Có mời đến trường, nhưng lúc ba mẹ còn điều chưa yên tâm.' : 'Chưa mời ba mẹ bước tiếp theo nào.', cau_hay_hon: 'Dạ, sáng thứ Bảy hay chiều Chủ nhật thì tiện cho nhà mình hơn ạ?' } ];
 const s = t.map((x, i) => [x.diem, ten[i]]).sort((a, b) => b[0] - a[0]);
 return { nhan_xet: `${L.length < 4 ? 'Cuộc nói chuyện còn ngắn nên điểm chưa phản ánh hết. ' : ''}${s[0][0] < 5 ? 'Cả sáu phần đều cần luyện thêm, nên bắt đầu từ: ' + s.at(-1)[1].toLowerCase() : 'Điểm mạnh nhất: ' + s[0][1].toLowerCase() + '. Nên luyện thêm: ' + s.at(-1)[1].toLowerCase()}.`, tieu_chi: t }; }
return { start, reply, hint, score };
})();
