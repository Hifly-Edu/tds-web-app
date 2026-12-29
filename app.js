{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='tds-demo-v1';

/* ---------- Dữ liệu ---------- */
const STATS=[['253,5 tỷ','đồng học bổng và hỗ trợ tài chính'],['3.369','giải thưởng'],['16','quốc gia và vùng lãnh thổ học sinh trúng tuyển'],['16','cơ sở: 4 liên cấp, 12 mầm non'],['91%','học sinh đạt SAT từ 1400'],['50%','học sinh đạt SAT từ 1500'],['44%','học sinh đạt 5/5 ở các môn AP'],['43%','trúng tuyển đại học hàng đầu thế giới']];
const STEPS=[['ho-so','Hồ sơ phụ huynh','Ghi con học lớp mấy, ba mẹ mong gì, lo gì.'],['cong-cu','Kịch bản gọi huấn luyện','Hỏi mở, lắng nghe, để ba mẹ tự chọn bước tiếp.','goi'],['cong-cu','Trình bày & Chốt','Bài nói riêng cho gia đình này, kèm JSON cho Gamma.','chot'],['luyen-vai','Luyện vai','Tập trước với ba mẹ ảo và nhận điểm.']];
const CAMP=[['Tây Hồ Tây','Lô H3-LC, Khu đô thị Tây Hồ Tây, phường Xuân Đỉnh, Hà Nội'],['Cầu Giấy','Số 89 phố Khúc Thừa Dụ, phường Cầu Giấy, Hà Nội'],['Ocean Park','PT-01, Khu đô thị Ocean Park, Gia Lâm, Hà Nội'],['Hải Phòng','Đường 11, Khu đô thị Sao Đỏ, Anh Dũng 2, phường Hưng Đạo, Hải Phòng']];
/* tên, trả lời, gợi ý cho tư vấn viên, câu hỏi của ba mẹ, ảnh, vị trí cắt ảnh */
const POD=[
['Giáo dục trải nghiệm','Học sinh trưởng thành bằng con đường tự học, tự giáo dục.','Hỏi ba mẹ: “Lần gần nhất con tự tìm hiểu một điều gì đó là khi nào ạ?”','Học ở Dewey khác gì?','pod-trai-nghiem.jpg','0% 60%'],
['Mount Vernon School, Mỹ','Dewey liên kết đào tạo với Mount Vernon School, thuộc top 10 trường đổi mới sáng tạo tại Mỹ năm 2017.','Hợp với gia đình muốn con có Tú tài Mỹ mà vẫn ở gần ba mẹ.','Trường liên kết với ai?','pod-mount-vernon.jpg','50% 40%'],
['Kiểm định CIS','Ba cơ sở Hải Phòng, Cầu Giấy và Tây Hồ Tây đã đạt kiểm định của Hội đồng các Trường quốc tế trong năm 2026.','Ocean Park chưa có tên trong thông báo này, nên nói đúng tên cơ sở.','Trường có được kiểm định?','pod-cis.jpg','30% 50%'],
['Trường Quốc tế IB','Tây Hồ Tây được dạy IB MYP (lớp 6–10) và IB DP (lớp 11–12).','Hợp với gia đình nhắm đại học quốc tế, con quen học bằng tiếng Anh.','Trường có dạy IB không?','pod-ib.jpg','50% 40%'],
['Hội đồng Khoa học và Sư phạm','Hơn 45 chuyên gia trong và ngoài nước thiết kế chương trình, đào tạo giáo viên và dự giờ.','Dùng khi ba mẹ hỏi về chất lượng giáo viên.','Ai lo chất lượng dạy học?','pod-hoi-dong.jpg','45% 50%'],
['Tiếng Anh theo Common Core','Chương trình được chuyển giao từ Mount Vernon.','Nói rõ con học các môn bằng tiếng Anh, không chỉ học tiếng Anh.','Con học tiếng Anh thế nào?','pod-tieng-anh.jpg','50% 40%'],
['Hướng nghiệp theo từng em','Lộ trình sớm và rõ ràng để con chọn ngành, làm hồ sơ và ứng tuyển.','Hỏi thêm con thích gì, rồi mới nói về trường đại học.','Đầu ra thế nào?','pod-huong-nghiep.jpg','50% 45%'],
['Trường học Hạnh phúc','Hệ sinh thái well-being nhiều tầng, có tư vấn tâm lý học đường.','Dùng khi con vừa chuyển trường, nhút nhát hoặc từng áp lực.','Con có vui khi đến trường?','pod-hanh-phuc.jpg','72% 75%']];
const PROG=[['','Explore','Discover','Adventure','Journey','IB'],['Lớp','1–12','1–12','6–12','1–12','6–12'],['Tiếng Anh','35%','45%','95%','95%','80%'],['Tiết tiếng Anh mỗi tuần','12–14','16–18','25–38','28–38','32'],['Bằng','THPT Việt Nam','THPT Việt Nam','THPT Việt Nam và Tú tài Mỹ','Tú tài Mỹ','Tú tài IB'],['Mục tiêu đầu ra','IELTS 6.0+ đến 7.0+','IELTS 6.5+ đến 7.5+, SAT 1350+','IELTS 7.5+, SAT 1400+, AP','IELTS 7.5+, SAT 1400+, AP','Theo chuẩn IB'],['Cơ sở mở lớp','Cầu Giấy, Ocean Park, Hải Phòng','Ocean Park, Hải Phòng, Tây Hồ Tây','Hải Phòng, Tây Hồ Tây','Tây Hồ Tây','Tây Hồ Tây']];
const T='Tiểu học',C='THCS',P='THPT',mk=(a,l)=>[[T,a[0],l[0]],[C,a[1],l[1]],[P,a[2],l[2]]];
const L1=[15.725,19.425,19.425],L2=[15.725,18.5,22.2];
const FEES={'Cầu Giấy':{bus:[26,29],p:{Explore:{dev:10,bf:4.625,r:mk([92,104,116],L1)}}},
'Ocean Park':{bus:[26,29],p:{Explore:{dev:12,bf:4.625,r:mk([96.6,109.2,121.8],L1)},Discover:{dev:12,bf:4.625,r:mk([180,200.6,237],L1)}}},
'Hải Phòng':{bus:[22,28],p:{Explore:{dev:8.8,bf:4.625,r:mk([90,100,110],L2)},Discover:{dev:8.8,bf:4.625,r:mk([145,180,208],L2)},Adventure:{dev:8,bf:5.55,r:[['Lớp 6–8',268,22],['Lớp 9',318,22],['Lớp 10',342,22]]}}},
'Tây Hồ Tây':{bus:[26,29],p:{Discover:{dev:20,bf:4.625,r:mk([189,211,249],[17.575,22.2,22.2])},Adventure:{dev:20,bf:4.625,r:[['Lớp 6–8',294,22.2],['Lớp 9',343,22.2],['Lớp 10',368,22.2],['Lớp 11',392,22.2],['Lớp 12 học tại Việt Nam',607,22.2]]},Journey:{dev:20,bf:4.625,r:[['Lớp 1–5',433,17.575],['Lớp 6–8',500,22.2],['Lớp 9',567,22.2],['Lớp 10',612,22.2],['Lớp 11–12',667,22.2]]}}}};
/* Mọi khoản phí và tổng, để phần luyện vai nhận ra con số đúng */
window.TDS_PHI=Object.values(FEES).flatMap(c=>Object.values(c.p).flatMap(d=>d.r.flatMap(x=>{const t=x[1]+d.dev+x[2];return[x[1],t,x[1]+d.dev,t+d.bf,...c.bus.flatMap(b=>[t+b,t+b+d.bf])]})));
const WISH=['Tiếng Anh vững','Con tự lập','Con hạnh phúc','Hướng nghiệp sớm','Du học','Đỗ đại học tốt trong nước','Kỹ năng sống'],WORRY=['Học phí','Kiến thức nền yếu đi','Con khó thích nghi','Đường đi học xa','Chất lượng giáo viên','Đầu ra chưa rõ','Áp lực học'];
const PF=[['dx','Xưng hô',['Chị','Anh','Cô','Chú']],['ten','Tên gọi'],['con','Tên gọi ở nhà của con'],['lop','Con đang học',[...Array(12)].map((_,i)=>'Lớp '+(i+1)).toSpliced(0,0,'Mầm non')],['truong','Trường hiện tại'],['coso','Cơ sở quan tâm',['Chưa chọn',...CAMP.map(c=>c[0])]],['ct','Chương trình quan tâm',['Chưa rõ','Explore','Discover','Adventure','Journey','IB']],['gd','Đang ở bước nào',['Mới để lại thông tin','Đã gọi, chưa hẹn','Đã hẹn tham quan','Đã tham quan','Đang cân nhắc','Đã nhập học']],['can','Trường khác đang cân nhắc'],['ns','Ngân sách mỗi năm'],['mong','Ba mẹ mong gì',WISH,3],['lo','Ba mẹ lo gì',WORRY,3],['tinh','Tính cách và điểm mạnh của con','',2],['ghi','Ghi chú khác','',2]];
const DEMO={dx:'Chị',ten:'Hương',con:'Bống',lop:'Lớp 5',truong:'Một trường công lập gần nhà',coso:'Ocean Park',ct:'Discover',gd:'Đã gọi, chưa hẹn',can:'Một trường song ngữ gần nhà',ns:'Khoảng 250 triệu',mong:['Tiếng Anh vững','Con tự lập'],lo:['Học phí','Con khó thích nghi'],tinh:'Thích vẽ và kể chuyện, hơi rụt rè với người lạ. Tiếng Anh nghe tốt, ít dám nói.',ghi:'Hai vợ chồng cùng quyết định. Anh quan tâm nhiều đến chi phí.'};
const TOOLS=[
['goi',1,'Kịch bản gọi huấn luyện','Gọi theo cách huấn luyện: hỏi mở, lắng nghe, để ba mẹ tự nói ra điều mình cần rồi tự chọn bước tiếp theo.',['Mở lời','Câu hỏi huấn luyện','Nghe và nhắc lại','Kết nối với Dewey','Ba mẹ chọn bước tiếp theo','Khi ba mẹ ngần ngại','Kết cuộc gọi']],
['zalo',1,'Tin nhắn sau cuộc gọi','Ba tin Zalo ngắn: cảm ơn, gửi giá trị, nhắc hẹn.',['Tin ngay sau gọi','Tin sau 1 ngày','Tin nhắc hẹn']],
['hoi',1,'Bộ câu hỏi khai thác','Câu hỏi đi từ hiện tại đến mong muốn, dành riêng cho gia đình này.',['Hiện tại','Điều chưa ổn','Mong muốn','Cách ra quyết định','Câu nên tránh']],
['chan',1,'Chân dung phụ huynh','Đọc ra động lực, nỗi lo và cách nói chuyện phù hợp.',['Điều đã biết','Điều đang phỏng đoán','Cách tiếp cận','Điều cần hỏi thêm']],
['chon',1,'Chọn chương trình','So các chương trình với năng lực, mục tiêu và ngân sách.',['Gợi ý chính','Phương án hai','Chi phí công bố','Điều cần kiểm tra']],
['tour',1,'Kịch bản tham quan','Lộ trình đi trường và điều nên nói ở từng điểm.',['Trước khi đến','Đón tiếp','Từng điểm dừng','Con trải nghiệm','Ngồi lại']],
['chot',1,'Trình bày & Chốt','Bài trình bày 1:1 trọn vẹn, có phần học phí và lời mời quyết định.',['Câu chuyện của con','Điều gia đình mong','Ba lý do phù hợp','Bằng chứng','Chi phí','Lời chốt']],
['phan',1,'Xử lý phản đối','Trả lời từng nỗi lo, bắt đầu bằng sự đồng cảm.',['Nghe ra điều phía sau','Câu trả lời','Bằng chứng','Câu hỏi tiếp']],
['so',1,'So sánh với trường khác','So sánh công bằng. Nhập thông tin đã kiểm chứng về trường kia vào ô bên dưới.',['Tiêu chí của gia đình','Bảng so sánh','Câu nói gợi ý','Dữ liệu còn thiếu']],
['nuoi',1,'Chăm sóc 14 ngày','Kế hoạch giữ liên lạc sau tư vấn mà không gây phiền.',['Lịch 14 ngày','Nội dung từng lần','Dấu hiệu nên gọi']],
['fb',2,'Bài Facebook','Ba bài cho cùng một nhóm phụ huynh, ba góc nhìn khác nhau.',['Bài cảm xúc','Bài kiến thức','Bài mời gọi','Gợi ý hình']],
['lich',2,'Kế hoạch nội dung 2 tuần','Lịch đăng kèm chủ đề, kênh và lời kêu gọi.',['Mục tiêu','Lịch đăng','Ba bài mẫu']],
['video',2,'Kịch bản video ngắn','Video 45–60 giây, có câu mở níu người xem.',['Câu mở','Phân cảnh','Lời thoại','Chú thích']],
['moi',2,'Thư mời sự kiện','Thư mời và tin nhắc cho ngày hội hoặc hội thảo.',['Thư mời','Tin Zalo','Tin nhắc']],
['open',2,'Kịch bản Open Day','Chương trình, lời dẫn và phân công cho ngày mở cửa.',['Mục tiêu','Khung chương trình','Lời dẫn','Phân công','Sau sự kiện']],
['ads',2,'Quảng cáo & trang đăng ký','Tiêu đề, nội dung quảng cáo và khung trang đăng ký.',['Tiêu đề','Nội dung','Khung trang','Câu hỏi biểu mẫu']],
['dsu',3,'Chọn phụ huynh đại sứ','Tiêu chí chọn và cách ngỏ lời.',['Tiêu chí','Dấu hiệu phù hợp','Lời ngỏ','Điều cần thống nhất']],
['pvan',3,'Phỏng vấn lấy câu chuyện','Câu hỏi giúp ba mẹ kể thật, kể cụ thể.',['Xin phép','Câu hỏi','Câu đào sâu','Phiếu đồng ý']],
['chuyen',3,'Viết câu chuyện phụ huynh','Dán ghi chú thật vào ô bên dưới, AI viết thành câu chuyện ngắn để ba mẹ duyệt.',['Câu chuyện','Bản ngắn','Chỗ cần xác nhận']],
['gt',3,'Lời mời giới thiệu bạn','Tin nhắn nhờ giới thiệu, nhẹ nhàng và chân thành.',['Thời điểm','Tin nhắn','Tin chuyển tiếp','Lời cảm ơn']]];
const GR=['','Tư vấn 1:1','Marketing','Phụ huynh đại sứ'];
const RF=[['vai','Ai đang nói',['Mẹ','Ba']],['ten','Tên gọi'],['lop','Con học lớp mấy'],['thai','Thái độ',['Cởi mở, muốn tìm hiểu','Dè dặt, trả lời ngắn','Khó tính, hay vặn lại','Vội, muốn biết giá ngay','Lo lắng, cần được trấn an']],['truong','Con đang học ở đâu'],['can','Đang cân nhắc trường nào'],['tinh','Tình hình cụ thể của gia đình','',2],['cau','Những câu ba mẹ đã nói hoặc hay hỏi (mỗi câu một dòng)','',2],['lo','Điều ba mẹ băn khoăn',WORRY,1],['phan','Phản đối muốn luyện',['Học phí cao','Để về bàn với chồng/vợ','Trường khác gần hơn','Chưa vội','Sợ mất gốc tiếng Việt','Muốn được giảm thêm'],1]];
const PRE=[
['Mẹ có con chuẩn bị vào lớp 6, lo con nhát',{vai:'Mẹ',ten:'Hương',lop:'Lớp 5',thai:'Lo lắng, cần được trấn an',truong:'Trường công lập gần nhà',can:'Một trường song ngữ gần nhà',tinh:'Con thích vẽ, nghe tiếng Anh tốt nhưng ngại nói. Hai vợ chồng cùng quyết định, chồng để ý chi phí.',cau:'Con chị nhát lắm, sang trường mới có theo được không em?\nHọc phí bên em tính cả ăn, xe thì hết bao nhiêu?',lo:['Học phí','Con khó thích nghi'],phan:['Học phí cao','Để về bàn với chồng/vợ']}],
['Ba hỏi thẳng về học phí',{vai:'Ba',ten:'Tuấn',lop:'Lớp 1',thai:'Vội, muốn biết giá ngay',truong:'Trường tư thục',can:'Hai trường khác, đã có báo giá',tinh:'Có hai con, muốn cho cả hai học cùng trường.',cau:'Em báo giá luôn đi, anh không có nhiều thời gian.\nHai đứa thì giảm được bao nhiêu?',lo:['Học phí'],phan:['Học phí cao','Muốn được giảm thêm']}],
['Mẹ sợ con mất gốc tiếng Việt',{vai:'Mẹ',ten:'Lan',lop:'Lớp 2',thai:'Dè dặt, trả lời ngắn',truong:'Trường công lập',can:'Ở lại trường công và học thêm tiếng Anh',tinh:'Ông bà phản đối trường quốc tế. Mẹ thích nhưng chưa dám quyết.',cau:'Học nhiều tiếng Anh thế thì Văn, Toán có yếu đi không?',lo:['Kiến thức nền yếu đi'],phan:['Sợ mất gốc tiếng Việt','Chưa vội']}],
['Ba tìm đường du học Mỹ cho con lớp 9',{vai:'Ba',ten:'Minh',lop:'Lớp 9',thai:'Khó tính, hay vặn lại',truong:'Trường chất lượng cao',can:'Một trường quốc tế có AP và IB',tinh:'Con học tốt Toán, IELTS 6.5. Ba muốn thấy bằng chứng về đầu ra.',cau:'Tú tài Mỹ bên em được công nhận thế nào?\nSo với IB thì hơn ở đâu?',lo:['Đầu ra chưa rõ','Chất lượng giáo viên'],phan:['Trường khác gần hơn']}]];

/* ---------- Trạng thái ---------- */
let S={p:{...DEMO},r:{...PRE[0][1]},tool:'goi',res:{},v:{},extra:'',msgs:[],live:false,score:null,lv:null,mode:'san',tab:'pod',fee:{cs:'Ocean Park',ct:'Discover',lv:'THCS',bf:false,bus:'0'}};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){delete o.cc;delete o.dt;S={...S,...o}}}catch{}
for(const k in S.res)if(S.res[k].ex||S.res[k].mau)delete S.res[k];
const save=()=>{try{const{msgs,live,score,lv,...k}=S;localStorage.setItem(KEY,JSON.stringify(k))}catch{}};
let sample=null,dl=null,ctl=null,rctl=null,busy=false;
/* Khi chạy trên Vercel: gọi AI qua /api/ai. Khi xem trong Claude: dùng AI có sẵn của trang demo. */
async function apiAI(input,o={}){const messages=typeof input==='string'?[{role:'user',content:input}]:input;let r;
 r=await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages,chat:typeof input!=='string'}),signal:o.signal});
 if(r.status===401){location='/login.html';throw{code:'login'}}if(!r.ok){let c='error';try{c=(await r.json()).code||c}catch{}throw{code:c}}
 const rd=r.body.getReader(),de=new TextDecoder;let buf='',text='',end='';const line=l=>{if(!l)return;const j=JSON.parse(l);if(j.t){text+=j.t;o.onText?.({text,delta:j.t})}if(j.err)throw{code:j.err};if(j.end)end=j.end};
 for(;;){const{done,value}=await rd.read();buf+=done?'':de.decode(value,{stream:true});const a=buf.split('\n');buf=a.pop();a.forEach(line);if(done)break}line(buf);
 if(!text||!end)throw{code:'error'};return{text,truncated:end==='max_tokens'}}
