/* Chiến dịch 21 ngày làm ấm Lead nguội, theo file “Câu lệnh AI cho chiến dịch marketing tạo leads”.
   Đổi theo cấp học, nỗi lo và trường đang chọn. Nội dung đăng công khai, không nhắc tên gia đình trong Hồ sơ. */
(() => {
const { T, LO, MONG, up, low } = MauSan, R = window.TRUONG;
/* Mỗi cấp học một chiến dịch */
const CD = [null,
{ g: 1, khoi: 'chuẩn bị vào lớp 1 và đang học tiểu học', ten: 'Lần đầu con tự làm', loi: 'Con không cần giỏi sớm. Con cần được bắt đầu đúng cách.', tv: 'Lần gần nhất con tự làm một việc mà ba mẹ không nhắc là khi nào?', sk: 'Một ngày làm học sinh Dewey',
  dau: 'Con đọc chữ sớm, làm toán nhanh. Nhưng khi đồ chơi hỏng, con đưa ngay cho ba mẹ và chờ.', lo: 'Con ngoan và làm đúng lời dặn, nhưng hiếm khi hỏi “vì sao”.', canh: 'bàn ăn, một bé loay hoay với hộp sữa', viec: 'làm một chiếc cầu giấy chịu được sức nặng của năm quyển sách',
  doc: 'Sổ tay “12 việc con nên tự làm trước khi vào lớp 1”', quiz: 'Con đã sẵn sàng cho một ngôi trường mới?', hoi: ['Con tự soạn đồ dùng cho ngày mai', 'Con kể lại được một chuyện ở lớp theo thứ tự', 'Khi không làm được, con thử thêm một cách khác', 'Con hỏi “vì sao” ít nhất một lần mỗi ngày', 'Con biết nói khi buồn hoặc giận', 'Con chào và bắt chuyện với bạn mới'] },
{ g: 6, khoi: 'chuẩn bị vào lớp 6 và đang học cấp hai', ten: 'Con có điều muốn nói', loi: 'Điểm số cho biết con nhớ gì. Điều con dám nói cho biết con là ai.', tv: 'Lần gần nhất con nói “con nghĩ khác ba mẹ” là khi nào, và mình đã trả lời thế nào?', sk: 'Xưởng sáng tạo Tư duy thiết kế',
  dau: 'Con đạt điểm 10 tiếng Anh. Nhưng khi có người nước ngoài hỏi đường, con quay sang nhìn mẹ.', lo: 'Con ít kể chuyện hơn, trả lời “bình thường” cho mọi câu hỏi.', canh: 'ghế sau ô tô, một bạn nhỏ nhìn ra cửa sổ', viec: 'tìm một vấn đề ở khu mình sống, phỏng vấn ba người, rồi trình bày giải pháp bằng tiếng Anh',
  doc: 'Cẩm nang “Lớp 6: 10 câu hỏi nên hỏi trước khi chọn trường”', quiz: 'Độ sẵn sàng thế kỷ 21 của con', hoi: ['Con tự lên kế hoạch cho một bài tập kéo dài nhiều ngày', 'Con dám nói ý kiến khác với bạn bè', 'Con dùng tiếng Anh để tìm một thông tin mình cần', 'Con tìm cách khác khi cách đầu tiên không thành công', 'Con biết chia việc khi làm nhóm', 'Con kể với ba mẹ cả chuyện chưa vui'] },
{ g: 10, khoi: 'chuẩn bị vào lớp 10 và đang học cấp ba', ten: 'Mười năm nữa, con là ai?', loi: 'Bảng điểm đẹp mở được cánh cửa đầu tiên. Những cánh cửa sau, con phải tự mở.', tv: 'Nếu mười năm nữa công việc ba mẹ đang nhắm cho con không còn, con sẽ dựa vào điều gì?', sk: 'Bản đồ mười năm của con',
  dau: 'Con học đến 11 giờ đêm. Hỏi con thích ngành gì, con trả lời: “Con cũng không biết.”', lo: 'Con chăm, điểm tốt, nhưng hồ sơ của con giống hàng nghìn bạn khác.', canh: 'bàn học lúc 11 giờ đêm, đèn vàng, một chồng đề thi', viec: 'chọn một vấn đề thật, làm thử giải pháp và bảo vệ ý tưởng trước thầy cô',
  doc: 'Lộ trình “Ba năm chuẩn bị hồ sơ đại học, từng học kỳ một”', quiz: 'Con đã hiểu mình đến đâu trước khi chọn ngành?', hoi: ['Con kể được ba việc mình làm tốt, có ví dụ', 'Con đã thử một việc gần với ngành mình thích', 'Con tự tìm hiểu về một trường hoặc một ngành', 'Con viết được một trang về bản thân', 'Con trình bày một ý tưởng bằng tiếng Anh trong ba phút', 'Con biết nghỉ ngơi trước khi quá mệt'] }];
/* Mỗi nỗi lo: cảnh khuấy động, câu tự vấn, góc nhìn mới */
const NL = {
'Học phí': ['Nhiều gia đình cộng lại mới giật mình: lớp tiếng Anh, lớp kỹ năng, lớp phụ đạo, xăng xe buổi tối. Con học nhiều hơn mà cả nhà gặp nhau ít hơn.', 'Mình đang trả tiền cho nhiều lớp học hơn, hay cho nhiều điều con thật sự học được hơn?', 'Đừng chỉ hỏi học phí bao nhiêu. Hãy hỏi con nhận được gì trong một ngày ở trường.'],
'Kiến thức nền yếu đi': ['Con làm đúng cả trang bài tập. Đổi một con số trong đề, con bỏ trống.', 'Con đang hiểu, hay con đang nhớ cách làm?', 'Nền chắc không nằm ở số bài đã làm. Nền chắc là khi con giải thích lại được cho người khác.'],
'Con khó thích nghi': ['Ngày đầu ở nơi mới, con nắm chặt quai cặp và nói “con ổn”. Chỉ ba mẹ biết là con chưa ổn.', 'Mình đang bảo vệ con khỏi thay đổi, hay đang giúp con quen với thay đổi?', 'Một bạn nhút nhát không cần bị thay đổi. Bạn ấy cần một nơi đủ an toàn để tự bước ra.'],
'Đường đi học xa': ['Sáu giờ sáng, con ăn vội miếng bánh trên xe. Nhiều năm như vậy là cả một tuổi thơ.', 'Mình đang chọn trường gần nhà, hay trường mà con muốn thức dậy để đến?', 'Quãng đường chỉ là một nửa câu chuyện. Nửa còn lại là con làm gì trong tám tiếng ở trường.'],
'Chất lượng giáo viên': ['Mười năm sau, con sẽ quên phần lớn bài học. Con sẽ không quên người đã tin mình, hoặc người đã làm mình sợ giơ tay.', 'Ba mẹ biết tên người hiểu con nhất ở trường không?', 'Khi đi xem trường, hãy nhìn thầy cô làm gì khi một bạn trả lời sai.'],
'Đầu ra chưa rõ': ['Trường nào cũng có bảng vàng. Nhưng con mình sẽ ở đâu trên con đường đó?', 'Mình đang chọn một bảng thành tích, hay một lộ trình cho chính con?', 'Đầu ra không bắt đầu ở lớp 12. Nó bắt đầu từ ngày con biết mình thích gì.'],
'Áp lực học': ['Con đạt điểm cao và thở dài. Ba mẹ khen, con hỏi lại: “Lần sau có phải cao hơn không?”', 'Chúng ta đang đồng hành, hay đang áp đặt định hướng lên con?', 'Con không cần học ít đi. Con cần thấy việc học có ý nghĩa với mình.'] };
/* Hai nỗi lo này để sau, vì chiến dịch không mở đầu bằng tiền và quãng đường */
const SAU = ['Học phí', 'Đường đi học xa'];
const NL0 = t => [`Nhiều ba mẹ kể với chúng tôi cùng một điều: ${low(t)}. Ít ai nói ra, vì nghĩ chỉ nhà mình như vậy.`, 'Mình đã thử hỏi con nghĩ gì về chuyện này chưa?', 'Câu trả lời tốt thường bắt đầu từ việc nghe con nói hết.'];

T.c21 = d => {
 const Z = T.goc(d), L = d.extra.split('\n').map(x => x.trim()).filter(Boolean), t0 = L[0] || '', so = +(t0.match(/\d+/) || [0])[0];
 const g = so >= 1 && so <= 12 ? so : /ti[ểe]u h[ọo]c|c[ấa]p 1/i.test(t0) ? 1 : /thcs|c[ấa]p 2/i.test(t0) ? 6 : /thpt|c[ấa]p 3/i.test(t0) ? 10 : d.g, C = CD[g > 9 ? 3 : g > 5 ? 2 : 1], mau = !g;
 const ds = [...(L[1] ? [L[1]] : []), ...d.loThat.filter(x => !SAU.includes(x)), ...d.loThat.filter(x => SAU.includes(x)), 'Kiến thức nền yếu đi', 'Áp lực học', 'Con khó thích nghi'].filter((x, i, a) => a.indexOf(x) === i), [A, B] = [NL[ds[0]] || NL0(ds[0]), NL[ds[1]] || NL0(ds[1])];
 const n = s => up(d.f(s.replace(/\{M\}/g, 'Ba mẹ').replace(/\{m\}/g, 'ba mẹ').replace(/\{Con\}/g, 'Con').replace(/\{con\}/g, 'con').replace(/\{E\}/g, 'Chúng tôi').replace(/\{e\}/g, 'chúng tôi')).trim());
 const lop = g ? 'lớp ' + g : 'lớp 1', sk = (d.p.sk || '').trim() || C.sk, [p1, p2, p3] = Z.pod, c = Z.cs[0], noi = Z.noi, ct = d.chon || Z.s.ct.join(' và '), dc = d.co ? d.dc : '[địa chỉ cơ sở]', tag = '#TheDeweySchools #HocQuaTraiNghiem', chuyen = `${up(c.ai)}${c.cs ? ', Dewey ' + c.cs : ''}. ${c.s} ${c.a} ${c.r}`;
 return `**Phân khúc:** ba mẹ có con sắp vào ${lop}${mau ? ' (Hồ sơ chưa có lớp của con, app chọn mẫu lớp 1)' : ''}${d.co ? ', khu vực ' + d.p.coso : ''}. **Nỗi đau cốt lõi:** ${low(ds[0])}; ${low(ds[1])}. **Chương trình:** ${ct}, ${noi}.
Trong 14 ngày đầu chưa nói đến học phí và cơ sở vật chất.

# 1. Tên chiến dịch và thông điệp chủ đạo
**Tên chiến dịch: ${C.ten}**
**Thông điệp cốt lõi:** ${C.loi}
**Câu tự vấn xuyên suốt:** ${C.tv}

| Bước tâm lý | Ba mẹ nghĩ gì | Chiến dịch nói gì |
|---|---|---|
| Khuấy động | “Đúng là con mình cũng vậy.” | ${A[0]} |
| Tự vấn | “Mình có đang bỏ lỡ điều gì không?” | ${A[1]} |
| Giải pháp | “Có nơi làm khác đi sao?” | ${A[2]} Ở ${noi}: ${p1.n}. |

# 2. Chuỗi điểm chạm từ online đến trường
## Online: Lead mới và Lead nguội
| Điểm chạm | Mục tiêu tâm lý | Tên công cụ | Tài liệu đi kèm |
|---|---|---|---|
| Quảng cáo video, Facebook, TikTok, YouTube | Giật mình, thấy con mình trong đó | “${C.dau.split('. ')[0]}” | Video dọc 45 giây, 2 mẫu poster |
| Bài trắc nghiệm | Tự nhìn lại con, không bị chấm điểm | “${C.quiz}” | Trang trắc nghiệm 6 câu, trang kết quả có lời khuyên |
| Quà tặng | Có một thứ dùng được ngay | ${C.doc} | File PDF 8–12 trang, ảnh bìa, tin gửi kèm |
| Email và Zalo cho Lead nguội | Được nhớ đến, không bị bán hàng | “Lâu rồi mình chưa hỏi thăm con” | 2 mẫu ở mục 4, danh sách Lead chia theo lớp |
| Buổi trò chuyện trực tuyến | Được hỏi thẳng, được trả lời thật | “${A[1]}” | Slide ngắn, 10 câu hỏi gom từ bình luận |

**Nội dung bài trắc nghiệm “${C.quiz}”**
Mỗi câu chọn: thường xuyên (2 điểm), thỉnh thoảng (1 điểm), chưa (0 điểm).
${C.hoi.map((x, i) => `${i + 1}. ${x}.`).join('\n')}

- **9–12 điểm:** Con đang có nền tự chủ rất tốt. Điều con cần là thử thách lớn hơn.
- **5–8 điểm:** Con đã sẵn sàng ở vài mặt. Chọn một việc trong danh sách và để con tự làm trong hai tuần.
- **0–4 điểm:** Con đang cần thêm cơ hội, không phải thêm áp lực. Bắt đầu bằng một việc nhỏ mỗi ngày.

Ghi rõ ở cuối trang: bài này để ba mẹ hiểu con hơn, không phải bài đánh giá năng lực.

**Cần soạn xong trước ngày 8:** ${low(C.doc)}, trang trắc nghiệm và trang đăng ký.

## Tại trường: buổi “${sk}”
| Điểm chạm | Mục tiêu tâm lý | Tên gọi | Tài liệu cần có |
|---|---|---|---|
| Đón tiếp | Con thấy mình được mong đợi | “Chào con, hôm nay con dẫn đường” | Thẻ tên của con, bản đồ trải nghiệm |
| Con vào lớp | Con quên mất là mình đang thử | Thử thách: ${C.viec} | Bộ dụng cụ, phiếu quan sát của giáo viên |
| Ba mẹ nghe chuyên gia | Hiểu vì sao cách học này có tác dụng | “${A[2]}” | Standee lộ trình học, brochure ${ct} |
| Con trình bày | Ba mẹ nhìn thấy điều chưa từng thấy | “Con có ba phút” | Góc trưng bày, ảnh chụp lấy ngay |
| Gặp riêng 1:1 | Rõ bước tiếp theo | Bản đồ học tập của con | Mẫu nhận xét, bảng chi phí, phiếu hẹn |
| Ra về | Nhớ lâu | “Bản nháp đầu tiên của con” | Sản phẩm của con đựng trong hộp có logo |

# 3. Kế hoạch hành động và nội dung
# Giai đoạn 1. Khuấy động, ngày 1–7
| Ngày | Online | Lead nguội |
|---|---|---|
| 1 | Chạy video 1 trên TikTok, Facebook, YouTube | Lọc danh sách: chia theo lớp, bỏ số sai |
| 2 | Đăng bài post 1 | Gửi Email hoặc Zalo mẫu 1 cho nhóm đầu |
| 3 | Đăng poster, mở câu hỏi bình luận | Trả lời từng phản hồi trong ngày |
| 5 | Đăng bài post 2 | Gửi mẫu 1 cho nhóm còn lại |
| 6 | Trả lời bình luận bằng video ngắn của thầy cô | Gọi 5 phút cho người đã phản hồi |
| 7 | Tổng hợp nỗi lo được nhắc nhiều nhất | Ghi nhận ai đã mở tin, ai trả lời |

**Lời gọi cho Lead nguội:** “Dạ em chào anh chị, em là [Tên] ở ${noi}. Lâu rồi em mới gọi, em không gọi để mời đăng ký đâu ạ. Trường đang hỏi ba mẹ có con sắp vào ${lop} một câu: ${low(C.tv)} Anh chị nghĩ sao ạ?”

## Nội dung 1.1. Video “${C.dau.split('. ')[0]}”
- **Key concept:** cho ba mẹ thấy một khoảnh khắc quen thuộc mà trước giờ mình bỏ qua.
- **Storyboard:** cảnh 1, ${C.canh}. Cảnh 2, ba mẹ vô thức làm giúp con. Cảnh 3, màn hình tối, hiện câu hỏi. Cảnh 4, cùng tình huống đó, lần này ba mẹ dừng tay và chờ.
- **Outline:** tình huống quen; điều mình thường làm; câu hỏi tự vấn; mời bình luận chuyện của nhà mình.

## Nội dung 1.2. Bài viết “${A[1]}”
- **Key concept:** đặt lại câu hỏi, chưa đưa câu trả lời.
- **Khung cảnh:** ảnh tay con và tay ba mẹ trên cùng một trang vở, ánh sáng bàn học, không thấy mặt.
- **Outline:** ${low(A[0])} Vì sao chuyện này hay bị bỏ qua. Ba dấu hiệu để ba mẹ tự nhìn lại. Câu hỏi mở cho phần bình luận.

## Nội dung 1.3. Phỏng vấn nhanh “Con muốn nói với ba mẹ điều gì?”
- **Key concept:** để chính các con nói, người lớn chỉ nghe.
- **Cảnh quay:** nền trơn, máy ngang tầm mắt con, mỗi bạn một câu, giữ cả những lúc con im lặng.
- **Outline:** mở bằng câu trả lời bất ngờ nhất; ba đến bốn bạn trả lời; kết bằng ánh mắt một ba mẹ đang xem lại. Cần giấy đồng ý của gia đình từng bạn.

# Giai đoạn 2. Tự vấn và trao giải pháp, ngày 8–14
| Ngày | Online | Lead nguội |
|---|---|---|
| 8 | Mở trang đăng ký, chạy bài trắc nghiệm | Gửi mẫu 2 kèm đường dẫn trắc nghiệm |
| 9 | Đăng bài post 3 | Gọi theo SPIN cho người đã làm trắc nghiệm |
| 10 | Đăng video dự án học tập | Gửi kết quả kèm một lời khuyên riêng |
| 12 | Buổi trò chuyện trực tuyến 45 phút | Mời người còn phân vân vào nghe |
| 13 | Đăng bài post 4 | Gửi ${low(C.doc.split('“')[0])}cho người đã đăng ký |
| 14 | Mở đăng ký buổi “${sk}” | Giữ chỗ cho người đã trò chuyện |

**Cách mở cổng đăng ký:** làm xong trắc nghiệm thì xem kết quả ngay, để lại số Zalo thì nhận thêm quà tặng. Người nhận quà được mời đến trường sau hai ngày.

## Nội dung 2.1. Bài trắc nghiệm “${C.quiz}”
- **Key concept:** ba mẹ tự trả lời, tự nhận ra.
- **Khung cảnh:** màn hình điện thoại, mỗi lần một câu, nền xanh navy, chữ trắng.
- **Outline:** lời mở một câu; 6 câu hỏi; kết quả theo ba mức; một việc nên thử tối nay; lời mời nhận quà.

## Nội dung 2.2. Video “Một dự án, từ bản nháp đến lời nói”
- **Key concept:** cho xem quá trình, không khoe kết quả.
- **Storyboard:** bản nháp bị gạch xoá; nhóm tranh luận; thử lần một chưa được; thầy cô hỏi “con định làm gì tiếp?”; con trình bày bằng tiếng Anh; khán giả nhỏ vỗ tay.
- **Outline:** vấn đề các con chọn; điều chưa thành; điều các con đổi; câu nói thật của một bạn; lời mời đến xem.

## Nội dung 2.3. Câu chuyện “${c.p}”
- **Key concept:** một gia đình có nỗi lo giống mình đã đi qua thế nào.
- **Khung cảnh:** ảnh hoạt động của lớp, không lộ mặt nhân vật.
- **Outline:** ${chuyen} Bài học: ${low(c.p)} Câu hỏi cho ba mẹ đang đọc.

# Giai đoạn 3. Trải nghiệm và chuyển đổi, ngày 15–21
| Ngày | Việc |
|---|---|
| 15 | Gửi thư mời riêng, có tên con |
| 17 | Gọi xác nhận, hỏi con thích gì để chuẩn bị hoạt động |
| 18 | Gửi thử thách nhỏ cho con làm ở nhà |
| 20 | Nhắc giờ, chỗ gửi xe, tên người đón |
| 21 | Buổi “${sk}” |
| Trong 24 giờ sau | Gửi ảnh, nhận xét của giáo viên và lời mời học thử |

**Quy trình trong buổi, 120 phút**
| Thời gian | Con | Ba mẹ |
|---|---|---|
| 0–15 phút | Nhận thẻ tên, chọn nhóm | Uống trà, viết một điều mong cho con |
| 15–60 phút | ${up(C.viec)} | Tham quan 40 phút, nghe thầy cô chia sẻ |
| 60–80 phút | Trình bày sản phẩm | Ngồi hàng ghế đầu |
| 80–110 phút | Chơi, vẽ, đọc sách | Trao đổi 1:1, nghe nguyện vọng của con do giáo viên ghi lại |
| 110–120 phút | Nhận hộp sản phẩm | Chọn bước tiếp theo |

**SPIN cho đội tuyển sinh sau buổi trải nghiệm**
- **S:** “Hôm nay, điều gì ở con làm anh chị bất ngờ nhất ạ?”
- **P:** “Ở trường hiện tại, con có thường được làm như vậy không ạ? Điều gì khiến việc đó khó ạ?”
- **I:** “Nếu một, hai năm nữa con vẫn ít có dịp như hôm nay, anh chị lo điều gì nhất ạ?”
- **N:** “Nếu con được học theo cách này mỗi ngày, anh chị có muốn cho con học thử không ạ?”

**Lời chốt:** “Em giữ cho con một buổi học thử. Sáng hay chiều thứ Bảy thì hợp với nhà mình hơn ạ?”
**Ưu đãi đăng ký sớm và học bổng:** [chính sách, hạn đăng ký, số suất thật]. Chỉ nói “giới hạn” khi con số là thật.

## Nội dung 3.1. Thư mời “Con có một chỗ ở đây, ngày [ngày]”
- **Key concept:** mời con trước, mời ba mẹ sau.
- **Khung cảnh:** tấm thẻ viết tay có tên con đặt trên bàn học.
- **Outline:** lời gọi tên con; việc con sẽ làm; điều ba mẹ sẽ thấy; giờ, địa chỉ, người đón.

## Nội dung 3.2. Video hậu trường “Trước khi các con đến”
- **Key concept:** sự chăm chút nằm ở chi tiết nhỏ.
- **Storyboard:** thầy cô viết thẻ tên; xếp bàn; thử dụng cụ; đèn lớp bật lên; cửa mở.
- **Outline:** ai chuẩn bị, chuẩn bị gì, vì sao; kết bằng “Hẹn gặp con”.

## Nội dung 3.3. Album “Bản nháp đầu tiên của con”
- **Key concept:** khen quá trình, không so các con với nhau.
- **Khung cảnh:** cận tay, cận sản phẩm, một câu nói của con ở mỗi ảnh.
- **Outline:** một câu về buổi hôm đó; 6–8 ảnh; lời cảm ơn; lịch buổi tiếp theo. Chỉ đăng ảnh đã được gia đình đồng ý.

# 4. Bộ nội dung sẵn sàng để đăng
# Cho giai đoạn 1
**Headline 1:** ${C.dau}
**Headline 2:** ${A[1]}

## Bài post 1
**${C.dau}**

Chuyện nhỏ thôi, nên mình thường cho qua.

${A[0]}

Con không lười, cũng không kém. Có thể con đã quen với việc luôn có người lớn trả lời giúp. Trong khi thế giới con sắp bước vào lại cần người biết tự hỏi và tự thử, nhất là khi máy móc đã trả lời được gần hết những câu có sẵn đáp án.

${C.tv}

Kể cho chúng tôi nghe ở phần bình luận nhé. Mỗi câu chuyện đều được thầy cô đọc và trả lời.

${tag}

## Bài post 2
**${A[1]}**

${B[0]}

Ba mẹ nào cũng muốn điều tốt cho con. Chỉ là giữa công việc và lịch học, mình ít khi có lúc dừng lại để nhìn con thật lâu.

Tối nay, thử ba việc này:
1. Cất điện thoại 15 phút.
2. Hỏi con: “Hôm nay con tự làm được điều gì?”
3. Nghe hết, không sửa, không khuyên.

Rồi quay lại đây, nói cho chúng tôi biết con đã trả lời gì. Chúng tôi đang gom những câu trả lời ấy cho buổi trò chuyện cùng chuyên gia vào tuần tới.

${tag}

## Kịch bản video 45 giây, phỏng vấn nhanh
| Giây | Hình | Lời hoặc chữ |
|---|---|---|
| 0–3 | Cận mặt một bạn đang nghĩ | Chữ: “Con ước ba mẹ biết điều gì?” |
| 3–20 | Ba bạn lần lượt trả lời | [Để các con tự nói, không viết sẵn] |
| 20–32 | Ba mẹ xem lại đoạn phim, không lời | Chỉ có tiếng của các con |
| 32–40 | Một ba hoặc mẹ quay sang nhìn con | [Câu nói thật của ba mẹ] |
| 40–45 | Nền navy, logo | Chữ: “${C.ten}” |

**Câu hỏi gợi chuyện cho các con:** “Có điều gì con làm được mà ba mẹ chưa biết không?” “Khi nào con thấy mình lớn?”

## Brief poster 1
- **Hình:** ${C.canh}. Khoảng trống lớn phía trên để đặt chữ.
- **Chữ chính:** ${C.tv}
- **Chữ nhỏ:** ${C.ten} · ${noi}
- **Màu:** nền xanh navy, chữ trắng, một điểm nhấn vàng.
- **Khổ:** 4:5 cho Facebook, 9:16 cho story, A3 cho thang máy.
- **Tránh:** hình khóc, hình doạ nạt, ảnh có sẵn trên mạng.

# Cho giai đoạn 2
**Headline 3:** 6 câu hỏi, 2 phút: ${low(C.quiz).replace(/\?$/, '')}${/\?$/.test(C.quiz) ? '?' : ''}
**Headline 4:** ${B[2]}

## Bài post 3
**${C.quiz}**

Không chấm điểm. Không so với bạn nào. Chỉ 6 câu hỏi để ba mẹ nhìn con kỹ hơn một chút.

Ví dụ câu đầu tiên: “${C.hoi[0]}.” Thường xuyên, thỉnh thoảng hay chưa?

Làm xong, ba mẹ nhận ngay kết quả và một việc nhỏ để thử cùng con tối nay. Ai muốn đi xa hơn có thể nhận ${low(C.doc)}, thầy cô ở Dewey soạn riêng cho ba mẹ có con sắp vào ${lop}.

👉 Làm bài trắc nghiệm: [đường dẫn]

${tag}

## Bài post 4
**${B[2]}**

${A[2]}

Ở ${noi}, việc học bắt đầu từ một vấn đề thật. Các con tìm hiểu, làm thử, sửa, rồi đứng lên nói về điều mình đã làm.

${n(p1.d)}

Đọc thì dễ gật đầu. Nhìn con mình làm mới biết có hợp không. Vì vậy chúng tôi mời các con đến buổi “${sk}”: ${C.viec}.

Ngày [ngày, giờ] tại ${dc}. Có [số suất thật] chỗ để thầy cô kịp trò chuyện với từng gia đình.

👉 Giữ chỗ cho con: [đường dẫn]

${tag}

## Kịch bản video 60 giây, cận cảnh một dự án
| Giây | Hình | Lời hoặc chữ |
|---|---|---|
| 0–4 | Tay một bạn gạch bỏ bản vẽ | Chữ: “Bản nháp thứ ba.” |
| 4–16 | Nhóm tranh luận quanh bàn, bút màu, giấy dán | Tiếng thật của lớp học |
| 16–26 | Lần thử đầu bị đổ, cả nhóm cười | Thầy cô: “Con định làm gì tiếp?” |
| 26–40 | Con đứng trước lớp, trình bày bằng tiếng Anh | [Lời thật của con, có phụ đề] |
| 40–50 | Ba mẹ xem từ cuối lớp | Chữ: “${B[2]}” |
| 50–60 | Logo, ngày sự kiện, mã quét | “Mời con đến thử. ${noi}, [ngày].” |

## Brief poster 2
- **Hình:** một bạn đang trình bày, sản phẩm còn vết keo và vết sửa, bạn bè nhìn lên.
- **Chữ chính:** ${C.loi}
- **Chữ nhỏ:** ${sk} · [ngày] · ${noi}
- **Nút hoặc mã quét:** Giữ chỗ cho con
- **Màu:** nền sáng, tiêu đề navy, nút vàng.
- **Khổ:** 4:5, 9:16, standee 80 × 180 cm.

# Email và Zalo cho Lead nguội
## Mẫu 1, gửi ngày 2–5
**Tiêu đề:** Lâu rồi, trường chưa hỏi thăm con
**Nội dung:**
Kính gửi anh chị [Tên],

Trước đây anh chị từng tìm hiểu về Dewey cho con. Giờ chắc con đã lớn hơn nhiều.

Hôm nay chúng tôi không gửi thông tin tuyển sinh. Chúng tôi chỉ muốn gửi một câu hỏi, để anh chị nghĩ về con tối nay:

${C.tv}

Nếu có hai phút, anh chị kể cho chúng tôi nghe nhé. Thầy cô sẽ đọc và trả lời.

Trân trọng,
[Tên tư vấn viên] · ${noi}
**Nút:** Kể chuyện của con

**Bản Zalo ngắn:** Chào anh chị [Tên], ${noi} gửi anh chị một câu hỏi nhỏ về con: ${low(C.tv)} Anh chị nhắn lại vài chữ, thầy cô sẽ đọc ạ.

## Mẫu 2, gửi ngày 8–14
**Tiêu đề:** Kết quả của con, và một lời mời
**Nội dung:**
Kính gửi anh chị [Tên],

Tuần qua, nhiều ba mẹ đã kể cho chúng tôi nghe về con. Điều được nhắc nhiều là [nỗi lo xuất hiện nhiều nhất trong bình luận, ví dụ: ${low(ds[0])}].

Vì vậy thầy cô đã soạn bài “${C.quiz}”. Bài có 6 câu, làm trong hai phút, xong là có ngay một gợi ý để thử cùng con.

Và nếu anh chị muốn nhìn con trong một ngày học khác, mời cả nhà đến buổi “${sk}” ngày [ngày] tại ${noi}. Con sẽ ${C.viec}. Anh chị được nói chuyện riêng với thầy cô về con.

Trân trọng,
[Tên tư vấn viên] · ${noi} · 1900 3293
**Nút:** Làm trắc nghiệm và giữ chỗ

**Bản Zalo ngắn:** Chào anh chị [Tên], thầy cô ${noi} vừa soạn 6 câu hỏi giúp ba mẹ hiểu con trước khi vào ${lop}. Làm 2 phút, có kết quả ngay: [đường dẫn]. Ngày [ngày], mời con đến buổi “${sk}” ạ.

Tin Zalo ZNS cần được Zalo duyệt mẫu trước. Chỉ gửi cho người đã đồng ý nhận tin, có cách dừng nhận.

# Cấu trúc Landing Page
| Khối | Tiêu đề | Tiêu đề phụ | Nội dung |
|---|---|---|---|
| 1. Hero | ${C.ten} | ${C.loi} | Video 15 giây không tiếng, nút “Giữ chỗ cho con” |
| 2. Agitation | ${A[1]} | ${A[0]} | Ba tình huống quen, ba mẹ bấm chọn tình huống giống nhà mình |
| 3. Tự vấn | ${C.quiz} | 6 câu, 2 phút, có kết quả ngay | Bài trắc nghiệm |
| 4. Solution | Con học bằng cách tự làm | ${A[2]} | ${p1.n}; ${p2.n}; ${p3.n} |
| 5. Social Proof | Các bạn đi trước đã làm được gì | Số liệu từ website trường, 12/2026 | 91% đạt SAT từ 1400; trúng tuyển ở 16 quốc gia; 253,5 tỷ đồng học bổng và hỗ trợ tài chính; một câu chuyện đã được gia đình đồng ý |
| 6. Buổi trải nghiệm | ${sk} | Con làm, ba mẹ xem | Lịch từng phần, địa chỉ: ${dc} |
| 7. Form VIP | Giữ chỗ cho con | Thầy cô sẽ gọi để hỏi con thích gì | Tên ba mẹ, số Zalo, lớp của con, một điều con thích, khung giờ, ô đồng ý nhận tin |
| 8. Hỏi đáp | Ba mẹ hay hỏi | Trả lời ngắn, thật | Buổi này có mất phí không? [xác nhận]. Con nhút nhát có tham gia được không? Con được chọn đứng xem trước, khi nào muốn thì vào. |

# Theo dõi mỗi tuần
| Chỉ số | Tuần 1 | Tuần 2 | Tuần 3 |
|---|---|---|---|
| Lead nguội trả lời tin | [mục tiêu] | [mục tiêu] | [mục tiêu] |
| Người làm xong trắc nghiệm | | [mục tiêu] | [mục tiêu] |
| Đăng ký buổi trải nghiệm | | [mục tiêu] | [mục tiêu] |
| Đến trường và học thử | | | [mục tiêu] |

Ai không phản hồi ba lần thì dừng gửi.`; };
})();
