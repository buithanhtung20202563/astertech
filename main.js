{
document.documentElement.classList.add('js');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---- Product ledger ---- */
const products = [
  {id:'ansbox', icon:'i-box', k:'ANSBOX · On‑prem AI Device', t:'Thiết bị AI tại biên', d:'Hộp xử lý không quạt chạy ANSMIND OS, phân tích camera, chạy LLM hoặc cả hai ngay tại cơ sở. Video không rời khỏi thiết bị.', url:'ansbox.html',
   lede:'ANSBOX là thiết bị phần cứng AI chuyên dụng trên nền Intel và NVIDIA. Mỗi địa điểm có một hộp xử lý độc lập; thêm hộp khi cần thêm năng lực, tất cả hiện trên một bảng điều khiển.',
   list:['16–32 camera mỗi hộp, tuỳ độ phân giải và số tác vụ; mở rộng tới hàng nghìn camera','Vẫn hoạt động khi mất Internet, chỉ cần cổng HTTPS 443 ra ngoài, có đường dự phòng 4G/LTE','Cổng I/O điều khiển rơ‑le, còi báo động, khoá cửa; cầu nối mTLS tới hệ thống báo cháy, kiểm soát ra vào, BMS','Tự khởi động, tự cập nhật, watchdog tự phục hồi, sao lưu và khôi phục cấu hình','Mã hoá khi lưu và khi truyền, xác thực 2 lớp, phân quyền 3 cấp, nhật ký kiểm toán đầy đủ'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor"><rect x="30" y="30" width="140" height="64" rx="10" opacity=".6"/><path d="M30 46h140" opacity=".25"/><path d="M48 70h30M48 80h18" stroke-width="2" opacity=".55"/><circle cx="146" cy="72" r="7" opacity=".8"/><path d="M50 94v10M150 94v10" opacity=".4"/><path d="M60 18h80" stroke-dasharray="3 6" opacity=".35"/></svg>'},
  {id:'ansmind', icon:'i-brain', k:'ANSMIND · Vision × LLM OS', t:'Hệ điều hành AI', d:'Kết hợp thị giác máy tính với mô hình ngôn ngữ lớn riêng tư: hỏi camera bằng ngôn ngữ tự nhiên và nhận câu trả lời ngay trên thiết bị.', url:'ansmind.html',
   lede:'ANSMIND chạy trên ANSBOX, gồm năm nhóm năng lực: See (thị giác), Think (LLM cục bộ), Interact (cảm biến, thiết bị), Extend (tác vụ mới, RAG, MCP) và Integrate (chatbot web, CMS, ứng dụng di động, API mở).',
   list:['Trò chuyện và hỏi bằng giọng nói với dữ liệu camera; tìm sự kiện bằng câu mô tả thông thường','LLM tự viết mô tả sự kiện và báo cáo cuối ngày, đánh dấu các bất thường','25+ tác vụ AI dựng sẵn: biển số, vượt đèn đỏ, ngược chiều, mũ bảo hiểm, đỗ xe trái phép, lấn chiếm lòng lề đường; khoanh vùng, đặt ngưỡng và lịch chạy cho từng camera','Đẩy sự kiện sang VMS, NVR, ERP, SCADA qua REST API, MQTT và webhook','Designer kéo‑thả với hơn 100 template; dashboard tuỳ biến bằng lưới và widget','Không phí cloud theo từng camera; ứng dụng cho Windows, macOS, Linux, iPhone, iPad, Android','Bản quyền linh hoạt: theo tác vụ hoặc theo thiết bị, mua vĩnh viễn hoặc thuê bao'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor"><circle cx="70" cy="60" r="34" opacity=".45"/><circle cx="70" cy="60" r="12" opacity=".8"/><path d="M118 38h60a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6h-34l-14 12V72h-12a6 6 0 0 1-6-6V44a6 6 0 0 1 6-6Z" opacity=".55"/><path d="M130 50h40M130 60h26" opacity=".35"/><path d="M104 60h8" stroke-dasharray="2 4" opacity=".5"/></svg>'},
  {id:'ansts', icon:'i-target', k:'ANSTS · Training Studio', t:'Xưởng huấn luyện mô hình', d:'Tự gán nhãn, huấn luyện và tối ưu mô hình AI cho bài toán riêng mà không cần đội ngũ khoa học dữ liệu. Ảnh, nhãn và mô hình đều ở tại chỗ.', url:'ansts.html',
   lede:'ANSTS chạy trên máy của bạn với GPU NVIDIA, theo quy trình 5 bước: nạp dữ liệu, cấu hình, huấn luyện, đánh giá và xuất, kiểm thử. Mô hình xuất ra dùng được ngay trong ANSMIND, LabVIEW và máy chủ Intel/NVIDIA.',
   list:['5 loại mô hình: phát hiện đối tượng, phát hiện có hướng, phân loại, phân đoạn, phát hiện bất thường','Công cụ gán nhãn tích hợp, tự động gán nhãn bằng mô hình có sẵn để rút ngắn thời gian','Nhập dữ liệu YOLO, Pascal VOC, COCO; tăng cường dữ liệu bằng cắt ô, xoay, lật, chỉnh sáng','Biểu đồ độ chính xác, loss và ma trận nhầm lẫn trực tiếp; tự dừng khi mô hình hết cải thiện'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M20 100h170M20 100V16" opacity=".3"/><path d="M24 30c20 2 30 34 50 46s40 14 70 16 40 2 46 2" stroke-width="2" opacity=".8"/><path d="M24 92c24-4 34-34 56-48s52-18 104-20" stroke-dasharray="3 5" opacity=".45"/></svg>'},
  {id:'anscms', icon:'i-grid', k:'ANSCMS · Centralised Management', t:'Quản trị tập trung', d:'Quản lý tổ chức, địa điểm, thiết bị, ứng dụng AI, người dùng và phân quyền trên một giao diện web, từ một hộp ANSBOX đến cả mạng lưới toàn quốc.', url:'anscms.html',
   lede:'ANSCMS gom bốn loại tài nguyên về một nơi: tổ chức và địa điểm, thiết bị ANSBOX, ứng dụng AI, người dùng và vai trò. Có thể dùng độc lập hoặc kết hợp với ANSMIND và ANSBOX.',
   list:['Gán thiết bị cho tổ chức, địa điểm bằng mã QR; theo dõi CPU, GPU, VRAM, bộ nhớ, firmware','Cập nhật mô hình và phần mềm từ xa cho toàn bộ thiết bị bằng một thao tác','Bật ứng dụng theo từng tổ chức (ví dụ ANSCAMPUS); mời thành viên và phân vai trò','Triển khai trên ANS Cloud, hoặc on‑premise và private cloud cho dự án quy mô lớn'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor"><circle cx="100" cy="60" r="12" opacity=".85"/><g opacity=".45"><circle cx="40" cy="30" r="7"/><circle cx="160" cy="28" r="7"/><circle cx="36" cy="92" r="7"/><circle cx="164" cy="92" r="7"/></g><path d="M47 33 89 54M153 31l-42 23M43 89l46-23M157 89l-46-23" opacity=".3"/></svg>'},
  {id:'apps', icon:'i-apps', k:'AI Apps', t:'Ứng dụng AI dựng sẵn', d:'Ứng dụng hoàn chỉnh chạy trên ANSMIND: trợ lý học tập ANSCAMPUS, trợ lý phân tích hồ sơ vụ án, chatbot website, trình thuyết trình tự động và nhiều hơn nữa.', url:'ansmind.html',
   lede:'Danh mục ứng dụng giúp đưa LLM cục bộ vào công việc hằng ngày mà không phải xây từ đầu. Có thể kết hợp tác vụ thị giác, LLM và RAG để tạo ứng dụng riêng.',
   list:['ANSCAMPUS: trợ lý học tập nhiều môn, điểm danh khuôn mặt, cảnh báo an toàn học đường, dashboard cho phụ huynh','Legal Case Assistant: OCR và LLM đọc, tóm tắt, tìm điểm mâu thuẫn trong hồ sơ vụ án, hoàn toàn on‑premise','Website Chatbot: tuỳ chỉnh giao diện, hành vi, nhúng vào website bằng một đoạn mã','Presenter: nhập file .pptx, tự thuyết trình và trả lời câu hỏi rảnh tay','ANSMIND Coder, chép lời hội thoại, chấm công nhân viên'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor"><rect x="30" y="18" width="38" height="38" rx="9" opacity=".7"/><rect x="82" y="18" width="38" height="38" rx="9" opacity=".45"/><rect x="134" y="18" width="38" height="38" rx="9" opacity=".3"/><rect x="30" y="66" width="38" height="38" rx="9" opacity=".3"/><rect x="82" y="66" width="38" height="38" rx="9" opacity=".7"/><rect x="134" y="66" width="38" height="38" rx="9" opacity=".45"/></svg>'},
  {id:'labview', icon:'i-plug', k:'LabVIEW Integration · ANSDL', t:'Tích hợp NI LabVIEW', d:'Bộ toolkit ANSDL đưa AI thị giác vào bảng Functions của LabVIEW: kéo VI dựng sẵn vào sơ đồ, đưa ảnh vào và nhận về đối tượng, văn bản, JSON để dùng ngay trên dây chuyền.', url:'labview.html',
   lede:'Dành cho kỹ sư đo lường, kiểm thử và tự động hoá đang làm việc với NI LabVIEW. Không phải xây lại hệ thống: thêm AI vào ứng dụng LabVIEW đang chạy và nối kết quả thẳng vào PLC, DAQ và hệ thống điều khiển sẵn có.',
   list:['8 toolkit, cấp bản quyền riêng từng bộ: ANNHUB‑LV, DLHUB‑LV, ODHUB‑LV, ANSTS, ANSFR (khuôn mặt), ANSOCR (nhận dạng chữ), ANSALPR (biển số), ANSCV (camera và xử lý ảnh)','VI dựng sẵn theo mẫu khởi tạo → suy luận → giải phóng; ngưỡng điểm, NMS và độ tin cậy là đầu vào chỉnh được, có VI vẽ ảnh và khung bao','Mô hình sẵn có: YOLO v4, v8, v9, phân đoạn SAM, khuôn mặt, tư thế người, OCR đa ngôn ngữ, biển số, học chuyển giao','Chạy trên GPU Intel hoặc NVIDIA, tối ưu bằng TensorRT; mô hình tự huấn luyện trong ANSTS dùng được ngay','Kiểm tra chất lượng bằng thị giác máy trên dây chuyền: phát hiện lỗi, đọc mã, xác minh linh kiện','Ví dụ chạy sẵn trong NI Example Finder; mô hình ANNHUB, DLHUB, ODHUB đời trước vẫn tương thích','Đội ngũ ANSCENTER có các LabVIEW Champion chuyên tích hợp kiểm thử, đo lường và tự động hoá'],
   art:'<svg viewBox="0 0 200 120" fill="none" stroke="currentColor"><rect x="22" y="34" width="46" height="52" rx="5" opacity=".6"/><rect x="132" y="34" width="46" height="52" rx="5" opacity=".6"/><path d="M68 50h24v20h40M68 72h14V50" opacity=".4"/><circle cx="92" cy="50" r="3" fill="currentColor" stroke="none"/><circle cx="132" cy="70" r="3" fill="currentColor" stroke="none"/></svg>'}
];
/* English copy for products and sectors */
const productsEN = {
  ansbox:{t:'Edge AI device', d:'Fanless box running ANSMIND OS that analyses cameras, runs an LLM or both, right on your premises. Video never leaves the device.',
   lede:'ANSBOX is purpose‑built AI hardware on Intel and NVIDIA platforms. Each site gets its own independent box; add boxes when you need more capacity, all visible on one dashboard.',
   list:['16–32 cameras per box depending on resolution and tasks; scales to thousands of cameras','Keeps working offline, needs only outbound HTTPS on port 443, with 4G/LTE backup','I/O ports to drive relays, sirens and door locks; mTLS bridge to fire panels, access control and BMS','Auto‑start, automatic updates, self‑healing watchdog, configuration backup and restore','Encryption at rest and in transit, two‑factor sign‑in, three‑tier roles, full audit logs']},
  ansmind:{t:'AI operating system', d:'Combines computer vision with a private large language model: ask your cameras questions in plain language and get answers right on the device.',
   lede:'ANSMIND runs on ANSBOX with five capability groups: See (vision), Think (local LLM), Interact (sensors and devices), Extend (new tasks, RAG, MCP) and Integrate (web chatbot, CMS, mobile apps, open API).',
   list:['Chat and voice queries over camera data; search events with an everyday description','The LLM writes event descriptions and end‑of‑day reports, flagging anomalies','25+ built‑in AI tasks: plates, red‑light, wrong‑way, helmets, illegal parking, road encroachment; zones, thresholds and schedules per camera','Push events to VMS, NVR, ERP and SCADA via REST API, MQTT and webhooks','Drag‑and‑drop Designer with 100+ templates; customisable grid and widget dashboards','No per‑camera cloud fees; apps for Windows, macOS, Linux, iPhone, iPad and Android','Flexible licensing: per task or per device, perpetual or subscription']},
  ansts:{t:'Model training studio', d:'Label, train and optimise AI models for your own problems without a data science team. Images, labels and models all stay on site.',
   lede:'ANSTS runs on your own machine with an NVIDIA GPU, in five steps: load data, configure, train, evaluate and export, test. Exported models work directly in ANSMIND, LabVIEW and Intel/NVIDIA servers.',
   list:['5 model types: object detection, oriented detection, classification, segmentation, anomaly detection','Built‑in labelling tool, plus auto‑labelling with a pre‑trained model to save time','Imports YOLO, Pascal VOC and COCO datasets; augmentation by tiling, rotation, flip and brightness','Live accuracy, loss and confusion‑matrix charts; stops automatically when the model stops improving']},
  anscms:{t:'Centralised management', d:'Manage organisations, sites, devices, AI apps, users and roles from one web console, from a single ANSBOX to a nationwide network.',
   lede:'ANSCMS brings four resource types into one place: organisations and sites, ANSBOX devices, AI applications, and users and roles. Use it on its own or with ANSMIND and ANSBOX.',
   list:['Assign devices to organisations and sites by QR code; monitor CPU, GPU, VRAM, memory and firmware','Update models and software across every device in one action','Enable apps per organisation (for example ANSCAMPUS); invite members and assign roles','Runs on ANS Cloud, or on‑premise and private cloud for large projects']},
  apps:{t:'Ready‑made AI apps', d:'Complete applications on ANSMIND: the ANSCAMPUS study assistant, a legal case assistant, a website chatbot, an automatic presenter and more.',
   lede:'The app catalogue puts the local LLM to work every day without building from scratch. Combine vision tasks, the LLM and RAG to create your own apps.',
   list:['ANSCAMPUS: multi‑subject study assistant, face‑recognition attendance, school safety alerts, parent dashboards','Legal Case Assistant: OCR and LLM read, summarise and find contradictions in case files, fully on‑premise','Website Chatbot: customise branding and behaviour, embed with one snippet','Presenter: import a .pptx and get an auto‑narrated slideshow with hands‑free Q&A','ANSMIND Coder, conversation transcription, employee attendance']},
  labview:{t:'NI LabVIEW integration', d:'ANSDL toolkits add computer vision to the LabVIEW Functions palette: drop a ready‑made VI into your diagram, feed in an image and get objects, text and JSON back for use on the line.',
   lede:'For test, measurement and automation engineers working in NI LabVIEW. No rebuild needed: add AI to the LabVIEW application you already run and wire the results straight into your existing PLCs, DAQ and control systems.',
   list:['8 separately licensed toolkits: ANNHUB‑LV, DLHUB‑LV, ODHUB‑LV, ANSTS, ANSFR (face recognition), ANSOCR (OCR), ANSALPR (licence plates), ANSCV (cameras and CV tools)','Ready‑made VIs follow a create → inference → destroy pattern; score, NMS and confidence thresholds are exposed as inputs, with helper VIs to draw images and boxes','Available models: YOLO v4, v8 and v9, SAM segmentation, face detection, human pose, multilingual OCR, licence plates, transfer learning','Runs on Intel or NVIDIA GPUs with TensorRT optimisation; models you train in ANSTS work straight away','Inline machine‑vision QC on the production floor: defect detection, code reading, part verification','Ready‑to‑run examples in NI Example Finder; earlier ANNHUB, DLHUB and ODHUB models remain compatible','ANSCENTER’s team includes LabVIEW Champions specialising in test, measurement and automation integration']}
};
const sectorsEN = [
  {t:'Traffic & public space', inds:'Smart traffic · Transport · Parking',
   d:'Control rooms have hundreds of cameras but not enough people to watch them 24/7. AI reads plates, captures violations and automates parking and barrier access.',
   tasks:['Licence plate recognition','Red‑light running','Wrong‑way driving','No helmet','Illegal parking','Road encroachment','Oversized cargo','Traffic density','UAV monitoring']},
  {t:'Security & public sector', inds:'Wards & communes · Banking & ATM · Corrections · Events',
   d:'Helps local authorities and security units keep order, trace incidents and spot fires early. LLM assistants process large case files while keeping them confidential.',
   tasks:['Fire & smoke alerts','Weapon detection','Intrusion','Face covering at ATMs','Face recognition','Crowd management','Search by colour','Illegal dumping']},
  {t:'Safety & industry', inds:'Manufacturing · Construction · Warehousing',
   d:'Watches production lines continuously, checks SOP compliance and flags wrong operations and safety violations the moment they happen.',
   tasks:['PPE compliance','Forklift danger zones','SOP compliance','Falls','Safe walkways','Defect detection','Thermal cameras','Sensor fusion']},
  {t:'People & services', inds:'Education (ANSCAMPUS) · Retail · Hospitality · Hospitals · Residential',
   d:'Face‑recognition attendance, school safety, customer behaviour analytics, patient fall detection and residential access control.',
   tasks:['Face attendance','AI study assistant','People counting','Heatmaps','Dwell time','VIP welcome','Patient falls','Access control']}
];
let lang = 'vi';
try { if (localStorage.getItem('astertech-lang') === 'en') lang = 'en'; } catch (e) {}
const en = () => lang === 'en';
const LP = p => en() ? {...p, ...productsEN[p.id]} : p;

const renderLedger = again => { $('#ledger').innerHTML = products.map((q,i) => { const p = LP(q); return `
  <article class="card${again ? '' : ' reveal'}" style="--d:${i}">
    <button class="card__hit" type="button" data-p="${p.id}" aria-haspopup="dialog" aria-label="${en() ? 'Learn more' : 'Tìm hiểu thêm'}: ${esc(p.t)}"></button>
    <span class="card__no" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
    <span class="card__icon" aria-hidden="true"><svg class="icon"><use href="#${p.icon}"/></svg></span>
    <div class="card__body">
      <p class="card__kicker">${esc(p.k)}</p>
      <h3>${esc(p.t)}</h3>
      <p>${esc(p.d)}</p>
      <span class="card__more" aria-hidden="true">${en() ? 'Learn more' : 'Tìm hiểu thêm'}<svg viewBox="0 0 16 16"><path d="M3 8h9M8.5 4 12.5 8l-4 4"/></svg></span>
    </div>
    <div class="card__art" aria-hidden="true">${p.art}</div>
  </article>`; }).join(''); };

/* ---- Sectors ---- */
const sectors = [
  {icon:'i-road', k:'Traffic & Public Space', t:'Giao thông & không gian công cộng', inds:'Giao thông thông minh · Vận tải · Bãi đỗ xe',
   d:'Trung tâm điều hành có hàng trăm camera nhưng không đủ người xem 24/7. AI đọc biển số, bắt lỗi vi phạm và tự động hoá bãi xe, barie ra vào.',
   tasks:['Nhận diện biển số','Vượt đèn đỏ','Đi ngược chiều','Không đội mũ bảo hiểm','Đỗ xe trái phép','Lấn chiếm lòng lề đường','Hàng hoá quá khổ','Mật độ giao thông','Giám sát bằng UAV']},
  {icon:'i-shield', k:'Security & Public Sector', t:'An ninh & khu vực công', inds:'Phường xã · Ngân hàng & ATM · Trại giam · Sự kiện',
   d:'Hỗ trợ chính quyền địa phương và đơn vị an ninh giám sát trật tự, truy vết sự việc, phát hiện cháy sớm. Trợ lý LLM giúp xử lý hồ sơ lớn mà vẫn giữ bí mật.',
   tasks:['Cảnh báo cháy, khói','Phát hiện vũ khí','Xâm nhập vùng cấm','Che mặt tại ATM','Nhận diện khuôn mặt','Quản lý đám đông','Truy vết theo màu sắc','Xả rác trái phép']},
  {icon:'i-helmet', k:'Safety & Industry', t:'An toàn & công nghiệp', inds:'Sản xuất · Xây dựng · Kho vận',
   d:'Giám sát dây chuyền liên tục, kiểm tra tuân thủ quy trình chuẩn (SOP), phát hiện thao tác sai và vi phạm an toàn lao động ngay khi xảy ra.',
   tasks:['Bảo hộ PPE','Vùng nguy hiểm xe nâng','Tuân thủ SOP','Té ngã','Lối đi an toàn','Phát hiện lỗi sản phẩm','Camera nhiệt','Kết hợp cảm biến']},
  {icon:'i-users', k:'People & Service', t:'Con người & dịch vụ', inds:'Giáo dục (ANSCAMPUS) · Bán lẻ · Khách sạn · Bệnh viện · Khu dân cư',
   d:'Điểm danh bằng khuôn mặt, an toàn học đường, phân tích hành vi khách hàng, phát hiện bệnh nhân té ngã và kiểm soát ra vào khu dân cư.',
   tasks:['Điểm danh khuôn mặt','Trợ lý học tập AI','Đếm lượt người','Bản đồ nhiệt','Thời gian dừng','Đón khách VIP','Bệnh nhân té ngã','Kiểm soát ra vào']}
];
const renderSectors = again => { $('#sectors').innerHTML = sectors.map((q,i) => { const s = en() ? {...q, ...sectorsEN[i]} : q; return `
  <article class="sector${again ? '' : ' reveal'}" style="--d:${i}">
    <div class="sector__head"><span class="sector__icon" aria-hidden="true"><svg class="icon"><use href="#${s.icon}"/></svg></span>
      <div><p class="sector__k">${esc(s.k)}</p><h3>${esc(s.t)}</h3></div></div>
    <p class="sector__inds">${esc(s.inds)}</p>
    <p>${esc(s.d)}</p>
    <ul class="chips">${s.tasks.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  </article>`; }).join(''); };
renderLedger(false); renderSectors(false);

/* ---- Dialog ---- */
const dlg = $('#dlg');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  const q = products.find(x => x.id === b.dataset.p); if (!q) return;
  const p = LP(q);
  $('#dlgKicker').textContent = p.k;
  $('#dlgTitle').textContent = p.t;
  $('#dlgLede').textContent = p.lede;
  $('#dlgList').innerHTML = p.list.map(x => `<li>${esc(x)}</li>`).join('');
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
});
$('#dlgClose').addEventListener('click', () => dlg.close());
$('#dlgCta').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---- Nav: scrolled state + active link ---- */
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 12);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
const links = [...document.querySelectorAll('.nav__links a')];
const spy = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
}), {rootMargin:'-45% 0px -50% 0px'}) : null;
/* Only in-page hash links target an element. Pretty URLs (e.g. /partner-program)
   are not valid CSS selectors, so ignore them here instead of throwing. */
links.forEach(a => {
  const href = a.getAttribute('href') || '';
  if (!href.startsWith('#') || href.length < 2) return;
  const s = document.getElementById(href.slice(1));
  if (s && spy) spy.observe(s);
});

/* ---- Mobile sheet ---- */
const burger = $('#burger'), sheet = $('#sheet');
const setSheet = open => { sheet.classList.toggle('is-open', open); sheet.setAttribute('aria-hidden', String(!open)); burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', en() ? (open ? 'Close menu' : 'Open menu') : (open ? 'Đóng menu' : 'Mở menu')); };
burger.addEventListener('click', () => setSheet(!sheet.classList.contains('is-open')));
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a')) setSheet(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setSheet(false); });

/* ---- Reveal on scroll ---- */
const revealEls = [...document.querySelectorAll('.reveal')];
let rv = null;
const markRevealed = el => {
  if (!el.classList.contains('is-in')) el.classList.add('is-in');
  if (rv) rv.unobserve(el);
  /* Drop the reveal class once the entrance finishes so hover/3D transitions
     are no longer slowed down by the stagger delay. */
  setTimeout(() => el.classList.remove('reveal'), 1300);
};
if ('IntersectionObserver' in window) {
  rv = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) markRevealed(en.target);
  }), {threshold:.08, rootMargin:'0px 0px -4% 0px'});
  revealEls.forEach(el => rv.observe(el));
} else {
  revealEls.forEach(el => el.classList.remove('reveal'));
}
/* Safety net: reveal anything already in the viewport (hash jump, restored scroll, missed entries) */
let revealTick = 0;
const revealAudit = () => {
  revealTick = 0;
  const vh = innerHeight || document.documentElement.clientHeight || 800;
  revealEls.forEach(el => {
    if (el.classList.contains('is-in')) return;
    const r = el.getBoundingClientRect();
    if (r.top < vh * .96 && r.bottom > 0) markRevealed(el);
  });
};
const queueRevealAudit = () => { if (!revealTick) revealTick = requestAnimationFrame(revealAudit); };
addEventListener('scroll', queueRevealAudit, {passive:true});
addEventListener('resize', queueRevealAudit, {passive:true});
addEventListener('load', () => { revealAudit(); setTimeout(revealAudit, 350); });
if (location.hash) setTimeout(revealAudit, 120);

/* ---- Anchor links arriving from another page (e.g. /#lifecycle) ---- */
const settleHash = () => {
  if (!location.hash || location.hash.length < 2) return;
  const el = document.getElementById(location.hash.slice(1));
  if (!el) return;
  const navH = nav ? nav.getBoundingClientRect().height : 68;
  const top = Math.max(0, el.getBoundingClientRect().top + scrollY - navH - 24);
  if (Math.abs(scrollY - top) > 6) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }
  revealAudit();
};
if (location.hash) {
  addEventListener('load', settleHash, {once:true});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(settleHash).catch(() => {});
  setTimeout(settleHash, 260);
}
addEventListener('hashchange', () => setTimeout(revealAudit, 350));

/* ---- 3D pointer tilt for platform cards + lifecycle stages ---- */
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (finePointer.matches && !reduceMotion.matches) {
  const bindTilt = (groupSel, itemSel, max) => {
    const group = document.querySelector(groupSel);
    if (!group) return;
    let prev = null;
    const reset = el => {
      if (!el) return;
      el.classList.remove('is-tilting');
      ['--rx','--ry','--mx','--my'].forEach(v => el.style.removeProperty(v));
    };
    group.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const el = e.target.closest(itemSel);
      if (prev && prev !== el) reset(prev);
      prev = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) - .5;
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) - .5;
      el.classList.add('is-tilting');
      el.style.setProperty('--ry', (px * max * 2).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-py * max * 2).toFixed(2) + 'deg');
      el.style.setProperty('--mx', ((px + .5) * 100).toFixed(1) + '%');
      el.style.setProperty('--my', ((py + .5) * 100).toFixed(1) + '%');
    });
    group.addEventListener('pointerleave', () => { reset(prev); prev = null; });
    group.addEventListener('pointercancel', () => { reset(prev); prev = null; });
  };
  bindTilt('#ledger', '.card', 2.2);
  bindTilt('#lifecycle .lc', '.stage', 5);
}