apiAI.json=async(input,o)=>{const{text}=await apiAI(input,o),a=text.indexOf('{'),b=text.lastIndexOf('}');return JSON.parse(text.slice(a,b+1))};
const capS=window.claude?.use?window.claude.use('sample').then(x=>sample=x).catch(()=>null):Promise.resolve(sample=apiAI);
window.claude?.use?.('downloads').then(x=>dl=x).catch(()=>{});
const errMsg=e=>({not_granted:'AI chưa được cho phép trên trang này. Bạn dùng nút copy lệnh nhé.',no_key:'AI chưa được bật cho app này. Bạn dùng nút copy lệnh và dán vào Claude nhé.',rate_limited:'AI đang quá tải, bạn thử lại sau ít phút.'}[e?.code]||'AI chưa trả lời được. Bạn thử lại nhé.');
const NOAI='Chưa kết nối được AI ở đây. Bạn dùng nút copy lệnh và dán vào Claude nhé.';
async function copy(t,m){try{await navigator.clipboard.writeText(t);m.textContent='Đã copy.'}catch{m.textContent='Trình duyệt không cho copy, bạn bôi đen nội dung rồi copy nhé.'}}

/* ---------- Markdown an toàn ---------- */
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
function blocks(t){const o=[];for(const l of t.split('\n')){let m;const s=l.trim();if(!s||/^-{3,}$/.test(s)){o.push(['']);continue}
 if(m=s.match(/^(#{1,4})\s+(.*)/))o.push([m[1].length<3?'h2':'h3',m[2]]);else if(m=s.match(/^[-*•]\s+(.*)/))o.push(['ul',m[1]]);else if(m=s.match(/^\d+[.)]\s+(.*)/))o.push(['ol',m[1]]);
 else if(s[0]==='|'){if(!/^[|\s:-]+$/.test(s))o.push(['tr',s.replace(/^\||\|$/g,'').split('|').map(x=>x.trim())])}else o.push(['p',s.replace(/^>\s*/,'')])}return o}
function md(t){let h='',cur='';const shut=()=>{h+=cur?`</${cur}>${cur==='table'?'</div>':''}`:'';cur=''};for(const[k,v]of blocks(t)){const w=k==='tr'?'table':k==='ul'||k==='ol'?k:'';if(k===''&&cur&&cur!=='table')continue;if(w!==cur){shut();if(w){h+=(w==='table'?'<div class="scroll">':'')+`<${w}>`;cur=w}}
 if(k==='tr')h+='<tr>'+v.map(c=>`<td>${inl(c)}</td>`).join('')+'</tr>';else if(w)h+=`<li>${inl(v)}</li>`;else if(k)h+=`<${k}>${inl(v)}</${k}>`}shut();return h}

/* ---------- Biểu mẫu dùng chung ---------- */
/* Trường chọn nhiều: o[k] là các mục có sẵn, o[k_k] là đã chọn Khác, o[k_o] là chữ tự nhập */
const vals=(o,k)=>[...(o[k]||[]),o[k+'_k']&&(o[k+'_o']||'').trim()].filter(Boolean);
const sumTxt=(o,k)=>[...(o[k]||[]),o[k+'_k']&&('Khác'+((o[k+'_o']||'').trim()?': '+o[k+'_o'].trim():''))].filter(Boolean).join(', ')||'Chọn một hoặc nhiều mục';
function form(el,defs,obj,pre,on){el.innerHTML=defs.map(([k,l,o,m])=>{const id=pre+k,v=obj[k]??'';
 if(m===3)return`<div class="dd"><strong class="sm" id="${id}-l">${l}</strong><details id="${id}"><summary aria-labelledby="${id}-l ${id}-s"><span id="${id}-s">${esc(sumTxt(obj,k))}</span></summary><div class="ddp">${[...o,'Khác'].map(x=>`<label><input type="checkbox" data-m="${k}" value="${x}"${(x==='Khác'?obj[k+'_k']:(v||[]).includes(x))?' checked':''}>${x==='Khác'?'Khác (tự nhập)':x}</label>`).join('')}</div></details><input id="${id}-o" data-o="${k}" aria-label="${l}: nhập nội dung khác" placeholder="Nhập nội dung khác" value="${esc(obj[k+'_o'])}"${obj[k+'_k']?'':' hidden'}></div>`;
 if(m===1)return`<div class="full" role="group" aria-label="${l}"><strong class="sm">${l}</strong><div class="chips">${[...new Set([...o,...(v||[])])].map(x=>`<button type="button" data-k="${k}" data-v="${esc(x)}" aria-pressed="${(v||[]).includes(x)}">${esc(x)}</button>`).join('')}<button type="button" data-k="${k}" data-v="Khác" aria-pressed="${!!obj[k+'_k']}">Khác</button></div><input id="${id}-o" data-o="${k}" aria-label="${l}: nhập nội dung khác" placeholder="Nhập nội dung khác" value="${esc(obj[k+'_o'])}"${obj[k+'_k']?'':' hidden'}></div>`;
 if(m===2)return`<label class="full" for="${id}">${l}<textarea id="${id}" data-k="${k}">${esc(v)}</textarea></label>`;
 if(o)return`<label for="${id}">${l}<select id="${id}" data-k="${k}">${o.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select></label>`;
 return`<label for="${id}">${l}<input id="${id}" data-k="${k}" value="${esc(v)}"></label>`}).join('');
 el.oninput=e=>{const t=e.target,q=t.dataset.m||t.dataset.o;
  if(q){if(t.dataset.o)obj[q+'_o']=t.value;else if(t.value==='Khác'){obj[q+'_k']=t.checked;const i=$(pre+q+'-o');i.hidden=!t.checked;if(t.checked){$(pre+q).open=false;i.focus()}}else obj[q]=t.checked?[...(obj[q]||[]),t.value]:(obj[q]||[]).filter(x=>x!==t.value);const u=$(pre+q+'-s');if(u)u.textContent=sumTxt(obj,q);return on()}
  const k=t.dataset.k;if(k){obj[k]=e.target.value;on()}};
 el.onclick=e=>{const b=e.target.closest('.chips button');if(!b)return;const{k,v}=b.dataset,a=obj[k]||[];if(v==='Khác'){const i=$(pre+k+'-o'),n=obj[k+'_k']=!obj[k+'_k'];b.setAttribute('aria-pressed',n);i.hidden=!n;if(n)i.focus();return on()}obj[k]=a.includes(v)?a.filter(x=>x!==v):[...a,v];b.setAttribute('aria-pressed',obj[k].includes(v));on()}}
const show=(defs,o)=>defs.map(([k,l,,m])=>{const v=m===3||m===1?vals(o,k):o[k];return v&&v.length?`- ${l}: ${Array.isArray(v)?v.join(', '):v}`:''}).filter(Boolean).join('\n');

/* ---------- Kiến thức gửi cho AI ---------- */
const feeText=()=>Object.entries(FEES).map(([c,x])=>Object.entries(x.p).map(([p,d])=>`${c}, ${p}: ${d.r.map(r=>`${r[0]} ${r[1]} triệu`).join('; ')}; phí phát triển trường ${d.dev} triệu/năm; ăn trưa và xế ${[...new Set(d.r.map(r=>r[2]))].join(' hoặc ')} triệu/năm; xe ${x.bus.join(' hoặc ')} triệu/năm (dưới 12km / từ 12km)`).join('\n')).join('\n');
const KB=()=>`DỮ LIỆU ĐƯỢC PHÉP DÙNG (website The Dewey Schools, 12/2026)
Thành tích: ${STATS.map(s=>s.join(' ')).join('; ')}. 
Khác biệt: ${POD.map(p=>p[0]+': '+p[1]).join(' ')}
Chương trình (cột: ${PROG[0].slice(1).join(', ')}): ${PROG.slice(1).map(r=>r[0]+': '+r.slice(1).join(' / ')).join('. ')}.
Học phí năm học 2026-2027, chưa gồm ưu đãi:
${feeText()}
Học phí IB và ưu đãi hiện hành: chưa có dữ liệu.
Nhập học: tìm hiểu trường, đăng ký và đóng phí tuyển sinh, đánh giá đầu vào, hoàn thiện hồ sơ và tài chính, nhập học.
Hotline 1900 3293.
Câu chuyện phụ huynh và thông tin trường khác: chưa có, chỉ dùng điều tư vấn viên nhập ở phần yêu cầu thêm hoặc hồ sơ.`;
const RULE=`QUY TẮC
- Viết tiếng Việt tự nhiên, ấm áp, lịch sự như một tư vấn viên giỏi đang nói. Câu ngắn, cụ thể với gia đình này.
- Chỉ dùng số liệu trong phần dữ liệu. Thiếu gì thì viết trong ngoặc vuông, ví dụ [Tư vấn viên bổ sung ưu đãi]. Không tự đặt câu chuyện, lời chứng thực, ưu đãi, ngày giờ hay hạn chót.
- Không nói xấu trường khác, không hứa chắc kết quả, không gây áp lực hay sợ hãi.
- Ba mẹ lo gì thì công nhận nỗi lo trước rồi mới trả lời.`;
const tool=()=>TOOLS.find(t=>t[0]===S.tool)||TOOLS[0];
const toolPrompt=()=>{const t=tool();return`Bạn là chuyên gia tuyển sinh của The Dewey Schools (Hà Nội, Hải Phòng). Hãy soạn "${t[2]}": ${t[3]}
Trình bày bằng markdown đơn giản (## tiêu đề, gạch đầu dòng, bảng khi thật cần), đủ các phần: ${t[4].join('; ')}. ${t[0]==='chot'?'Dài khoảng 1.200 đến 1.600 từ, là lời nói thật để tư vấn viên đọc được.':'Gọn, dùng được ngay.'} Vào thẳng nội dung, không mở đầu bằng lời giới thiệu.

HỒ SƠ PHỤ HUYNH
${show(PF,S.p)||'(chưa nhập)'}
${S.extra?'\nYÊU CẦU THÊM: '+S.extra+'\n':''}
${KB()}

${RULE}`};

/* ---------- Công cụ ---------- */
function drawTools(){const g=n=>TOOLS.filter(t=>t[1]===n);
 $('tlist').innerHTML=[1,2,3].map(n=>`<details name="nhom"${tool()[1]===n?' open':''}><summary>${GR[n]}</summary><div>${g(n).map(t=>`<button data-t="${t[0]}"${t[0]===S.tool?' aria-current="true"':''}>${t[2]}</button>`).join('')}</div></details>`).join('');
 $('tsel').innerHTML=[1,2,3].map(n=>`<optgroup label="${GR[n]}">${g(n).map(t=>`<option value="${t[0]}"${t[0]===S.tool?' selected':''}>${t[2]}</option>`).join('')}</optgroup>`).join('');
 const t=tool();$('t-name').textContent=t[2];$('t-desc').textContent=t[3];$('t-out').innerHTML=t[4].map(x=>`<li>${x}</li>`).join('');$('t-extra').value=S.extra;
 $('t-who').textContent=S.p.ten?`Đang soạn cho: ${S.p.dx} ${S.p.ten}, con ${S.p.lop?.toLowerCase()||''}, cơ sở ${S.p.coso}.`:'Chưa có hồ sơ phụ huynh. Chị nhập hồ sơ để nội dung sát hơn.';drawRes()}
/* Kết quả: bài AI soạn nếu có, không thì dùng mẫu viết sẵn trong mau.js, tự điền theo hồ sơ */
const ctxMau=()=>({p:S.p,v:S.v[S.tool]||0,extra:S.extra,vals,FEES,PROG,CAMP});
const baiNay=()=>S.res[S.tool]||{t:MauSan.make(S.tool,ctxMau()),mau:1};
function drawRes(){const r=baiNay();$('t-res').hidden=false;$('t-tag').textContent=r.mau?'Bài viết sẵn, tự điền theo hồ sơ. Hãy đọc lại và điền các chỗ trong ngoặc vuông trước khi gửi phụ huynh.':'AI soạn. Hãy đọc lại số liệu và các chỗ trong ngoặc vuông trước khi gửi phụ huynh.';$('t-md').innerHTML=md(r.t);$('t-gamma').hidden=S.tool!=='chot';$('t-doi').hidden=!r.mau||!CO2.has(S.tool);$('t-mau').hidden=!!r.mau;$('t-xl').hidden=!(coAI||MauSan.dungThem(S.tool));$('t-extra').placeholder=PH_EXTRA[S.tool]||'Ví dụ: ngắn hơn, giọng thân mật, nhấn vào hướng nghiệp';$('t-xt').textContent=PH_EXTRA[S.tool]?(S.tool==='so'?'Thông tin đã kiểm chứng về trường kia':'Ghi chú thật về gia đình'):'Yêu cầu thêm cho lần này (không bắt buộc)'}
const CO2=new Set(['goi','zalo','video','moi']),PH_EXTRA={so:'Mỗi ý một dòng, ví dụ: Học phí lớp 6 là … triệu, theo website trường ngày …',chuyen:'Mỗi ý một dòng, theo thứ tự: trước khi đến Dewey, điều lo nhất, vì sao chọn, con thay đổi ra sao, lời nhắn cho gia đình khác'};
let coAI=false;const batAI=on=>{coAI=on;for(const i of['t-ai','t-prompt','r-prompt'])$(i).hidden=!on;if($('v-cong-cu').hidden===false)drawRes()};
const pick=t=>{if(ctl)return $('t-pmsg').textContent='AI đang soạn dở, bạn đợi xong hoặc bấm Dừng.';S.tool=t;$('t-msg').textContent='';save();drawTools()};
$('tlist').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.t)};$('tsel').onchange=e=>{pick(e.target.value);$('tsel').value=S.tool};
$('t-extra').oninput=e=>{S.extra=e.target.value;save();if(MauSan.dungThem(S.tool)&&!S.res[S.tool])drawRes()};$('t-doi').onclick=()=>{S.v[S.tool]=((S.v[S.tool]||0)+1)%2;save();drawRes()};$('t-mau').onclick=()=>{delete S.res[S.tool];save();drawRes();$('t-msg').textContent=''};$('t-prompt').onclick=()=>copy(toolPrompt(),$('t-msg'));
$('t-stop').onclick=()=>ctl?.abort();
$('t-run').onclick=async()=>{const id=S.tool,m=$('t-pmsg');$('t-run').disabled=true;m.textContent='Đang kết nối AI…';await Promise.race([capS,new Promise(r=>setTimeout(r,8000))]);
 if(!sample){m.textContent=NOAI;$('t-run').disabled=false;return}
 const old=S.res[id];ctl=new AbortController();$('t-stop').hidden=false;m.textContent='AI đang soạn…';
 try{const r=await sample(toolPrompt(),{signal:ctl.signal,cache:false,onText:({text})=>{S.res[id]={t:text};drawRes()}});S.res[id]={t:r.text};m.textContent=r.truncated?'Nội dung bị ngắt giữa chừng vì quá dài. Bạn thử yêu cầu ngắn hơn.':'Xong.'}
 catch(e){const stopped=ctl.signal.aborted;if(!(stopped&&S.res[id]!==old)){if(old)S.res[id]=old;else delete S.res[id]}m.textContent=stopped?'Đã dừng.':errMsg(e)}
 ctl=null;$('t-stop').hidden=true;$('t-run').disabled=false;drawRes();save()};
$('t-copy').onclick=()=>copy(baiNay().t.replace(/\*\*/g,'').replace(/^#+\s*/gm,''),$('t-msg'));
$('t-gamma').onclick=()=>{const c=[];for(const[k,v]of blocks(baiNay().t)){if(!k)continue;if(k==='h2'||!c.length)c.push({title:k==='h2'?v:'Mở đầu',content:[]});if(k!=='h2')c.at(-1).content.push((Array.isArray(v)?v.join(' | '):v).replace(/\*\*/g,''))}
 copy(JSON.stringify({title:`The Dewey Schools dành cho gia đình ${S.p.dx} ${S.p.ten}`,language:'vi',theme:{primary:'#0a2350',accent:'#ffb612'},cards:c},null,2),$('t-msg'))};

/* ---------- Xuất Word ---------- */
function docx(title,t){const R=(s,b)=>s.split(/(\*\*.+?\*\*)/).filter(Boolean).map(x=>{const B=/^\*\*.+\*\*$/.test(x);return`<w:r>${B||b?'<w:rPr><w:b/></w:rPr>':''}<w:t xml:space="preserve">${esc(B?x.slice(2,-2):x)}</w:t></w:r>`}).join('');
 const H=(s,z)=>`<w:p><w:pPr><w:keepNext/><w:spacing w:before="280" w:after="100"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0A2350"/><w:sz w:val="${z}"/></w:rPr><w:t xml:space="preserve">${esc(s.replace(/\*\*/g,''))}</w:t></w:r></w:p>`;
 let n=0,b=H(title,36);const bl=blocks(t);for(let i=0;i<bl.length;i++){const[k,v]=bl[i];if(!k)continue;if(k!=='ol')n=k==='ul'?n:0;
  if(k==='h2')b+=H(v,28);else if(k==='h3')b+=H(v,24);else if(k==='tr'){const rows=[];while(bl[i]?.[0]==='tr')rows.push(bl[i++][1]);i--;const cols=Math.max(...rows.map(r=>r.length)),W=Math.floor(9000/cols),bd=['top','left','bottom','right','insideH','insideV'].map(x=>`<w:${x} w:val="single" w:sz="4" w:color="B8C8DA"/>`).join('');
   b+=`<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/><w:tblBorders>${bd}</w:tblBorders></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${W}"/>`.repeat(cols)}</w:tblGrid>${rows.map((r,j)=>`<w:tr>${[...Array(cols)].map((_,q)=>`<w:tc><w:tcPr><w:tcW w:w="${W}" w:type="dxa"/></w:tcPr><w:p>${R(r[q]||'',!j)}</w:p></w:tc>`).join('')}</w:tr>`).join('')}</w:tbl><w:p/>`}
  else{const li=k!=='p';b+=`<w:p><w:pPr><w:spacing w:after="100" w:line="300" w:lineRule="auto"/>${li?'<w:ind w:left="400" w:hanging="280"/>':''}</w:pPr>${R((k==='ul'?'•  ':k==='ol'?++n+'.  ':'')+v)}</w:p>`}}
 const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',O='http://schemas.openxmlformats.org/';
 return zip({'[Content_Types].xml':X+`<Types xmlns="${O}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
 '_rels/.rels':X+`<Relationships xmlns="${O}package/2006/relationships"><Relationship Id="rId1" Type="${O}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
 'word/_rels/document.xml.rels':X+`<Relationships xmlns="${O}package/2006/relationships"><Relationship Id="rId1" Type="${O}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
 'word/styles.xml':X+`<w:styles xmlns:w="${O}wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="23"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault></w:docDefaults></w:styles>`,
 'word/document.xml':X+`<w:document xmlns:w="${O}wordprocessingml/2006/main"><w:body>${b}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1300" w:right="1400" w:bottom="1300" w:left="1400" w:header="700" w:footer="700" w:gutter="0"/></w:sectPr></w:body></w:document>`})}
function zip(f){const e=new TextEncoder,tb=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0}),crc=u=>{let c=~0;for(const x of u)c=tb[(c^x)&255]^(c>>>8);return~c>>>0};
 const out=[],cd=[];let off=0;for(const[n,s]of Object.entries(f)){const N=e.encode(n),D=e.encode(s),c=crc(D),h=(cen)=>{const v=new DataView(new ArrayBuffer(cen?46:30));let p=0;const w2=x=>{v.setUint16(p,x,1);p+=2},w4=x=>{v.setUint32(p,x,1);p+=4};w4(cen?0x02014b50:0x04034b50);if(cen)w2(20);w2(20);w2(0x800);w2(0);w2(0);w2(0x5c21);w4(c);w4(D.length);w4(D.length);w2(N.length);w2(0);if(cen){w2(0);w2(0);w2(0);w4(0);w4(off)}return new Uint8Array(v.buffer)};
  cd.push(h(1),N);const l=h(0);out.push(l,N,D);off+=l.length+N.length+D.length}
 const cl=cd.reduce((a,x)=>a+x.length,0),v=new DataView(new ArrayBuffer(22)),k=Object.keys(f).length;v.setUint32(0,0x06054b50,1);v.setUint16(8,k,1);v.setUint16(10,k,1);v.setUint32(12,cl,1);v.setUint32(16,off,1);return new Blob([...out,...cd,new Uint8Array(v.buffer)])}
