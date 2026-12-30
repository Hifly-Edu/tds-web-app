/* 12 công cụ theo câu lệnh Explore & Discover của đội tuyển sinh. Chạy bằng mẫu viết sẵn, miễn phí.
   Nội dung đổi theo: trường đang chọn (truong.js), Hồ sơ phụ huynh, trường khác đang cân nhắc.
   Mã trong câu giống mau.js: {m} chị, {e} em, {con} tên gọi của bé, {coso}, {ct}. */
(() => {
const { T, MONG, LO, tr, up, low, ke, bangPhi, thich, doiTuong } = MauSan, R = window.TRUONG;

/* Gom mọi thứ một công cụ cần */
function goc(d) {
 if (d.goc) return d.goc;
 const s = R.S[d.sch] || R.S.gen, can = [...d.MO, ...d.LL].map(x => x.t), so = ' ' + (d.p.can || '') + ' | ' + (d.p.truong || '') + ' ';
 const dung = k => { const p = R.P[k]; return (!p.ct || (d.chon ? p.ct.includes(d.chon) : p.ct.some(c => s.ct.includes(c)))) && (!p.cs || (d.co ? p.cs.includes(d.p.coso) : p.cs.some(c => s.cs.includes(c)))); };
 const all = s.pod.filter(dung).map((k, i) => { const p = R.P[k]; return { ...p, key: k, hop: can.filter(t => p.k.includes(t)), z: can.reduce((a, t, j) => a + (p.k.includes(t) ? 3 - j * .3 : 0), 0) - i * .12 + (p.ct || p.cs ? .5 : 0) }; }).sort((a, b) => b.z - a.z);
 /* chọn 3 điểm: ưu tiên phủ được nhiều điều gia đình cần */
 const pod = [], phu = new Set(); for (const t of can) { if (pod.length === 3) break; if (phu.has(t)) continue; const x = all.find(a => a.hop.includes(t) && !pod.includes(a) && a.key !== 'gia' && a.key !== 'xe'); if (x) { pod.push(x); x.hop.forEach(h => phu.add(h)); } }
 for (const x of all) if (pod.length < 3 && !pod.includes(x) && x.key !== 'gia' && x.key !== 'xe') pod.push(x);
 /* trường khác: ưu tiên trường đang cân nhắc, sau đó là trường đang học */
 const tim = z => z && R.D.map(x => [z.search(x[0]), x]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0])[0]?.[1], D = tim(d.p.can) || tim(d.p.truong) || R.D0, coDt = !!(d.p.can || d.p.truong);
 const dt = { co: coDt, ten: D[1] || (d.p.can ? up(d.p.can.split(',')[0].trim()) : d.p.truong ? up(d.p.truong) : 'trường khác'), khung: D[2], manh: D[3], lo: D[4], nang: D[5], hoi: D[6], vin: /vin/i.test(so) };
 dt.goi = low(dt.ten) === 'trường công lập' ? 'trường công lập' : /^(Một |Trường )/.test(dt.ten) ? low(dt.ten) : dt.ten;
 /* chân dung: lấy trong hồ sơ, chưa có thì đoán theo điều mong và lo */
 const co = Object.keys(R.CHAN).find(k => (d.p.chan || '').startsWith(k)), dem = l => can.filter(t => l.includes(t)).length;
 const doan = [['Hera', ['Con hạnh phúc', 'Con khó thích nghi', 'Áp lực học', 'Đường đi học xa']], ['Apollo', ['Kiến thức nền yếu đi', 'Chất lượng giáo viên', 'Con tự lập', 'Kỹ năng sống', 'Tiếng Anh vững']], ['Zeus', ['Du học', 'Đỗ đại học tốt trong nước', 'Đầu ra chưa rõ', 'Hướng nghiệp sớm']]].sort((a, b) => dem(b[1]) - dem(a[1]))[0][0];
 const ch = { ...R.CHAN[co || doan], doan: !co }, cap = R.CAP[d.g > 9 ? 3 : d.g > 5 ? 2 : 1];
 const cs = R.C.map((x, i) => ({ ...x, z: can.reduce((a, t, j) => a + (x.k.includes(t) ? 2.4 - j * .3 : 0), 0) + (d.g ? 2 - Math.abs(x.g - d.g) * .5 : 0) + (x.cs ? d.co ? x.cs === d.p.coso ? 2 : -2 : s.cs.includes(x.cs) ? .5 : -9 : 0) + (x.ct && d.chon ? x.ct === d.chon ? 1 : -1.5 : 0) - i * .01 })).filter(x => !x.ct || s.ct.includes(x.ct)).sort((a, b) => b.z - a.z);
 const sk = (d.p.sk || '').trim() || '[tên hoạt động hoặc sự kiện]';
 return d.goc = { s, all, pod, dt, ch, cap, cs, sk, noi: d.co ? 'Dewey ' + d.p.coso : s.cs.length === 1 ? 'Dewey ' + s.cs[0] : 'Dewey' };
}
T.goc = goc;
const lw = n => /^(Discover|Journey|Adventure|Toán|Văn|Mount)/.test(n) ? n : low(n), hoa = s => up(s).replace(/([.!?] )con /g, '$1Con ');
const nn = t => t.replace(/[.?!]$/, ''), VIN = 'Vinschool sử dụng giáo trình Cambridge, trong khi Dewey bám sát Khung chương trình của Bộ Giáo dục (sách Kết nối tri thức với cuộc sống) tích hợp với chương trình của Mount Vernon School (Mỹ).';
const khungD = d => /^(Journey|IB)$/.test(d.chon) ? (d.chon === 'IB' ? 'Chương trình Tú tài Quốc tế IB' : 'Chương trình Mỹ, Tú tài Mỹ, liên kết với Mount Vernon School') : 'Khung chương trình Bộ Giáo dục (sách Kết nối tri thức với cuộc sống) tích hợp chương trình Mount Vernon School, Mỹ';
const soSanh = (d, Z) => `| | ${Z.noi}${d.chon ? ', ' + d.chon : ''} | ${up(Z.dt.ten)} |
|---|---|---|
| Khung chương trình gốc | ${khungD(d)} | ${Z.dt.khung} |
| Tiếng Anh | ${d.i > 0 ? d.PROG[2][d.i] + ' thời lượng, ' + d.PROG[3][d.i] + ' tiết mỗi tuần' : 'Từ 35% đến 95% thời lượng, tuỳ chương trình'} | [cần hỏi] |
| Bằng tốt nghiệp | ${d.i > 0 ? d.PROG[4][d.i] : 'Tuỳ chương trình'} | [cần hỏi] |
| Điểm mạnh | ${Z.pod.map(x => x.n).join('; ')} | ${up(Z.dt.manh)} |
| Điều ba mẹ hay băn khoăn | ${d.LL.map(x => x.t).join('; ')} | ${up(Z.dt.lo)} |`;
const luuDt = Z => Z.dt.co ? '\nThông tin về trường khác lấy từ tài liệu nội bộ. Hãy kiểm tra lại trước khi nói với phụ huynh.' : '\nHồ sơ chưa có trường khác. Nhập vào ô “Trường khác đang cân nhắc” để bài sát hơn.';
const SLOG = { tht: 'Môi trường quốc tế, mà con vẫn về nhà mỗi tối.', hp: 'Lớp nhỏ để được nhìn thấy, ước mơ lớn để đi xa.', cg: 'Vững gốc trong nước, vững tiếng Anh ra thế giới.', ocp: 'Hai lộ trình tiếng Anh, một nơi hiểu con.', gen: 'Minh chứng để tin. Trải nghiệm để yêu.', exp: 'Vượt xa giao tiếp. Làm chủ tư duy. Kiến tạo tương lai.' };
/* Một câu chuyện theo STAR và SPA */
const chuyen = (d, x) => `**S, tình huống.** ${up(x.ai)}${x.cs ? ', Dewey ' + x.cs : ', Dewey'}${x.ct ? ', chương trình ' + x.ct : ''}. ${x.s}\n\n**T, thách thức.** ${x.t}\n\n**A, hành động.** ${x.a}\n\n**R, kết quả.** ${x.r}`;
const ngan = x => `${up(x.ai)}${x.cs ? ', Dewey ' + x.cs : ''}. ${x.s} ${x.a} ${x.r}`;

/* ---------- [1] Chiến thuật tiếp cận ---------- */
T.tiepcan = d => { const Z = goc(d); return `## Gia đình này trong ba dòng
- **Chân dung:** ${Z.ch.ten}, ${Z.ch.la}${Z.ch.doan ? ' (app phỏng đoán theo điều ba mẹ mong và lo, hãy kiểm chứng khi nói chuyện)' : ''}.
- **Cần nhất:** ${d.MO.map(x => low(x.loi)).join('; ')}.
- **Còn vướng:** ${d.LL.map(x => low(x.t)).join('; ')}.

## Ma trận so sánh
${soSanh(d, Z)}
${Z.dt.vin ? `\n**Câu cần nói đủ:** “${VIN}”\n` : ''}${luuDt(Z)}

## Định vị của ${Z.noi}
| 3 điểm khác biệt | Giải quyết điều gì | 3 lý do để tin |
|---|---|---|
${Z.pod.map(x => `| ${x.n} | ${x.hop.length ? x.hop.join(', ') : 'Nhu cầu chung của gia đình'} | ${x.r} |`).join('\n')}

## Cách nói khi ba mẹ nhắc trường khác
1. **Công nhận trước.** “Dạ, ${Z.dt.goi} có ${Z.dt.manh}, {m} cân nhắc là đúng ạ.”
2. **Nâng góc nhìn.** “${Z.dt.nang}”
3. **Để ba mẹ tự so.** “${Z.dt.hoi}”

**Câu định vị:** ${SLOG[d.sch] || SLOG.gen}

## Chuỗi trải nghiệm bốn điểm chạm
| Điểm chạm | Làm gì với {con} | Ba mẹ thấy được |
|---|---|---|
| Lớp học thử, câu lạc bộ | Một buổi ${Z.cap.thu.split(', ').slice(0, 2).join(' hoặc ')}${d.tinh[0] ? ', có phần hợp với tính cách của con' : ''} | ${Z.pod[0].n} |
| Dự án đồng hành | Làm chung một dự án nhỏ với học sinh Dewey, giáo viên theo sát | Con biết hợp tác và tự làm |
| Lễ báo cáo | Con trình bày sản phẩm trước ba mẹ | Con dám nói lên ý mình |
| Họp 1:1 và bản đồ học tập | Giáo viên nhận xét riêng, trao lộ trình cho con | Trường hiểu con thật |

Sau lễ báo cáo, mời ba mẹ rủ thêm một gia đình bạn đến buổi tiếp theo.

## Nên cho gia đình gặp ai
${up(Z.cap.gap)}. Với ${Z.ch.ten}, nên có thêm ${Z.ch.gap}. ${Z.ch.cach}`; };

/* ---------- [2] Teaser ---------- */
T.teaser = d => { const Z = goc(d), lanh = !d.loThat.length && !d.mongThat.length, q = d.LL[0], w = d.LL[1] || d.LL[0], sk = Z.sk;
 const ky = lanh ? '\n\n[Tên tư vấn viên] · The Dewey Schools' : `\n\n[Tên tư vấn viên] · ${Z.noi}`, chao = d.p.ten ? 'Dạ {e} chào {goi},' : 'Dạ {e} chào {m},';
 return `${lanh ? 'Chưa có thông tin về gia đình, nên ba tin này chạm vào những nỗi lo chung nhất. ' : ''}Chọn một tin, gửi trước khi gọi 1 đến 2 tiếng.

## Tin 1
🔎 ${chao} có một điều nhiều ba mẹ bất ngờ: con đạt điểm 10 tiếng Anh, nhưng gặp người nước ngoài lại im lặng.

💭 Không phải con kém. Con quen học để trả lời đúng, chưa quen dùng tiếng Anh để nói điều mình nghĩ.

💡 Các thầy cô ở Dewey làm ngược lại: cho con một vấn đề thật để giải quyết, tiếng Anh là công cụ. Con cần nói thì con sẽ nói.

🌱 {E} sẽ gọi {m} ít phút để kể thêm về buổi ${sk}, nơi {con} được thử cách học này ạ.${ky}

## Tin 2
❓ ${chao} ${ke(d.f(Z.ch.khoi))}

💭 ${lanh ? '{E} nghe nhiều ba mẹ nói: con học rất chăm, nhưng không chắc con có hiểu không.' : `Nhiều gia đình cũng đang nghĩ như mình về chuyện ${low(q.t)}. ${q.sau.replace(/^Ba mẹ/, 'Ba mẹ nào cũng vậy,').replace('vậy, ', 'vậy: ')}`}

💡 Thay vì hỏi “hôm nay con được mấy điểm”, {m} thử hỏi “hôm nay con tự làm được điều gì”. Câu trả lời của con sẽ cho {m} biết nhiều hơn bảng điểm.

🌱 Ở buổi ${sk}, {m} sẽ thấy các bạn trả lời câu hỏi đó bằng sản phẩm của mình. {E} xin phép gọi {m} chiều nay ạ.${ky}

## Tin 3
✨ ${chao} trường ngày xưa dạy con nhớ. Tương lai lại hỏi con biết làm gì với điều mình nhớ.

💭 ${lanh ? 'Có bạn giỏi trên giấy nhưng lúng túng khi phải tự quyết một việc nhỏ.' : `{E} biết {m} đang quan tâm đến chuyện ${low(w.t)}, nên {e} không gửi một bài giới thiệu trường.`}

💡 {E} gửi {m} một góc nhìn: ${lw(Z.pod[0].n)}. ${Z.pod[0].d}

🌱 Nếu {m} thấy đáng để tìm hiểu, {e} kể thêm khi gọi, và mời {con} đến buổi ${sk} ạ.${ky}

## Trước khi bấm gửi
- Mỗi tin dưới 200 chữ, gửi một tin thôi.
- Kèm một ảnh học sinh đang làm dự án, đã được phép chia sẻ.`; };

/* ---------- [3] Kịch bản gọi chốt hẹn ---------- */
T.goi = d => { const Z = goc(d), a = d.MO[0], q = d.LL[0], c = Z.cs[0]; return `## Giai đoạn 1. Khuấy động
**Mở đầu**
“{E} biết đây là cuộc gọi không hẹn trước, nhưng {m} cho {e} xin 28 giây để trình bày nhé? {M} có thể cúp máy bất cứ khi nào nếu thấy không phù hợp ạ! {E} là [Tên], gọi từ TDS cơ sở ${d.co ? d.p.coso : '[Tên cơ sở]'}.”

**Chạm vào điều ba mẹ đang nghĩ**
“{E} nói chuyện với nhiều ba mẹ có con ${d.g ? 'sắp vào lớp ' + d.g : 'cùng tuổi'}, thường nghe hai điều. Một là ${low(Z.cap.dau[0])}. Hai là ${low(Z.cap.dau[1])}. ${d.loThat.length ? `Riêng nhà mình, {e} biết {m} còn nghĩ đến chuyện ${low(q.t)}.` : ''} {M} thấy điều nào gần với {con} nhất ạ?”

**Cầu nối**
“Để {m} không phải đoán mò, bên {e} có buổi ${Z.sk} dành riêng cho độ tuổi của con. {E} xin phép 5 phút trao đổi sâu hơn về mục tiêu của gia đình, để buổi gặp sắp tới sát với {con} nhất nhé?”

## Giai đoạn 2. SPIN 7 phút
Hỏi từng câu, đợi ba mẹ nói hết. Chưa giới thiệu trường ở phần này.
- **S:** “Một ngày đi học của {con} bây giờ thế nào ạ, và điều gì ở đó {m} muốn giữ lại cho con?”
- **S:** “${a.hoi} Tại sao điều đó lại quan trọng với {m} ạ?”
- **P:** “Điều gì đang làm {con} khó đạt được điều đó nhất ạ?”
- **I:** “Nếu một năm nữa mọi thứ vẫn như bây giờ, {m} hình dung {con} sẽ thế nào ạ?”
- **N (có hoặc không):** “Nếu có một buổi để {con} được thử và {m} nhận nhận xét riêng về con, {m} có muốn xem không ạ?”

Hướng đi sau này của {con}, học trong nước hay du học, hãy để ba mẹ tự nói ra.

## Giai đoạn 3. Lời mời
**Con sẽ làm gì.** “Ở buổi ${Z.sk}, {con} được vào hoạt động ${Z.cap.thu.split(', ').slice(0, 2).join(' và ')} cùng các bạn. Con tự làm ra một sản phẩm nhỏ rồi kể lại cho ba mẹ.”

**Vì sao nên đến.** “{M} sẽ thấy con phản xạ thế nào khi học theo cách mới, và nơi này có hợp với con không. ${Z.pod[0].d}”

**Lợi ích.** “Trước mắt, con được chủ động và được lắng nghe. Lâu dài, con tập cách tự nghĩ, tự nói và làm việc với bạn.”

**Một câu chuyện.** “${ngan(c)}”

**Gặp thầy cô.** “{M} được nói chuyện trực tiếp với thầy cô Việt Nam và nước ngoài, xem trường đón học sinh, ăn uống, đưa đón ra sao.”

**Chốt hẹn.** “{E} giữ chỗ cho {m} và {con} nhé. Sáng thứ Bảy hay chiều thứ Bảy thì tiện cho nhà mình hơn ạ?” [Tư vấn viên xác nhận lịch]

## Khi ba mẹ ngần ngại
${d.LL.slice(0, 2).map(x => `**“${x.cau}”**\n“${x.tra} ${x.hoi}”`).join('\n\n')}

**“Để {m} bàn với gia đình đã.”**
“Dạ đúng rồi ạ. {E} mời cả nhà cùng đến, mọi người tự nhìn thì dễ bàn hơn. {E} giữ chỗ trước, nhà mình bận thì {m} nhắn {e} đổi lịch ạ.”`; };

/* ---------- [4] Chăm sóc Hot Lead ---------- */
T.chamhl = d => { const Z = goc(d), q = d.LL[0], w = d.LL[1] || d.LL[0], c = Z.cs[0], ky = `\n\n[Tên tư vấn viên] · ${Z.noi}`; return `Gửi từ lúc ba mẹ nhận hẹn đến ngày gặp. Các tin nối tiếp nhau, mỗi tin một ý.

| Tin | Khi nào | Mục đích |
|---|---|---|
| 1 | Ngay sau khi hẹn | Gợi lại điều ba mẹ trăn trở |
| 2 | Ngày thứ 2 | Cho ba mẹ tự nhìn lại |
| 3 | Ngày thứ 3 hoặc 4 | Đưa bằng chứng |
| 4 | Trước hẹn 2 ngày | Tạo háo hức |
| 5 | Trước hẹn 1 ngày | Nhắc hẹn |

## Tin 1
🤔 Vì sao điểm 10 chưa chắc đã là tin vui cho tương lai của con?

💭 Dạ {goi} ơi, hôm nay {m} có nhắc đến chuyện ${low(q.t)}, {e} cứ nghĩ mãi. ${d.f(Z.ch.khoi)}

💡 Thế giới của {con} sau này cần người biết tự học, biết hợp tác và biết nói lên ý mình. Những điều đó không hiện trên bảng điểm, nhưng ba mẹ nhìn là thấy.

🌱 {E} đã giữ chỗ cho nhà mình ở buổi ${Z.sk}. Mai {e} gửi {m} ba câu hỏi nhỏ để hiểu {con} hơn ạ.${ky}

## Tin 2
📝 Dạ {goi}, tối nay {m} thử hỏi {con} ba câu này nhé:

1️⃣ Hôm nay con tự làm được điều gì?
2️⃣ Có lúc nào con muốn nói mà không nói không?
3️⃣ Nếu được chọn một thứ để học cả ngày, con chọn gì?

💡 Không có câu trả lời đúng hay sai. ${d.tinh[0] ? `{M} từng kể ${ke(d.tinh[0])}, nên {e} rất tò mò câu số 3.` : '{E} rất tò mò câu số 3.'}

🌱 {M} nhắn lại cho {e} một câu thôi cũng được, {e} sẽ nhờ thầy cô chuẩn bị hoạt động hợp với con ạ.${ky}

## Tin 3
📖 Dạ {goi}, {e} kể {m} nghe một câu chuyện ngắn.

👧 ${ngan(c)}

💡 ${c.p}

🌱 {E} kể vì thấy gần với điều {m} đang nghĩ về {con}. Đến trường, {m} cứ hỏi thẳng thầy cô xem đã làm thế nào ạ.${ky}

**Vì sao tin này có tác dụng:** ba mẹ đang lo về ${low(q.t)}. Một câu chuyện có hoàn cảnh gần giống giúp họ hình dung con mình làm được.
**Gửi kèm:** ${low(Z.pod[0].x)}.

## Tin 4
🎁 Dạ {goi}, còn hai ngày nữa là gặp nhau rồi ạ. {E} hé lộ trước với {m} ba điều:

✨ {Con} sẽ được vào ${Z.s.diem[0] ? low(Z.s.diem[0]) : 'khu trưng bày dự án'}, nơi các bạn ở lại lâu nhất.
✨ {M} được xem ${low(Z.pod[1].x)}.
✨ Cuối buổi, giáo viên nhận xét riêng và gửi bản đồ học tập của con.

💡 Buổi này nhận [số suất thật] gia đình để thầy cô kịp trò chuyện với từng nhà. {E} giữ chỗ cho mình rồi ạ.${ky}

## Tin 5
⏰ Dạ {e} nhắc {goi} lịch ngày mai ạ:

📍 ${Z.noi}, ${d.dc}
🕘 [giờ, ngày] · Người đón: [tên, số điện thoại]
🎒 {Con} mặc thoải mái để vận động nhé.

🌱 {M} còn điều gì muốn hỏi thầy cô, nhất là về ${low(w.t)}, cứ nhắn {e} trước để {e} chuẩn bị ạ.${ky}`; };

/* ---------- [5] Tiếp cận SU và tham quan trường ---------- */
T.su = d => { const Z = goc(d), c = Z.cs[0], N = [...d.LL, ...d.MO].slice(0, 4), ng = t => /Học phí/.test(t) ? 'Trưởng phòng tuyển sinh' : /thích nghi|Áp lực|hạnh phúc/.test(t) ? 'Chuyên gia tâm lý học đường, giáo viên chủ nhiệm' : /Đầu ra|Du học|đại học|Hướng nghiệp/.test(t) ? 'Cố vấn hướng nghiệp, cựu học sinh' : /Kiến thức|giáo viên/.test(t) ? 'Trưởng bộ môn hoặc hiệu trưởng' : /xa/.test(t) ? 'Bộ phận dịch vụ học sinh' : 'Giáo viên chủ nhiệm, học sinh tiêu biểu', da = new Set(), P = t => { const L = t === 'Đường đi học xa' ? [R.P.xe] : t === 'Học phí' ? [R.P.gia] : Z.all.filter(p => p.k.includes(t)), p = L.find(p => !da.has(p.n)) || L[0]; if (p) da.add(p.n); return p || { n: '[hỏi lại nhà trường]', x: '[Tư vấn viên bổ sung]' }; }; return `# 5.1. Chiến thuật chinh phục

## 1. Điểm khác biệt nên nhấn
${Z.pod.map(x => `- **${x.n}.** ${x.d}\n  - Bằng chứng: ${x.r}.`).join('\n')}

## 2. Câu chuyện chuẩn bị sẵn
${ngan(c)}
**Ý để lại:** ${c.p}

## 3. Điểm chạm cảm xúc
| Nhu cầu, nỗi lo | Giải pháp ở Dewey | Điểm chạm thực tế | Người tác động |
|---|---|---|---|
${N.map(x => { const p = P(x.t); return `| ${x.t} | ${p.n} | ${p.x} | ${ng(x.t)} |`; }).join('\n')}

## 4. Quà tặng và việc nên làm trong ngày
- Quà cho ba mẹ: ${low(Z.ch.qua)}. Viết tay một dòng có tên {con}.
- Quà cho {con}: sản phẩm con tự làm trong buổi trải nghiệm, đóng khung hoặc bỏ túi giấy.
- Nên cho xem: ${Z.pod.map(x => low(x.x)).join('; ')}.

# 5.2. Chu trình tham quan, tối đa 40 phút
| Giai đoạn | Thời gian | Điểm chạm |
|---|---|---|
| 1. Cảm hứng và tò mò | 6 phút | ${Z.s.diem[0]} |
| 2. Niềm tin và an tâm | 9 phút | ${Z.s.diem[1]} |
| 3. Cảm nhận hạnh phúc | 10 phút | ${Z.s.diem[2]} |
| 4. Tóm tắt thông điệp | 7 phút | Ứng dụng Dewey, thực đơn, xe đưa đón, báo cáo học tập |
| 5. Kêu gọi hành động | 8 phút | Phòng tư vấn |

## Giai đoạn 1. Cảm hứng và tò mò
**Mục tiêu:** để ba mẹ thấy học sinh tự chủ trước khi kịp nghi ngờ.
“Chào {con}, hôm nay con dẫn ba mẹ đi xem trường nhé. {M} ơi, mình đứng đây hai phút, nghe các bạn kể về sản phẩm của mình ạ.”
**Hỏi:** “Nếu là {con}, con sẽ làm món này khác đi thế nào?”

## Giai đoạn 2. Niềm tin và an tâm
**Mục tiêu:** trả lời nỗi lo về học thuật bằng số liệu và một câu chuyện.
“Theo website trường, 91% học sinh đạt SAT từ 1400 và 43% trúng tuyển các đại học hàng đầu thế giới. Phía sau mỗi con số là một bạn có điểm xuất phát rất khác nhau.”
**Hỏi:** “{M} cần nhìn thấy điều gì để yên tâm về ${low(d.LL[0].t)} ạ?”

## Giai đoạn 3. Cảm nhận hạnh phúc
**Mục tiêu:** để ba mẹ tự nhìn thấy, tư vấn viên nói ít lại.
“${thich(d)} {E} muốn {m} nhìn cách thầy cô nói chuyện với các bạn, rồi hình dung {con} ở đây.”
**Hỏi:** “{Con} thích góc nào nhất? Vì sao vậy con?”

## Giai đoạn 4. Tóm tắt thông điệp
**Mục tiêu:** cho thấy trường làm việc bài bản.
“Đây là màn hình {m} sẽ xem mỗi ngày: thực đơn, xe đưa đón, nhận xét của thầy cô. Ai dạy, ai dự giờ, ai trả lời ba mẹ đều có người phụ trách rõ ràng.”
**Hỏi:** “Trong các thông tin này, {m} muốn được báo về điều gì nhất ạ?”

## Giai đoạn 5. Kêu gọi hành động
**Mục tiêu:** lời mời chân thành, không tạo áp lực.
“Nãy giờ {e} thấy {con} [một chi tiết thật vừa quan sát]. Một buổi của con ở đây có giá trị hơn nhiều lời {e} nói. {M} muốn {con} học thử sáng hay chiều thứ Bảy này ạ?” [Tư vấn viên xác nhận lịch]

## Riêng với ${Z.ch.ten}
${Z.ch.cach} Dừng lâu nhất ở: ${low(Z.ch.dung)}. Mời gia đình gặp ${Z.ch.gap}.`; };

/* ---------- [6] SPIN đối đầu ---------- */
T.spin = d => { const Z = goc(d), a = d.MO[0], b = d.MO[1], q = d.LL[0], w = d.LL[1]; return `Cách dùng: công nhận điểm tốt của trường kia trước, rồi hỏi để ba mẹ tự nhìn ra điều còn thiếu. Không chê.

**Câu mở:** “Dạ, ${Z.dt.goi} có ${Z.dt.manh}. {E} hỏi {m} vài câu để hiểu {con} cần gì nhất nhé ạ.”

## S. Tình huống (câu hỏi mở)
1. “${d.p.truong ? 'Ở {truong}, {con}' : '{Con}'} đang học thế nào, điều gì ở đó làm {m} hài lòng nhất ạ?”
2. “${d.tinh[0] ? `{M} kể ${ke(d.tinh[0])}. Ở lớp, thầy cô giúp con phát huy điều đó thế nào ạ?` : '{Con} có năng khiếu hay sở thích gì, và ở lớp con được phát huy thế nào ạ?'}”
3. “${a.hoi} Tại sao điều đó lại quan trọng với {m} ạ?”
4. “Theo {m}, một ngôi trường con có thể gắn bó lâu dài cần có những gì ạ?”
5. “{M} mong thầy cô, nhà trường và gia đình đồng hành với nhau như thế nào ạ?”

## P. Vấn đề (câu hỏi mở)
6. “${Z.dt.hoi}”
7. “${q.t === 'Học phí' ? 'Ngoài học phí ở trường, gia đình đang chi thêm những khoản nào để {con} học thêm bên ngoài ạ?' : q.hoi}”
8. “Tại sao chuyện ${low((w || q).t)} lại là điều khó nhất với gia đình lúc này ạ?”

## I. Hệ quả (câu hỏi mở)
9. “Nếu 6 đến 12 tháng nữa điều này vẫn vậy, {m} nghĩ nó sẽ ảnh hưởng thế nào đến {con} ạ?”
10. “Hãy thử hình dung {con} đã vượt qua được chuyện đó. Con sẽ khác bây giờ ở điểm nào ạ?”

## N. Giá trị (câu hỏi có hoặc không)
11. “Nếu Dewey giúp được {con} trong chuyện ${low(q.t)}${d.chon ? ' bằng lộ trình ' + d.chon : ''}, {m} có sẵn lòng dành một buổi tham quan để kiểm chứng không ạ?”
12. “${b ? `Nếu {con} có thêm được điều này: ${low(b.loi)}, thì` : 'Nếu {con} được học thử một buổi trước khi gia đình quyết định, thì'} {m} có muốn cho con đến trường không ạ?”

## Nghe được gì thì nói gì
| Ba mẹ nói về | Đáp ngắn | Cho xem |
|---|---|---|
${Z.pod.map(x => `| ${(x.hop.length ? x.hop : x.k.slice(0, 2)).join(', ')} | ${x.n} | ${x.x} |`).join('\n')}

## Câu nâng góc nhìn
“${Z.dt.nang}”
${Z.dt.vin ? `\n“${VIN}”\n` : ''}${luuDt(Z)}`; };

/* ---------- [7] Trình bày & Chốt, 8 mục ---------- */
const SAU = { 'Học phí': 'Một khoản tiền đi cùng con nhiều năm thì không thể quyết trong một buổi. {M} hỏi kỹ không phải vì tiếc với con. {M} hỏi kỹ vì muốn đã chọn thì theo được đến cùng, để {con} không phải đổi trường giữa chừng.', 'Kiến thức nền yếu đi': 'Ba mẹ mình đều lớn lên với Toán, với Văn, nên hiểu nền chắc quan trọng thế nào. {M} mong {con} giỏi tiếng Anh, nhưng không muốn đổi lấy một lỗ hổng mà vài năm sau mới thấy.', 'Con khó thích nghi': 'Đổi trường với người lớn là một quyết định, còn với {con} là cả thế giới: bạn thân, chỗ ngồi quen, cô giáo hiểu tính mình. {M} sợ con buồn mà không nói, rồi lại tự trách mình đã chọn sai.', 'Đường đi học xa': 'Mỗi sáng dậy sớm hơn, mỗi chiều về muộn hơn, cộng lại là rất nhiều giờ của con. {M} thương con mệt, và cũng lo nếp sinh hoạt của cả nhà bị đảo lộn.', 'Chất lượng giáo viên': 'Trường đẹp đến đâu thì người ở cạnh {con} mỗi ngày vẫn là thầy cô. Một người thầy hiểu con có thể làm con yêu cả một môn học, và điều ngược lại cũng đúng. {M} hỏi kỹ về thầy cô là hỏi đúng chỗ quan trọng nhất.', 'Đầu ra chưa rõ': 'Ba mẹ đặt vào đây thời gian, công sức và niềm tin, nên cần nhìn thấy con đường phía trước. {M} không đòi một lời hứa. {M} chỉ cần đủ bằng chứng để tin và để nói lại với cả nhà.', 'Áp lực học': 'Có những đứa trẻ vẫn đạt điểm cao mà tối nào cũng khó ngủ. {M} đã nhìn thấy điều đó, và không muốn {con} phải đánh đổi tuổi thơ lấy bảng điểm.' };
T.chot = d => { const Z = goc(d), [c, c2] = Z.cs, q = d.LL, ct = d.chon ? 'chương trình ' + d.chon : 'chương trình phù hợp'; const pt = d.ph; return `Bài nói 1:1 gồm 8 mục. Đọc trước một lần, bỏ bớt phần gia đình này không cần.

## 1. Lời chào
“{E} cảm ơn {goi} đã dành thời gian cho {e} hôm nay. ${d.p.gd && /tham quan/.test(d.p.gd) ? 'Từ buổi nhà mình ghé trường,' : 'Từ lần nói chuyện trước,'} {e} nhớ mãi cách {m} kể về {con}. ${thich(d)} Vì vậy {e} không mang đến một bài giới thiệu trường. {E} chuẩn bị phần này chỉ cho {con}. Chỗ nào chưa đúng với con, {m} cứ dừng {e} lại ạ.”

## 2. Thấu cảm và đồng cảm
“Trước khi nói về trường, {e} muốn nói về điều {m} đang mang trong lòng.

{M} có nhắc đến ${q.map(x => low(x.t)).join(' và ')}. {E} nghĩ đó là những nỗi lo hoàn toàn chính đáng.

${q.map(x => SAU[x.t] || `Về chuyện ${low(x.t)}, {e} hiểu đây là điều rất riêng của nhà mình. ${x.sau} {E} xin phép nghe {m} nói thêm một chút trước khi trả lời, để không hiểu sai ý.`).join('\n\n')}

Nhiều ba mẹ kể với {e} rằng họ ngại hỏi, vì sợ bị nghĩ là khó tính. {E} lại thấy ngược lại. Người hỏi kỹ là người thương con và có trách nhiệm với từng năm học của con. Tuổi của {con} chỉ có một lần, nên chọn chậm mà đúng vẫn hơn chọn nhanh rồi phải làm lại.

Và phía sau những nỗi lo ấy, {e} nghe thấy một mong muốn rất rõ: ${low(d.MO[0].loi)}. {E} hiểu vậy đã đúng chưa ạ?”
(Dừng lại. Nghe ba mẹ nói hết rồi mới sang mục 3.)

## 3. Giải pháp của Dewey
**Nhìn lại lựa chọn hiện tại**
“${Z.dt.co ? `Nhà mình đang nghĩ đến ${Z.dt.goi}. Nơi đó có ${Z.dt.manh}, và {e} nghĩ {m} có lý khi cân nhắc. ${Z.dt.nang}` : 'Dù {m} đang xem trường nào, {e} nghĩ mỗi nơi đều có điểm tốt. Điều cần tìm là nơi hợp với {con}.'} {E} không muốn {m} chọn Dewey vì trường khác chưa tốt. {E} mong {m} chọn vì thấy nơi này hợp với con.”
${Z.dt.vin ? `\n“Khác nhau rõ nhất là khung chương trình gốc. ${VIN} Hai cách đều có giá trị. Câu hỏi là {con} cần cách nào hơn.”\n` : ''}
${soSanh(d, Z)}

**Ba điều Dewey có cho {con}**

“**Điều thứ nhất: ${lw(Z.pod[0].n)}.** ${Z.pod[0].d} {E} đặt điều này lên đầu vì nó gắn trực tiếp với mong muốn của gia đình. Khi đến trường, {e} sẽ cho {m} xem ${low(Z.pod[0].x)}, để {m} không chỉ nghe {e} nói.

**Điều thứ hai: ${lw(Z.pod[1].n)}.** ${Z.pod[1].d} Trong một tuần bình thường, điều này hiện ra ở những việc rất nhỏ: cách thầy cô hỏi lại thay vì cho đáp án, cách một bạn được thử lần thứ hai, cách ba mẹ nhận được tin về con mà không cần phải gọi.

**Điều thứ ba: ${lw(Z.pod[2].n)}.** ${Z.pod[2].d} Đây là phần nhiều ba mẹ chỉ nhận ra sau vài tháng, khi con bắt đầu kể chuyện ở lớp mà không cần hỏi.”

**Vì sao cách học này hợp với nỗi lo của mình**
“Dewey dạy theo ba cách đi cùng nhau.

Một là **học qua trải nghiệm**. {Con} chạm vào vấn đề trước, gọi tên kiến thức sau. Ví dụ với phân số, các bạn có thể chia một công thức bánh cho cả nhóm rồi mới viết thành phép tính. Con hiểu vì con đã làm, nên nhớ lâu và bớt sợ.

Hai là **học qua dự án**. Mỗi dự án kéo dài nhiều ngày, có việc phải chia, có hạn phải giữ, có lúc nhóm không đồng ý với nhau. {Con} tập hợp tác, tập trình bày, tập nhận góp ý. Những kỹ năng ấy không dạy bằng lời được, con phải sống qua.

Ba là **Tư duy thiết kế**. Con bắt đầu bằng việc hiểu người khác cần gì, rồi mới nghĩ giải pháp, làm thử, hỏi ý kiến và sửa. Làm nhiều lần, con quen với ý nghĩ: sai chưa phải là kết thúc, sai là bản nháp đầu tiên.

Với một bạn ${d.tinh[0] ? 'như {con}' : 'ở tuổi của {con}'}, ba cách này có một điểm chung: con không phải giỏi ngay mới được tham gia. Con tham gia rồi mới giỏi dần.”

**Trả lời từng điều {m} còn lo**

${q.map(x => `**${x.t}.** “${x.tra} ${x.hoi}”`).join('\n\n')}

**Ngày đầu của {con} ở Dewey**
“{E} thử kể một ngày để {m} dễ hình dung. Buổi sáng, thầy cô đón con ở cửa lớp và gọi đúng tên con. Giờ đầu, con học ${d.i > 0 && parseInt(d.PROG[2][d.i]) > 60 ? 'cùng các bạn bằng tiếng Anh, có thầy cô hỗ trợ khi con chưa tìm được từ' : 'Toán hoặc Tiếng Việt theo chương trình của Bộ, với bài tập vừa sức'}. Giữa buổi, con vào dự án: nhóm bốn, năm bạn, mỗi bạn một việc. Buổi trưa, con ăn ở trường và chơi cùng bạn. Buổi chiều có giờ tiếng Anh, nghệ thuật hoặc thể thao. Trước khi về, con viết lại một điều hôm nay con làm được. Tối về, {m} hỏi con đúng một câu: hôm nay con tự làm được gì? {E} tin câu trả lời của con sẽ thuyết phục hơn mọi điều {e} nói.” [Tư vấn viên chỉnh theo thời khoá biểu thật của lớp]

**Lộ trình ba tháng đầu**
| Thời gian | Con làm gì | Ba mẹ nhận được |
|---|---|---|
| Tuần 1–2 | Làm quen lớp, bạn, nếp sinh hoạt | Tin nhắn của giáo viên về điều con thích và điều con ngại |
| Tuần 3–6 | Tham gia dự án đầu tiên với một vai trò nhỏ | Hình ảnh hoặc sản phẩm của con |
| Tuần 7–12 | Bổ sung phần còn yếu, nhận vai trò lớn hơn | Buổi trao đổi riêng về tiến bộ và mục tiêu tiếp theo |

[Tư vấn viên xác nhận lộ trình với cơ sở trước khi gửi]

“Nếu gom lại một câu thì ${Z.noi} chọn cách này: ${SLOG[d.sch] || SLOG.gen}”

## 4. Bằng chứng để tin
“Những điều {e} vừa nói, {m} có thể kiểm tra được ạ.

**Về ba điểm khác biệt.** ${Z.pod.map(x => x.r).join('. ')}.

**Về kết quả.** Theo website trường: 91% học sinh đạt SAT từ 1400, trong đó 50% đạt từ 1500. Ở các môn AP, 44% đạt điểm cao nhất 5/5. 43% trúng tuyển các đại học hàng đầu thế giới, học sinh đang học tập ở 16 quốc gia và vùng lãnh thổ. Tổng học bổng và hỗ trợ tài chính là 253,5 tỷ đồng. {E} nói thật, không phải bạn nào cũng có những con số đó, và {con} không cần phải giống ai. {E} đưa ra để {m} thấy cách học này không hề nhẹ.

**Về thầy cô.** Hội đồng Khoa học và Sư phạm có hơn 45 chuyên gia trong và ngoài nước, lo việc thiết kế chương trình, dự giờ và đào tạo giáo viên. Mỗi thầy cô có hơn 100 giờ đào tạo chuyên môn trong một năm học. Khi một giáo viên gặp khó với một học sinh, thầy cô không phải tự xoay xở một mình.

**Về kiểm định.** ${d.p.coso === 'Ocean Park' ? 'Ocean Park đang trong quá trình đánh giá của Hội đồng các Trường quốc tế (CIS). Ba cơ sở Tây Hồ Tây, Hải Phòng và Cầu Giấy đã đạt kiểm định.' : `Hội đồng các Trường quốc tế (CIS) đã kiểm định ${d.co ? 'cơ sở ' + d.p.coso : 'ba cơ sở Tây Hồ Tây, Hải Phòng và Cầu Giấy'}. Nghĩa là có người ngoài đến xem trường dạy thế nào, quản lý ra sao và bảo vệ học sinh bằng cách nào.`}

**Về đối tác.** Mount Vernon School ở Mỹ, trường liên kết đào tạo, từng thuộc top 10 trường đổi mới sáng tạo tại Mỹ năm 2017.

**Cách kiểm chứng tốt nhất.** {M} đến trường, chọn bất kỳ một bạn nào đang làm dự án và hỏi: con đang làm gì, vì sao con chọn cách này? {M} cũng có thể nói chuyện với một phụ huynh đang có con học ở đây, {e} sẽ kết nối nếu {m} muốn.”

## 5. Lợi ích cho {con}
“{E} chia làm hai chặng để {m} dễ hình dung.

**Chặng gần, vài tháng đầu.** Mỗi ngày con có một việc tự làm được. Con quen dần với việc giơ tay, hỏi lại khi chưa hiểu, và nói “con thử lại được không ạ”. ${d.MO.map(x => x.noi).join(' ')} Ba mẹ sẽ nhận ra qua những điều nhỏ: con tự soạn đồ, con kể tên bạn mới, con giải thích lại cho ba mẹ một điều vừa học. Bữa cơm tối có thêm chuyện để nói, và ba mẹ bớt phải hỏi “hôm nay có bài tập không”.

**Chặng xa, vài năm tới.** Khi việc tự học đã thành nếp, {con} mang theo được đến bất cứ đâu, dù gia đình chọn học trong nước hay ra nước ngoài. Con biết làm việc với người khác mình, biết bảo vệ ý kiến mà không cần lớn tiếng, biết bắt đầu lại sau một lần chưa được. Đó là năng lực của một người có thể sống tốt trong một thế giới thay đổi rất nhanh.

{E} nghĩ điều {m} mong nhất ở {con} là ${Z.ch.dai}. Điều đó không đến trong một kỳ thi. Nó lớn lên từ hàng trăm ngày đi học mà con thấy mình được tin.

**Còn với ba mẹ.** Gia đình không phải làm gia sư mỗi tối. {M} biết con đang ở đâu, đang cần gì, và có người cùng lo. Khi con vui và có tiến bộ thật, cả nhà nhẹ đi rất nhiều.

{E} không hứa con sẽ đổi khác sau một đêm. Có bạn cần hai tuần, có bạn cần cả một học kỳ. Điều {e} dám nói là sẽ có người nhìn thấy từng bước của con, và báo cho {m} biết cả lúc con tiến lẫn lúc con chững lại.

{M} thử nghĩ đến ngày cuối năm học đầu tiên: {con} đứng trước lớp, kể về dự án mình đã làm, và quay xuống tìm ba mẹ ở hàng ghế. {E} mong được nhìn thấy khoảnh khắc đó cùng nhà mình.”

## 6. Học phí là khoản đầu tư
${bangPhi(d)}

“{E} nói thẳng về chi phí để {m} không phải đoán. ${pt ? `Với ${pt.k} ở ${d.p.coso}, tổng khoảng ${tr(pt.tong)} triệu một năm, gồm học phí, phí phát triển trường và tiền ăn. Chia đều 12 tháng là khoảng ${tr(pt.tong / 12)} triệu mỗi tháng.${d.ns ? pt.tong <= d.ns ? ` Mức này nằm trong khoản ${tr(d.ns)} triệu nhà mình dự tính.` : ` Mức này cao hơn khoản ${tr(d.ns)} triệu nhà mình dự tính khoảng ${tr(pt.tong - d.ns)} triệu, nên {e} muốn cùng {m} xem kỹ.` : ''}` : '[Tư vấn viên bổ sung mức phí theo cơ sở và lớp]'}

Đổi lại, {con} có tiếng Anh, dự án, thể thao và hướng nghiệp ngay trong giờ học ở trường. {M} thử cộng những khoản gia đình đang chi bên ngoài: lớp tiếng Anh, lớp kỹ năng, thời gian đưa đón buổi tối. Có nhà cộng xong thì thấy khoảng cách nhỏ hơn mình nghĩ. Có nhà thì không, và {e} cũng sẽ nói thật nếu như vậy.

Còn một khoản khó ghi thành số, đó là thời gian. Một năm con học mà không thấy hứng thú là một năm khó lấy lại. {E} không nói điều này để {m} vội. {E} chỉ mong mình đặt cả hai lên bàn: số tiền phải chi, và điều con có thể bỏ lỡ nếu mình cứ chờ thêm.

Nếu tính cả chặng đường nhiều năm, {m} nên hỏi thêm mức điều chỉnh học phí hằng năm và chính sách khi có hai con cùng học. {E} sẽ gửi bản tính đầy đủ bằng văn bản.”
Ưu đãi đang áp dụng: [Tư vấn viên bổ sung]

## 7. Câu chuyện có thật
${chuyen(d, c)}

“${c.p} {E} kể vì thấy ở đó có điều gần với {con}.”
${c2 ? `\n**Thêm một chuyện ngắn.** ${ngan(c2)}\n` : ''}
Tên học sinh đã được bỏ ra. Chỉ nhắc tên khi gia đình đó đã đồng ý.

## 8. Lời mời
“{E} không mời {m} quyết định ngay hôm nay. {E} mời {con} đến ${ct === 'chương trình phù hợp' ? 'trường' : 'học thử ' + ct} một buổi.

Sau buổi đó, {m} có ba thứ trong tay: cảm nhận thật của con, nhận xét riêng của giáo viên, và một lộ trình viết cho {con}. Nếu thấy hợp, mình đi tiếp bước đánh giá đầu vào. Nếu chưa hợp, {e} vẫn vui vì gia đình đã hiểu con thêm một chút.

{E} cam kết đi cùng nhà mình từ buổi đầu cho đến khi con quen lớp, và trả lời mọi câu hỏi, kể cả câu khó.

Điều gì {m} còn vướng trước khi mình chọn ngày ạ?”
(Nghe và trả lời hết.)
“Vậy {e} giữ chỗ cho {con} sáng thứ Bảy hay chiều thứ Bảy này ạ?” [Tư vấn viên xác nhận lịch]`; };

/* ---------- [8] Kể chuyện ---------- */
T.ke = d => { const Z = goc(d), x = Z.cs[d.v % 2], q = d.LL[0]; return `## Câu chuyện (STAR)
${chuyen(d, x)}

## Thông điệp và ứng dụng (SPA)
**P, thông điệp.** ${x.p}

**A, áp dụng cho gia đình này.** “{E} kể {m} nghe vì {con} cũng có điều gần giống: {m} đang lo về ${low(q.t)}. ${Z.pod[0].d}

{M} đã đi tìm hiểu kỹ như vậy là {con} may mắn lắm ạ. Mình chưa cần quyết gì, chỉ cần cho {con} đến trường một buổi để con tự cảm nhận. Sáng hay chiều thứ Bảy này thì tiện cho nhà mình hơn ạ?”

## Chọn người kể
- **Tư vấn viên tự kể:** dùng nguyên bài trên, bắt đầu bằng “{E} nhớ một bạn…”.
- **Phụ huynh đang có con học ở Dewey kể:** chỉ nhờ người trong cuộc kể chuyện của chính họ. Dùng công cụ Phỏng vấn lấy câu chuyện để ghi lại.
- **Phụ huynh trường ngoài kể:** kể với vai người đi tham quan, ví dụ “Hôm mình ghé Dewey, mình thấy các bạn…”. Không nói con mình đang học ở đây.

## Cách kể với ${Z.ch.ten}
${Z.ch.cach}

Câu chuyện lấy từ tài liệu của trường, tên học sinh đã được bỏ ra. Muốn nhắc tên, cần gia đình đó đồng ý. Bấm “Cách viết khác” để đổi câu chuyện.`; };

/* ---------- [9] Xử lý từ chối ---------- */
const TC = [
[/h[ọo]c ph[íi]|gi[áa]|đắt|dat qua|cao qu[áa]|ti[ềe]n|chi ph[íi]/i, 'Học phí'],
[/v[ợo]|ch[ồo]ng|gia đ[ìi]nh|b[àa]n l[ạa]i|suy ngh[ĩi]|nghĩ thêm/i, { t: 'Để về bàn lại', sau: 'Phần lớn không phải từ chối. Ba mẹ chưa đủ chắc để nói lại cho người kia, hoặc người kia mới là người quyết.', hoi: 'Khi về nói lại, ba điều nào {m} sẽ kể đầu tiên ạ?', hoi2: 'Anh chị ở nhà thường quan tâm nhất đến điều gì khi chọn trường cho {con} ạ?', tra: '{E} gửi {m} một trang tóm tắt để dễ nói lại. Tốt nhất là cả hai cùng đến, mỗi người tự hỏi điều mình cần. {E} sắp xếp để nhà mình gặp thẳng thầy cô.' }],
[/[ôo]ng b[àa]/i, { t: 'Ông bà chưa đồng ý', sau: 'Ông bà thương cháu, quen với trường truyền thống và sợ cháu học nhẹ hoặc ốm mệt.', hoi: 'Ông bà lo nhất chuyện nào của cháu ạ: ăn uống, an toàn hay kiến thức?', hoi2: 'Nếu ông bà được tự nhìn lớp học và bếp ăn, {m} nghĩ ông bà sẽ hỏi gì đầu tiên ạ?', tra: '{E} mời cả ông bà đến trường cuối tuần. Ông bà xem bữa trưa của cháu, xem cách thầy cô nói chuyện với học sinh, rồi cả nhà bàn với nhau sẽ dễ hơn.' }],
[/kh[ôo]ng mu[ốo]n (chuy[ểe]n|đ[ổo]i)|b[ạa]n c[ũu]|kh[ôo]ng ch[ịi]u|kh[ôo]ng đ[ồo]ng [ýy]/i, { t: 'Con không muốn chuyển trường', sau: 'Con sợ mất bạn, sợ không theo kịp. Ba mẹ sợ mình ép con.', hoi: 'Ở trường cũ, điều gì làm {con} gắn bó nhất ạ?', hoi2: 'Giữa ba mẹ quyết thay con và để con thử rồi tự nói, {m} thấy cách nào hợp với {con} hơn ạ?', tra: 'Mình đừng nói với con là đi xem trường mới. Mình chỉ rủ con đến làm thử một dự án đúng thứ con thích. Con có bạn đồng hành trong buổi đó, chơi xong con tự kể cảm nhận.' }],
[/xa|đ[ưu]a đ[óo]n/i, 'Đường đi học xa'],
[/tr[ưu][ờo]ng kh[áa]c|tham kh[ảa]o|so s[áa]nh|t[ìi]m hi[ểe]u th[êe]m|th[êe]m t[àa]i li[ệe]u/i, { t: 'Muốn xem thêm trường khác', sau: 'Ba mẹ chưa thấy rõ điểm khác biệt, cần một chỗ dựa để so.', hoi: 'Tiêu chí nào là quan trọng nhất với {m} khi đi xem các trường ạ?', hoi2: 'Với tiêu chí đó, {m} thấy Dewey đã trả lời được bao nhiêu phần ạ?', tra: '{E} gửi {m} năm câu nên hỏi ở mọi trường, để mình so cho công bằng. {M} đi xem xong, {e} xin gọi lại để nghe cảm nhận.' }],
[/ch[ưu]a v[ộo]i|khi n[àa]o|đ[ểe] sau|sau t[ếe]t|t[ừu] t[ừu]/i, { t: 'Chưa vội', sau: 'Ba mẹ sợ bị giục, muốn giữ quyền quyết định.', hoi: 'Khi nào thì gia đình muốn chọn xong để {con} có thời gian chuẩn bị ạ?', hoi2: 'Từ giờ đến lúc đó, {m} muốn biết thêm điều gì nhất ạ?', tra: 'Mình chưa cần quyết gì cả. Đến sớm một buổi để biết {con} đang ở đâu, cần chuẩn bị gì, thì sau này quyết sẽ nhẹ hơn.' }],
[/nh[ẹe]|m[ấa]t g[ốo]c|to[áa]n|v[ăa]n|ti[ếe]ng vi[ệe]t/i, 'Kiến thức nền yếu đi'],
[/nh[áa]t|theo (k[ịi]p|đ[ưu][ợo]c)|th[íi]ch nghi/i, 'Con khó thích nghi'],
[/gi[áa]o vi[êe]n|th[ầa]y c[ôo]/i, 'Chất lượng giáo viên'],
[/tin|hi[ệe]u qu[ảa]|đ[ầa]u ra/i, 'Đầu ra chưa rõ']];
T.tuchoi = d => { const Z = goc(d), x0 = d.extra.split('\n')[0].trim(), hop = x0 && TC.find(t => t[0].test(x0)), b = hop ? hop[1] : null;
 let x; if (b && typeof b === 'object') x = b; else { const t = b || (x0 ? null : d.LL[0].t), l = t ? { t, ...(LO[t] || d.LL[0]) } : { t: 'Điều ba mẹ vừa nói', sau: 'Chưa rõ nguyên nhân thật. Hãy hỏi thêm trước khi trả lời.', hoi: '{M} kể thêm giúp {e} điều gì làm {m} nghĩ vậy ạ?', tra: '{E} ghi lại điều này và hỏi đúng người phụ trách để trả lời {m} trong hôm nay. [Tư vấn viên bổ sung câu trả lời]' }; x = { ...l, tra: l.tra.replace(/^Dạ, [^.]*\. /, ''), hoi2: t === 'Học phí' ? '{M} đang so với khả năng của gia đình, hay chưa thấy giá trị xứng với số tiền ạ?' : 'Nếu chuyện này được giải quyết, {m} thấy {con} hợp với điều gì nhất ở Dewey ạ?' }; }
 const cau = x0 || d.f(x.cau || LO['Học phí'].cau), p = Z.all.find(a => a.k.includes(x.t) && a.key !== 'xe') || Z.pod[0], c = Z.cs[0]; return `${x0 ? '' : 'Đang dùng nỗi lo đầu tiên trong Hồ sơ. Gõ đúng câu ba mẹ đã nói vào ô ở trên để có kịch bản riêng.\n\n'}## Ba mẹ nói
“${/[.?!]$/.test(cau) ? cau : cau + '.'}”

## L. Lắng nghe điều phía sau
${x.sau}
(Để ba mẹ nói hết, không ngắt lời. Đếm thầm hai giây rồi mới trả lời.)

## A. Đồng cảm
“Dạ, {e} hiểu cảm giác của {m} ạ. Nhiều ba mẹ ở Dewey lúc đầu cũng nghĩ đúng như vậy. Sau khi cho con đến trường một buổi, họ mới thấy rõ điều gì hợp, điều gì chưa hợp với con mình.”

## E. Khám phá
**Hỏi cho rõ:** “${x.hoi}”
**Hỏi thêm:** “${x.hoi2}”
**Khoanh lại:** “Ngoài chuyện này, {m} còn điều gì băn khoăn nữa không ạ? Nếu mình giải quyết được chuyện này, {m} có muốn cho {con} học thử không ạ?”
**Để ba mẹ tự nghĩ cách:** “Theo {m}, trường nên làm thế nào thì nhà mình thấy yên tâm nhất ạ?”

## R. Phản hồi và chốt
“${x.tra}

Điều {con} nhận được mới là điều đáng nói ạ. ${p.d}

{E} nhớ ${low(c.ai)}. ${c.r}

{M} hỏi kỹ như vậy là vì {con}, và {e} tin {m} sẽ chọn đúng. Mình cho con một buổi học thử để con tự trả lời nhé. Sáng hay chiều thứ Bảy này thì tiện hơn ạ?” [Tư vấn viên xác nhận lịch]

## Nếu ba mẹ vẫn chưa đồng ý
“Dạ không sao ạ. {E} xin phép gọi lại {m} vào [ngày, giờ cụ thể], và gửi trước đúng thông tin {m} cần.”`; };

/* ---------- [10] POD cạnh tranh đối đầu ---------- */
T.podct = d => { const Z = goc(d); return `## Ba mẹ cần gì ở cấp ${Z.cap.ten}
- **Tâm lý chung:** ${Z.cap.tam}.
- **Gia đình này mong:** ${d.MO.map(x => low(x.loi)).join('; ')}.
- **Vì sao chọn ${Z.dt.goi}:** ${Z.dt.manh}.

## Điều ba mẹ còn quan ngại ở nơi đó
- ${up(Z.dt.lo)}.
${Z.cap.dau.map(x => '- ' + x + '.').join('\n')}
Đây là điều hay gặp, chưa chắc đúng với gia đình này. Hãy hỏi, đừng khẳng định.

## So sánh trực diện
${soSanh(d, Z)}
${Z.dt.vin ? `\n**Câu cần nói đủ:** “${VIN}”\n` : ''}
**Nói sao cho tinh tế:** “${Z.dt.nang}”

## Câu định vị
**${SLOG[d.sch] || SLOG.gen}**

## 3 điểm khác biệt và 3 lý do để tin
| Điểm khác biệt | ${Z.noi} | ${up(Z.dt.ten)} | Lý do để tin |
|---|---|---|---|
| 1. Khung chương trình gốc | ${khungD(d)} | ${Z.dt.khung} | Mount Vernon School thuộc top 10 trường đổi mới sáng tạo tại Mỹ năm 2017 |
${Z.pod.filter(x => x.key !== 'khung').concat(Z.all.filter(a => !Z.pod.includes(a) && a.key !== 'khung' && a.key !== 'gia' && a.key !== 'xe')).slice(0, 2).map((x, i) => `| ${i + 2}. ${x.n} | ${x.d} | [cần hỏi] | ${x.r} |`).join('\n')}

## Thành tích dùng kèm
91% học sinh đạt SAT từ 1400; 44% đạt 5/5 ở các môn AP; trúng tuyển ở 16 quốc gia; 253,5 tỷ đồng học bổng và hỗ trợ tài chính (website trường, 12/2026).
${luuDt(Z)}`; };

/* [11] Chiến dịch 21 ngày nằm ở chien-dich.js */

/* ---------- [12] Ý tưởng lấy QL ---------- */
T.ql = d => { const Z = goc(d), L = d.extra.split('\n').map(x => x.trim()).filter(Boolean), n = s => hoa(d.f(s).replaceAll(d.x.con, 'con').replaceAll(d.x.Con, 'Con')), p = Z.pod, ct = d.chon || 'chương trình của trường', K = [['Con hiểu, hay con chỉ nhớ?', '“Con thuộc bài. Nhưng con có hiểu không?”', R.P.tuduy, 'Booth “Thử thách 5 phút Tư duy thiết kế” ở sảnh chung cư', 'Con nhận một vấn đề nhỏ, làm ra sản phẩm trong 5 phút, ba mẹ đứng xem'], ['Tiếng Anh là công cụ', '“Con học tiếng Anh tám năm. Hôm qua có người hỏi đường, con quay sang nhìn mẹ.”', p.find(x => /Anh|IB|Journey/.test(x.n)) || Z.all.find(x => x.k.includes('Tiếng Anh vững')) || p[1], 'Góc “Kể một điều con thích” với thầy cô nước ngoài', 'Con trò chuyện 3 phút, ba mẹ nhận nhận xét ngắn viết tay'], ['Mười năm nữa, con là ai?', '“Ba mẹ mong con là ai, mười năm nữa?”', Z.all.find(x => x.k.includes('Hướng nghiệp sớm')) || p[2], 'Hội thảo cùng ngân hàng hoặc công ty đối tác', 'Ba mẹ nghe chuyện chuẩn bị tài chính cho con, con làm thử một nghề trong 30 phút']]; return `## Đầu bài
- **Khách hàng mục tiêu:** ${doiTuong(d)}, ${Z.cap.tam}.
- **Kênh đang dùng:** ${L[0] || '[nhập ở ô trên, dòng 1]'}
- **Điểm nghẽn:** ${L[1] || '[nhập ở ô trên, dòng 2]'}
- **Nguồn lực sẵn có:** ${L[2] || '[nhập ở ô trên, dòng 3]'}
- **Chương trình quảng bá:** ${ct}, ${Z.noi}

## A. Truyền thông rộng (ATL)
| Concept | Kênh | 3 giây đầu | Nội dung chính | Lời kêu gọi |
|---|---|---|---|---|
| 1. ${K[0][0]} | Video ngắn, Facebook, màn hình thang máy | ${K[0][1]} | ${n(K[0][2].d)} | Nhận bộ câu hỏi “Con hiểu hay con nhớ” |
| 2. ${K[1][0]} | Video ngắn, YouTube, rạp chiếu phim | ${K[1][1]} | ${n(K[1][2].d)} | Đăng ký một buổi trò chuyện với thầy cô |
| 3. ${K[2][0]} | Báo giáo dục, podcast cho ba mẹ | ${K[2][1]} | ${n(K[2][2].d)} | Đặt lịch tư vấn riêng với chuyên gia |

## B. Hoạt động trực tiếp (BTL)
| Concept | Hoạt động | Diễn ra thế nào | Lấy thông tin bằng cách nào |
|---|---|---|---|
${K.map((k, i) => `| ${i + 1}. ${k[0]} | ${k[3]} | ${k[4]} | ${['Gửi ảnh sản phẩm của con qua Zalo', 'Gửi bản nhận xét của thầy cô', 'Gửi tài liệu sau hội thảo'][i]} |`).join('\n')}

## Gỡ điểm nghẽn
${/gi[áa]|h[ỏo]i ph[íi]|im l[ặa]ng/i.test(L[1] || '') ? '- Khách hỏi giá rồi im lặng: đừng gửi bảng giá một mình. Gửi mức tổng một năm, kèm một câu hỏi về con: “{Con} đang học lớp mấy và {m} mong con thay đổi điều gì nhất ạ?”\n- Sau 24 giờ, gửi một câu chuyện ngắn gần với hoàn cảnh của họ, không nhắc lại giá.' : /nh[ấa]c m[áa]y|kh[ôo]ng nghe/i.test(L[1] || '') ? '- Khách để lại số mà không nghe máy: nhắn Zalo trước khi gọi 1 đến 2 tiếng, nói rõ ai gọi và gọi vì điều gì.\n- Gọi hai khung giờ khác nhau trong hai ngày, rồi chuyển sang chăm sóc bằng tin nhắn.' : '- Hỏi lại: khách dừng ở bước nào, để thông tin, nghe máy hay đến trường? Mỗi bước cần một cách gỡ khác nhau.\n- Với mỗi bước, thử một thay đổi nhỏ trong một tuần rồi so số liệu.'}

## Hai tuần đầu làm gì
| Tuần | Việc | Người phụ trách | Mục tiêu |
|---|---|---|---|
| 1 | Chọn một concept, quay video, xin lịch đặt booth | [tên] | [số] |
| 2 | Chạy video và booth cùng lúc, gọi lại trong 24 giờ | [tên] | [số] |

Chọn một concept và một chương trình trước. Làm tốt rồi mới mở rộng.`; };
})();