/* ---- Carousel (native scroll-snap) ---- */
const vp = $('#viewport'), slides = [...vp.querySelectorAll('.slide')], dots = $('#dots');
dots.innerHTML = slides.map((_,i) => `<button class="dot${i?'':' is-active'}" type="button" role="tab" aria-selected="${!i}" aria-label="Bước ${i+1}"></button>`).join('');
const dotEls = [...dots.children];
let cur = 0;
const go = i => { cur = Math.max(0, Math.min(slides.length - 1, i)); vp.scrollTo({left: slides[cur].offsetLeft - slides[0].offsetLeft, behavior:'smooth'}); };
dotEls.forEach((d,i) => d.addEventListener('click', () => go(i)));
$('#prev').addEventListener('click', () => go(cur - 1));
$('#next').addEventListener('click', () => go(cur + 1));
vp.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
vp.addEventListener('scroll', () => {
  const i = Math.round(vp.scrollLeft / (slides[0].offsetWidth + 26));
  if (i !== cur) cur = i;
  dotEls.forEach((d,j) => { d.classList.toggle('is-active', j === i); d.setAttribute('aria-selected', String(j === i)); });
}, {passive:true});

/* ---- Form ---- */
const form = $('#form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const req = ['#f-name','#f-email','#f-msg'].map(s => $(s));
  let ok = true;
  req.forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
    f.setAttribute('aria-invalid', String(bad)); if (bad) ok = false;
  });
  $('#formErr').hidden = ok; $('#formOk').hidden = !ok;
  if (ok) { form.reset(); req.forEach(f => f.removeAttribute('aria-invalid')); }
  else form.querySelector('[aria-invalid="true"]').focus();
});
form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) e.target.removeAttribute('aria-invalid'); });