window.__docx=docx;
$('t-word').onclick=async()=>{const m=$('t-msg');try{await saveFile(`TDS - ${tool()[2].replace(/[&/:]/g,'va')}.docx`,docx(tool()[2],baiNay().t));m.textContent='Đã tải file Word.'}catch(e){m.textContent=e?.code==='declined'?'Bạn đã huỷ tải.':'Chưa tải được file. Bạn dùng nút Copy nhé.'}};
if(!window.claude){$('t-pdf').hidden=false;$('t-pdf').onclick=()=>print();$('logout').hidden=false;$('logout').onclick=async()=>{await fetch('/api/login',{method:'DELETE'});location='/login.html'}}

/* ---------- Bài trình bày PPTX: điền nội dung vào mau-trinh-bay-dewey.pptx ----------
   Muốn đổi thiết kế: sửa file mẫu trong PowerPoint, giữ nguyên các mã trong ngoặc nhọn như {{T2}}. */
const tr1=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:3})+' triệu';
function feeRows(p){const c=FEES[p.coso];if(!c)return{t:'Chi phí năm học 2026–2027',r:[],n:'[Tư vấn viên chọn cơ sở trong Hồ sơ phụ huynh để có bảng phí]'};
 const g=Math.min(12,(+(p.lop||'').replace(/\D/g,'')||0)+1),fit=l=>{const m=l.match(/(\d+)(?:–(\d+))?/);return m?g>=+m[1]&&g<=+(m[2]||m[1]):l===(g<6?T:g<10?C:P)};
 const one=c.p[p.ct],r=one?one.r.map(x=>[x[0],x,one]):Object.entries(c.p).flatMap(([k,d])=>d.r.filter(x=>fit(x[0])).map(x=>[k+' · '+x[0],x,d]));
 const miss=!one&&p.ct&&p.ct!=='Chưa rõ'?`Bảng phí ${p.coso} chưa có chương trình ${p.ct}: [Tư vấn viên kiểm tra cơ sở mở lớp và học phí]. `:'';
 return{t:`Chi phí tại ${p.coso}${one?', chương trình '+p.ct:''}`,r:r.slice(0,5).map(([l,x,d])=>[l,tr1(x[1]),tr1(d.dev),tr1(x[2]),tr1(x[1]+d.dev+x[2])]),n:miss+'Đơn vị: triệu đồng, năm học 2026–2027, chưa trừ ưu đãi. Chưa gồm phí tuyển sinh, xe đưa đón, ăn sáng, đồng phục, sách vở.'}}