/* ---- Language switch (VI / EN) ---- */
const META = {
  vi: {title: document.title, desc: document.querySelector('meta[name=description]').content},
  en: {title: 'AsterTech — ANSCENTER AI solutions distributor in Vietnam',
       desc: 'AsterTech distributes ANSCENTER’s complete AI ecosystem in Vietnam: ANSBOX, ANSMIND, ANSTS and ANSCMS. Computer vision and LLMs running 100% on‑premise on the cameras you already own.'}
};
const ARIA = {
  vi: {prev:'Bước trước', next:'Bước sau', step:'Bước', dots:'Chọn bước', close:'Đóng', nav:'Điều hướng chính', skipTo:'Bỏ qua điều hướng'},
  en: {prev:'Previous step', next:'Next step', step:'Step', dots:'Choose a step', close:'Close', nav:'Main navigation', skipTo:'Skip to content'}
};
const viText = new Map(), viPh = new Map(), viAria = new Map();
document.querySelectorAll('[data-aria-en]').forEach(el => viAria.set(el, el.getAttribute('aria-label')));
document.querySelectorAll('[data-i18n]').forEach(el => viText.set(el, el.innerHTML));
document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el => viPh.set(el, el.placeholder));
const applyLang = (l, rerender) => {
  lang = l;
  const E = l === 'en';
  document.documentElement.lang = l;
  viText.forEach((vi, el) => { const v = E ? I18N_EN[el.dataset.i18n] : vi; if (v != null) el.innerHTML = v; });
  viAria.forEach((vi, el) => el.setAttribute('aria-label', E ? el.dataset.ariaEn : vi));
  viPh.forEach((vi, el) => { el.placeholder = E ? (PH_EN[el.id] ?? vi) : vi; });
  document.title = META[l].title;
  document.querySelector('meta[name=description]').content = META[l].desc;
  const a = ARIA[l];
  $('#prev').setAttribute('aria-label', a.prev); $('#next').setAttribute('aria-label', a.next);
  dots.setAttribute('aria-label', a.dots);
  dotEls.forEach((d,i) => d.setAttribute('aria-label', `${a.step} ${i+1}`));
  $('#dlgClose').setAttribute('aria-label', a.close);
  document.querySelector('.nav__links').setAttribute('aria-label', a.nav);
  setSheet(sheet.classList.contains('is-open'));
  if (rerender) { renderLedger(true); renderSectors(true); if (dlg.open) dlg.close(); }
  document.querySelectorAll('.lang').forEach(g => g.dataset.lang = l);
  document.querySelectorAll('button[data-lang]').forEach(b => {
    const on = b.dataset.lang === l;
    b.classList.toggle('is-active', on);
    if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(on));
  });
  try { localStorage.setItem('astertech-lang', l); } catch (e) {}
};
document.querySelectorAll('button[data-lang]').forEach(b => b.addEventListener('click', () => {
  const l = b.dataset.lang;
  if (l === lang) return;
  const root = document.documentElement;
  root.classList.add('is-switching');
  setTimeout(() => { applyLang(l, true); root.classList.remove('is-switching'); }, 160);
}));
if (lang === 'en') applyLang('en', false);
}