function deckBase(p){const con=p.con||'con',mo=vals(p,'mong'),lo=vals(p,'lo'),ct=p.ct&&p.ct!=='Chưa rõ'?p.ct:'Chọn cùng gia đình',f=(a,i,d)=>a[i]||d,pr=PROG[0].indexOf(p.ct);
 return{thong_diep:'Hành trình trưởng thành của '+con,
 s2:[`Điều gia đình mong cho ${con}`,[f(mo,0,'Con học tốt và vui'),f(mo,1,'Con tự tin là chính mình'),f(mo,2,'Con được chuẩn bị cho tương lai')]],
 s3:['Điều ba mẹ còn băn khoăn',[f(lo,0,'Trường có hợp với con không?'),f(lo,1,'Con sẽ thích nghi ra sao?'),f(lo,2,'Gia đình cần chuẩn bị gì?')]],
 s4:[`Hiểu về ${con}`,[p.lop?`Đang học ${p.lop.toLowerCase()}`:'[Tư vấn viên bổ sung lớp của con]',p.tinh||'[Tư vấn viên bổ sung tính cách, điểm mạnh]','Trường nhìn vào điểm mạnh của con trước tiên']],
 s6:['Học bằng trải nghiệm',['Con tự tìm hiểu, tự làm, tự rút ra bài học','Chương trình Mỹ tích hợp với chương trình Bộ Giáo dục và Đào tạo','Liên kết đào tạo với Mount Vernon School, Mỹ']],
 s7:['Chương trình phù hợp',pr>0?[`${PROG[2][pr]} thời lượng học bằng tiếng Anh`,`Bằng tốt nghiệp: ${PROG[4][pr]}`,`Mục tiêu: ${PROG[5][pr]}`]:['So năng lực và mục tiêu của con','Cân nhắc thời lượng tiếng Anh','Chọn mức chi phí gia đình thoải mái']],
 s9:['Con dùng tiếng Anh để học',['Chương trình theo chuẩn Common Core của Mỹ','Con học các môn bằng tiếng Anh','Mục tiêu đầu ra rõ theo từng chương trình']],
 s10:['Đội ngũ đứng sau mỗi giờ học',['Chuyên gia thiết kế chương trình và dự giờ','Giáo viên được đào tạo thường xuyên','Tiêu chuẩn tuyển dụng theo CIS']],
 s11:['Con vui khi đến trường',['Hệ sinh thái well-being nhiều tầng','Có tư vấn tâm lý học đường','Con được đồng hành khi làm quen trường mới']],
 s12:['Từ lớp học đến đại học',['Hướng nghiệp sớm, theo từng em','43% trúng tuyển đại học hàng đầu thế giới','253,5 tỷ đồng học bổng và hỗ trợ tài chính']],
 s15:['Bước tiếp theo của gia đình',['Đến tham quan trường cùng con','Con làm đánh giá đầu vào','Hoàn thiện hồ sơ nhập học']],
 ...MauSan.deck(ctxMau())}}
const DK=['s2','s3','s4','s6','s7','s9','s10','s11','s12','s15'];
const deckPrompt=()=>{const r=S.res[S.tool];return`Soạn nội dung bài trình bày 15 trang của tư vấn viên The Dewey Schools dành riêng cho một gia đình. Chữ trên trang thật ngắn, phần lời nói thì tự nhiên, ấm áp.
Trả về DUY NHẤT JSON:
{"thong_diep":"tiêu đề bìa, tối đa 8 từ","s2":["tiêu đề",["ý 1","ý 2","ý 3"]], ... cùng dạng cho s3,s4,s6,s7,s9,s10,s11,s12,s15, "hoi_dap":[["câu hỏi","trả lời"] x3], "loi":{"1":"lời nói cho trang 1", ... đến "15"}}
Giới hạn: tiêu đề tối đa 8 từ, không dấu chấm cuối. Mỗi ý tối đa 13 từ (s2 tối đa 9 từ). Câu hỏi tối đa 10 từ, trả lời tối đa 25 từ. Lời nói 2 đến 4 câu mỗi trang.
Trang: 1 bìa; 2 điều gia đình mong; 3 điều gia đình lo; 4 con là ai; 5 số liệu trường (có sẵn, chỉ viết lời nói); 6 giáo dục trải nghiệm; 7 vì sao chương trình này hợp với con; 8 bảng so sánh chương trình (có sẵn, chỉ viết lời nói); 9 tiếng Anh; 10 giáo viên; 11 con vui và thích nghi; 12 hướng nghiệp và đầu ra; 13 chi phí (bảng có sẵn, chỉ viết lời nói); 14 hỏi đáp; 15 ba bước tiếp theo.

HỒ SƠ
${show(PF,S.p)}
${S.extra?'YÊU CẦU THÊM: '+S.extra+'\n':''}${r?`\nNỘI DUNG ĐÃ SOẠN Ở "${tool()[2]}", dùng làm ý chính:\n${r.t}\n`:''}
${KB()}

${RULE}`};
const str=(v,d)=>typeof v==='string'&&v.trim()?v.trim().replace(/\*\*/g,''):d;
function deckVals(ai){const p=S.p,b=deckBase(p),a=ai&&typeof ai==='object'?ai:{},m={},fe=feeRows(p);
 m.GIA_DINH=[(p.dx||'').toLowerCase(),p.ten].filter(Boolean).join(' ')||'[tên phụ huynh]';m.THONG_DIEP=str(a.thong_diep,b.thong_diep);m.CHUONG_TRINH=p.ct&&p.ct!=='Chưa rõ'?p.ct:'Chọn cùng gia đình';
 const cs=CAMP.find(c=>c[0]===p.coso);m.CO_SO=cs?'Cơ sở '+cs[0]:'[chọn cơ sở]';m.DIA_CHI=cs?cs.join(': '):'[chọn cơ sở]';
 for(const k of DK){const n=k.slice(1),x=Array.isArray(a[k])?a[k]:[],y=Array.isArray(x[1])?x[1]:[];m['T'+n]=str(x[0],b[k][0]);for(let i=0;i<3;i++)m[`B${n}_${i+1}`]=str(y[i],b[k][1][i])}
 for(let i=0;i<3;i++){const q=a.hoi_dap?.[i],q0=Array.isArray(q)?q:[];m['HOI_'+(i+1)]=str(q0[0],b.hoi_dap[i][0]);m['DAP_'+(i+1)]=str(q0[1],b.hoi_dap[i][1])}
 m.PHI_TIEU_DE=fe.t;m.PHI_GHI_CHU=fe.n;for(let i=0;i<5;i++)['LOP','HOC','PT','AN','TONG'].forEach((k,j)=>m[`PHI_${i+1}_${k}`]=fe.r[i]?.[j]||'');
 for(let i=1;i<=15;i++)m['N'+i]=str(a.loi?.[i],b.loi[i]||'');return m}
async function fillDeck(buf,m){const z=await JSZip.loadAsync(buf);for(const k in z.files)if(z.files[k].dir)delete z.files[k];const NS='http://schemas.openxmlformats.org/drawingml/2006/main',re=/\{\{\s*([A-Z0-9_]+)\s*\}\}/g;
 for(const f of Object.keys(z.files).filter(f=>/^ppt\/(slides|notesSlides)\/[^/]+\.xml$/.test(f))){const x=await z.file(f).async('string');if(!x.includes('{{')&&!/\{<\/a:t>/.test(x))continue;
  const d=new DOMParser().parseFromString(x,'application/xml');
  for(const row of[...d.getElementsByTagNameNS(NS,'tr')]){const t=row.textContent,k=[...t.matchAll(re)];if(k.length&&k.every(q=>q[1]in m&&!m[q[1]]))row.remove()}
  for(const pa of[...d.getElementsByTagNameNS(NS,'p')]){const ts=[...pa.getElementsByTagNameNS(NS,'t')],full=ts.map(t=>t.textContent).join('');if(!full.includes('{{'))continue;
   /* PowerPoint có thể tách một mã thành nhiều đoạn: gộp chữ vào đoạn đầu có mã */
   if(ts.some(t=>re.test(t.textContent)||(re.lastIndex=0))&&!ts.some(t=>(t.textContent.match(/\{\{|\}\}/g)||[]).length%2)){re.lastIndex=0;for(const t of ts)t.textContent=t.textContent.replace(re,(q,k)=>k in m?m[k]:q)}
   else{ts[0].textContent=full.replace(re,(q,k)=>k in m?m[k]:q);ts.slice(1).forEach(t=>t.textContent='')}re.lastIndex=0}
  let o=new XMLSerializer().serializeToString(d);if(!o.startsWith('<?xml'))o='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+o;z.file(f,o,{createFolders:false})}
 return z.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.presentationml.presentation'})}
const loadJs=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
async function getTpl(){const r=await fetch('mau-trinh-bay-dewey.pptx');if(!r.ok)throw 0;return r.arrayBuffer()}
window.__deck=async ai=>{if(!window.JSZip)await loadJs('jszip.min.js');return fillDeck(await getTpl(),deckVals(ai))};
async function saveFile(name,blob){if(dl)return dl.save({filename:name,data:blob});if(window.claude)throw{code:'unavailable'};const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
$('t-pptx').onclick=async()=>{const m=$('t-pmsg'),b=$('t-pptx');b.disabled=true;m.textContent='Đang soạn bài trình bày 15 trang…';let ai=null,no='';
 try{if(sample&&coAI)try{ai=await sample.json(deckPrompt())}catch(e){no=e?.code==='rate_limited'?'AI đang quá tải':e?.code==='no_key'?'AI chưa được bật':'AI chưa trả lời được'}
  m.textContent='Đang đưa nội dung vào mẫu Dewey…';const blob=await window.__deck(ai);await saveFile(`TDS - Bài trình bày ${[S.p.dx,S.p.ten].filter(Boolean).join(' ').replace(/[\\/:*?"<>|]/g,'')}.pptx`,blob);
  m.textContent=no?no+', file này dùng nội dung có sẵn theo hồ sơ.':'Đã tải bài trình bày. Lời nói cho từng trang nằm ở phần Notes.'}
 catch(e){m.textContent=e?.code==='declined'?'Bạn đã huỷ tải. Bấm lại nếu cần.':'Chưa tạo được file. Bạn thử lại nhé.'}b.disabled=false};

/* ---------- Hồ sơ ---------- */
const drawP=()=>form($('pf'),PF,S.p,'p-',()=>{save();$('p-msg').textContent='Đã lưu trên trình duyệt này.'});
$('p-clear').onclick=()=>{S.p={dx:'Chị',lop:'Mầm non',coso:'Chưa chọn',ct:'Chưa rõ',gd:'Mới để lại thông tin'};save();drawP();$('p-msg').textContent='Đã xoá.'};$('p-demo').onclick=()=>{S.p={...DEMO};save();drawP();$('p-msg').textContent='Đã điền hồ sơ mẫu.'};$('p-go').onclick=()=>location.hash='cong-cu';

/* ---------- Luyện vai ---------- */
$('r-preset').innerHTML=PRE.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')+'<option value="x">Tự nhập từ đầu</option>';
const drawR=()=>form($('rf'),RF,S.r,'r_',save);
$('r-preset').onchange=e=>{S.r=e.target.value==='x'?{vai:'Mẹ',thai:'Cởi mở, muốn tìm hiểu'}:{...PRE[e.target.value][1]};save();drawR()};
$('r-pull').onclick=()=>{const p=S.p,ba=/Anh|Chú/.test(p.dx);S.r={vai:ba?'Ba':'Mẹ',ten:p.ten,lop:p.lop,thai:S.r.thai,truong:p.truong,can:p.can,tinh:[p.tinh,p.ghi,vals(p,'mong').length&&'Mong: '+vals(p,'mong').join(', '),p.ns&&'Ngân sách: '+p.ns,`Quan tâm: ${p.ct}, cơ sở ${p.coso}`].filter(Boolean).join('\n'),cau:S.r.cau,lo:[...(p.lo||[])],lo_k:p.lo_k,lo_o:p.lo_o,phan:S.r.phan||[],phan_k:S.r.phan_k,phan_o:S.r.phan_o};save();drawR();$('r-fmsg').textContent='Đã lấy từ hồ sơ. Phần câu hay hỏi và phản đối vẫn giữ nguyên, bạn xem lại nhé.'};
const persona=()=>`Bạn đóng vai một phụ huynh Việt Nam đang nói chuyện với tư vấn viên tuyển sinh (tư vấn viên) của The Dewey Schools. Chỉ nói lời của phụ huynh, không bao giờ nói thay tư vấn viên, không chú thích, không thoát vai.
PHỤ HUYNH
${show(RF,S.r)}
CÁCH NHẬP VAI
- Mỗi lượt 1 đến 3 câu, văn nói đời thường, xưng hô đúng với vai. Mỗi lượt chỉ một ý.
- Phản ứng đúng với điều tư vấn viên vừa nói. Nếu họ hỏi hay và lắng nghe thì mở lòng dần. Nếu họ nói như đọc bài, né câu hỏi hoặc thúc ép thì lạnh hơn.
- Lần lượt đưa ra các câu hay hỏi, băn khoăn và phản đối ở trên. Đừng đồng ý quá sớm. Chỉ nhận lời hẹn khi nỗi lo chính đã được trả lời thỏa đáng.
- Không tự khẳng định thông tin về trường; bạn là phụ huynh, bạn hỏi.`;
$('r-prompt').onclick=()=>copy(persona()+`\n\nHãy mở lời trước với tư cách phụ huynh. Khi tôi gõ "KẾT THÚC", hãy thoát vai và chấm tôi theo 6 tiêu chí, mỗi tiêu chí 10 điểm: ${CRI.join('; ')}. Kèm câu nói hay hơn cho từng tiêu chí.\n\n${KB()}`,$('r-fmsg'));
const CRI=['Kết nối và thấu cảm','Đặt câu hỏi','Thông tin chính xác','Nói đúng gia đình này','Xử lý phản đối','Chốt bước tiếp theo'];
const role=()=>S.r.vai==='Ba'?'Anh':'Chị';
function drawLog(tmp){$('log').innerHTML=(S.msgs.length||tmp!=null?S.msgs.map(m=>`<div class="${m.h?'s':m.r}">${esc(m.t)}</div>`).join('')+(tmp!=null?`<div class="a">${esc(tmp||'…')}</div>`:''):'<div class="s">Bấm “Bắt đầu luyện” để ba mẹ ảo mở lời.</div>');$('log').scrollTop=1e6;
 $('r-title').textContent=`${role()} ${S.r.ten||''}`.trim();$('r-sub').textContent=S.live?S.r.thai:S.msgs.length?'Đã kết thúc':'Chưa bắt đầu';
 for(const i of['r-send','r-hint'])$(i).disabled=!S.live||busy;$('r-end').disabled=!S.live||busy||!S.msgs.some(m=>m.r==='u');$('r-start').textContent=S.msgs.length?'Luyện lại từ đầu':'Bắt đầu luyện'}
const turns=()=>{const a=[{role:'user',content:persona()+'\n\nHãy mở lời trước.'}];for(const m of S.msgs)if(!m.h)a.push({role:m.r==='u'?'user':'assistant',content:m.t});return a};
async function parent(){busy=true;$('r-msg').textContent='';drawLog('');rctl=new AbortController();const c=rctl;
 try{const r=await sample(turns(),{cache:false,signal:c.signal,onText:({text})=>{if(c===rctl)drawLog(text)}});if(c!==rctl)return false;S.msgs.push({r:'a',t:r.text.trim()});busy=false;drawLog();return true}
 catch(e){if(c!==rctl)return false;busy=false;$('r-msg').textContent=errMsg(e);drawLog();return false}}
/* Hai cách luyện: 'san' chạy ngay trong app, miễn phí (luyen-vai.js); 'ai' cần khoá API hoặc xem trong Claude */
const local=()=>S.mode!=='ai',wait=n=>new Promise(r=>setTimeout(r,n));
async function localSay(fn){busy=true;$('r-msg').textContent='';drawLog('');const c=rctl=new AbortController();const o=fn();await wait(Math.min(1700,500+o.say.length*9));if(c!==rctl)return;S.lv=o.st;S.msgs.push({r:'a',t:o.say});busy=false;drawLog()}
$('r-start').onclick=async()=>{const m=$('r-fmsg');rctl?.abort();S.msgs=[];S.score=null;S.lv=null;$('score').innerHTML='';const go=()=>{S.live=true;if(innerWidth<900)document.querySelector('.phone').scrollIntoView({behavior:'smooth'})};
 if(local()){m.textContent='';go();return localSay(()=>LuyenVai.start(S.r))}
 $('r-start').disabled=true;m.textContent='Đang gọi phụ huynh ảo…';await Promise.race([capS,wait(8000)]);$('r-start').disabled=false;if(!sample){m.textContent=NOAI;return}
 m.textContent='';go();if(!await parent()&&!S.msgs.length&&!busy){S.live=false;drawLog()}};
$('r-send').onclick=async()=>{const t=$('r-in').value.trim();if(!t||busy||!S.live)return;S.msgs.push({r:'u',t});$('r-in').value='';if(local())return localSay(()=>LuyenVai.reply(S.lv,t));
 if(!await parent()&&!busy&&S.msgs.at(-1)?.t===t){S.msgs.pop();$('r-in').value=t;drawLog()}};
$('r-in').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('r-send').click()}};
const talk=()=>S.msgs.filter(m=>!m.h).map(m=>(m.r==='u'?'TƯ VẤN VIÊN: ':'PHỤ HUYNH: ')+m.t).join('\n');
$('r-hint').onclick=async()=>{if(local()){S.msgs.push({r:'h',h:1,t:LuyenVai.hint(S.lv)});return drawLog()}
 busy=true;drawLog();$('r-msg').textContent='Đang nghĩ gợi ý…';try{const r=await sample(`Bạn là người kèm tư vấn viên The Dewey Schools. Viết MỘT câu trả lời mẫu (2 đến 4 câu, văn nói) cho lượt tiếp theo của tư vấn viên, rồi xuống dòng ghi "Vì sao:" và một câu giải thích.\n\nPHỤ HUYNH\n${show(RF,S.r)}\n\nCUỘC NÓI CHUYỆN\n${talk()}\n\n${KB()}\n\n${RULE}`,{cache:false});S.msgs.push({r:'h',h:1,t:'Gợi ý: '+r.text.trim()});$('r-msg').textContent=''}catch(e){$('r-msg').textContent=errMsg(e)}busy=false;drawLog()};
const xong=j=>{S.score=j;S.live=false;$('r-msg').textContent='';drawScore();$('score').scrollIntoView({behavior:'smooth',block:'start'})};
$('r-end').onclick=async()=>{if(local()){xong(LuyenVai.score(S.lv,CRI));return drawLog()}
 busy=true;drawLog();$('r-msg').textContent='Đang chấm điểm…';try{const j=await sample.json(`Chấm phần nói của tư vấn viên trong cuộc tư vấn tuyển sinh dưới đây. Nghiêm và công bằng, dựa trên lời tư vấn viên thật sự đã nói. Thông tin sai hoặc không có trong dữ liệu thì trừ điểm "Thông tin chính xác" và nêu rõ. Tiêu chí chưa có dịp thể hiện thì cho điểm thấp và nói cần làm gì.
Trả về JSON: {"nhan_xet":"2 câu","tieu_chi":[{"ten":"","diem":0-10,"ly_do":"1 câu, trích lời tư vấn viên nếu có","cau_hay_hon":"câu nói mẫu"}]} đúng 6 tiêu chí theo thứ tự: ${CRI.join('; ')}.\n\nPHỤ HUYNH\n${show(RF,S.r)}\n\nCUỘC NÓI CHUYỆN\n${talk()}\n\n${KB()}\n\n${RULE}`,{cache:false});
 if(!Array.isArray(j?.tieu_chi)||j.tieu_chi.length!==6)throw 0;xong(j)}catch(e){$('r-msg').textContent=errMsg(e)}busy=false;drawLog()};
$('r-mode').onchange=e=>{if(S.live){e.target.value=S.mode;$('r-fmsg').textContent='Bạn bấm “Kết thúc và chấm” trước khi đổi cách luyện nhé.';return}S.mode=e.target.value;save()};
const setMode=ai=>{$('r-mode').closest('label').hidden=!ai;if(!ai&&!S.live)S.mode='san';$('r-mode').value=S.mode};setMode(false);
batAI(false);const onAI=x=>{setMode(x);batAI(x)};
if(window.claude)capS.then(()=>onAI(!!sample));else fetch('/api/ai').then(r=>r.ok?r.json():{}).then(j=>onAI(!!j.ai)).catch(()=>{});
function drawScore(){const j=S.score;if(!j)return;const c=j.tieu_chi.map((x,i)=>({...x,ten:CRI[i],d:Math.max(0,Math.min(10,Math.round(+x.diem)||0))})),t=c.reduce((a,x)=>a+x.d,0);
 $('score').innerHTML=`<h2>Kết quả: ${t}/60</h2>${S.lv?'<p class="sm mut" style="margin-top:4px">Chấm tự động theo quy tắc có sẵn, dùng để tham khảo khi tập.</p>':''}<p style="margin:8px 0 6px">${esc(j.nhan_xet)}</p>`+c.map(x=>`<div class="sc"><strong class="sm">${x.ten}</strong><i><u style="width:${x.d*10}%"></u></i><b>${x.d}/10</b><p>${esc(x.ly_do)}</p><p style="color:var(--blue)"><strong>Thử nói:</strong> ${esc(x.cau_hay_hon)}</p></div>`).join('')}

/* ---------- Thư viện ---------- */
const TABS=[['pod','Điểm khác biệt'],['ct','Chương trình'],['hp','Tính chi phí']];
function drawTabs(){$('tabs').innerHTML=TABS.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${t[0]===S.tab}">${t[1]}</button>`).join('');TABS.forEach(t=>$('tab-'+t[0]).hidden=t[0]!==S.tab)}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){S.tab=b.dataset.t;save();drawTabs()}};
const tr=n=>(Math.round(n*1e6)).toLocaleString('vi-VN')+' đ';
function drawFee(){const f=S.fee;if(!FEES[f.cs].p[f.ct])f.ct=Object.keys(FEES[f.cs].p)[0];const c=FEES[f.cs],p=c.p[f.ct];if(!p.r.some(r=>r[0]===f.lv))f.lv=p.r[0][0];const r=p.r.find(r=>r[0]===f.lv);
 const o=(id,l,a,v)=>`<label class="full" for="f-${id}">${l}<select id="f-${id}" data-f="${id}">${a.map(x=>{const[k,n]=Array.isArray(x)?x:[x,x];return`<option value="${k}"${k===v?' selected':''}>${n}</option>`}).join('')}</select></label>`;
 $('feef').innerHTML=o('cs','Cơ sở',Object.keys(FEES),f.cs)+o('ct','Chương trình',Object.keys(c.p),f.ct)+o('lv','Cấp hoặc lớp',p.r.map(x=>x[0]),f.lv)+o('bus','Xe đưa đón',[['0','Không đi xe'],['1','Dưới 12 km'],['2','Từ 12 km']],f.bus)+o('bf','Ăn sáng',[['','Không'],['1','Có']],f.bf?'1':'');
 const rows=[['Học phí',r[1]],['Phí phát triển trường',p.dev],['Ăn trưa và xế (bắt buộc)',r[2]]];if(f.bf)rows.push(['Ăn sáng',p.bf]);if(f.bus!=='0')rows.push(['Xe đưa đón',c.bus[f.bus-1]]);const t=rows.reduce((a,x)=>a+x[1],0);
 $('fee-t').textContent=tr(t);$('fee-m').textContent='Khoảng '+tr(Math.round(t/12*100)/100)+' mỗi tháng nếu chia đều 12 tháng';$('fee-tb').innerHTML=rows.map(x=>`<tr><td>${x[0]}</td><td class="n">${tr(x[1])}</td></tr>`).join('')}
$('feef').onchange=e=>{const k=e.target.dataset.f;S.fee[k]=k==='bf'?!!e.target.value:e.target.value;save();drawFee();$('f-'+k).focus()};

/* ---------- Khởi động ---------- */
$('stats').innerHTML=STATS.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
$('steps').innerHTML=STEPS.map(s=>`<a href="#${s[0]}"${s[3]?` data-tool="${s[3]}"`:''}><strong>${s[1]}</strong>${s[2]}</a>`).join('');$('steps').onclick=e=>{const a=e.target.closest('[data-tool]');if(a)pick(a.dataset.tool)};
$('camp').innerHTML=CAMP.map(c=>`<div><h3>${c[0]}</h3><p class="sm mut">${c[1]}</p></div>`).join('');
$('pods').innerHTML=POD.map((p,i)=>`<button type="button" data-i="${i}"><img src="${p[4]}" alt="" style="object-position:${p[5]}"><strong>${p[3]}</strong><span>${p[0]}</span></button>`).join('');
let pi=0;const podShow=i=>{pi=(i+POD.length)%POD.length;const p=POD[pi];$('pd-img').src=p[4];$('pd-img').style.objectPosition=p[5];$('pd-n').textContent=p[0];$('pd-q').textContent=p[3];$('pd-a').textContent=p[1];$('pd-t').textContent=p[2]};
$('pods').onclick=e=>{const b=e.target.closest('button');if(b){podShow(+b.dataset.i);$('pd').showModal()}};
$('pd-x').onclick=()=>$('pd').close();$('pd-nx').onclick=()=>podShow(pi+1);$('pd').onclick=e=>{if(e.target===$('pd'))$('pd').close()};
$('prog').innerHTML=PROG.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('');
/* ---------- Trang Q&A: sửa câu hỏi và trả lời ở đây ---------- */
const QS=[['ho-so','Nhập hồ sơ','Điền thông tin gia đình và chọn điều ba mẹ mong, ba mẹ lo.','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c1-4 4.500-5.500 8-5.500s7 1.500 8 5.500'],['cong-cu','Chọn công cụ','Mở nhóm, chọn công cụ. Bài viết hiện ra ngay theo hồ sơ.','M5 4h14v16H5zM9 9h6M9 13h6M9 17h3'],['luyen-vai','Luyện vai','Trò chuyện với ba mẹ ảo, rồi bấm “Kết thúc và chấm”.','M4 5h16v11H10l-5 4v-4H4zM8.500 10.500h7'],['thu-vien','Tra thư viện','Xem câu trả lời mẫu, so chương trình và tính chi phí.','M4 5c3-1 6-.5 8 1.500C14 4.500 17 4 20 5v14c-3-1-6-.5-8 1.500-2-2-5-2.500-8-1.500zM12 6.500v14']];
const QA=[
['Hồ sơ phụ huynh',[['Có phải nhập lại hồ sơ cho từng công cụ không?','Không. Bạn nhập một lần, cả 20 công cụ cùng dùng. Riêng Luyện vai, bấm “Lấy từ Hồ sơ phụ huynh”.'],['Không có mục đúng với gia đình này thì sao?','Chọn “Khác” ở cuối danh sách rồi gõ vào ô vừa hiện ra.'],['Chuyển sang phụ huynh mới thế nào?','Vào Hồ sơ, bấm “Xoá để nhập mới”. App giữ một hồ sơ mỗi lúc, nên hãy copy hoặc tải nội dung cần dùng trước.']]],
['Công cụ soạn nội dung',[['Nội dung lấy từ đâu ra?','Mỗi công cụ có một bài viết sẵn, tự điền tên, lớp, cơ sở, điều mong, điều lo và chi phí theo Hồ sơ. Sửa Hồ sơ là bài đổi theo ngay.'],['Bài nghe chưa giống giọng của tôi?','Bấm “Copy nội dung” hoặc “Tải Word” rồi sửa lại theo lời của bạn. Một số công cụ có nút “Cách viết khác”.'],['Chữ trong ngoặc vuông là gì?','Là chỗ app chưa có dữ liệu, như ưu đãi hay lịch hẹn. Bạn điền vào trước khi gửi phụ huynh.'],['Lấy nội dung ra bằng cách nào?','Bấm “Copy nội dung” để dán vào Zalo, hoặc “Tải Word”. Cần slide thì bấm “Tải bài Trình bày (PPTX)” để có file PowerPoint 15 trang theo hồ sơ.']]],
['Luyện vai',[['Bắt đầu nhanh nhất thế nào?','Chọn một “Tình huống mẫu” rồi bấm “Bắt đầu luyện”. Ba mẹ ảo sẽ mở lời trước.'],['Ba mẹ ảo hoạt động thế nào?','Ba mẹ ảo nhận ra ý chính trong câu bạn nói, như đồng cảm, đặt câu hỏi, trả lời đúng nỗi lo hay lời mời. Hãy nói đầy đủ câu, có dấu. Đôi khi ba mẹ ảo hiểu chưa đúng ý, bạn cứ nói lại theo cách khác.'],['Đang luyện mà bí câu trả lời?','Bấm “Gợi ý cho em”. App đưa một câu mẫu và giải thích vì sao nên nói vậy.'],['Điểm được chấm thế nào?','Sáu tiêu chí, mỗi tiêu chí 10 điểm: thấu cảm, đặt câu hỏi, thông tin chính xác, nói đúng gia đình, xử lý phản đối và chốt bước tiếp theo. Mỗi tiêu chí có một câu nói hay hơn để bạn thử.']]],
['Số liệu và bảo mật',[['Số liệu trong app lấy từ đâu?','Từ website The Dewey Schools, tháng 12/2026. Hãy đối chiếu bảng phí mới nhất trước khi báo phụ huynh.'],['Tính chi phí đã gồm mọi khoản chưa?','Đã gồm học phí, phí phát triển trường, tiền ăn, xe nếu chọn. Chưa gồm phí tuyển sinh, đồng phục, sách vở và ưu đãi.'],['Thông tin tôi nhập được lưu ở đâu?','Trên trình duyệt bạn đang dùng, người khác không thấy. Vẫn không nên ghi số điện thoại hay họ tên đầy đủ của phụ huynh.']]]];
$('qs').innerHTML=QS.map(q=>`<a href="#${q[0]}"><svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${q[3]}"/></svg><strong>${q[1]}</strong><span>${q[2]}</span></a>`).join('');
$('qa').innerHTML=QA.map(([g,l])=>`<div><h2>${g}</h2><div>${l.map(x=>`<details name="qa"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></div>`).join('');
const V=['trang-chu','ho-so','cong-cu','luyen-vai','thu-vien','hoi-dap'];
function route(){const h=V.includes(location.hash.slice(1))?location.hash.slice(1):V[0];V.forEach(v=>$('v-'+v).hidden=v!==h);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(h==='cong-cu')drawTools();scrollTo(0,0)}
addEventListener('hashchange',route);
addEventListener('click',e=>document.querySelectorAll('.dd details[open]').forEach(d=>d.contains(e.target)||(d.open=false)));
addEventListener('keydown',e=>{const d=e.key==='Escape'&&document.querySelector('.dd details[open]');if(d){d.open=false;d.firstElementChild.focus()}});
const DR=['r-in'];
function boot(d){if(d?.S)S={...S,...d.S};if(!TABS.some(t=>t[0]===S.tab))S.tab='pod';drawP();drawR();drawTabs();drawFee();drawLog();drawScore();route();if(d?.dr)DR.forEach(i=>$(i).value=d.dr[i]||'')}
window.claude?.hot?.snapshot?.(()=>({S,dr:Object.fromEntries(DR.map(i=>[i,$(i).value]))}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
