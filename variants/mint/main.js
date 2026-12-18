/* =========================================================
   AsterTech.vn — interaction layer
   i18n · nav · reveals · spotlight · draggable carousel
   ========================================================= */
(function () {
  "use strict";

  var html = document.documentElement;
  html.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------
     1. Bilingual content
     --------------------------------------------------------- */
  var I18N = {
    vi: {
      "meta.title": "AsterTech — Giải bài toán khó nhất của hard-tech",
      "meta.desc":
        "AsterTech kết hợp phần cứng tiên tiến và phần mềm AI/ML để tạo ra giải pháp cho hệ thống trọng yếu: siêu thanh, vi điện tử, vật liệu chiến lược, kỹ thuật số và năng lượng sạch.",

      "a11y.skip": "Bỏ qua điều hướng",

      "nav.capabilities": "Năng lực",
      "nav.platform": "Nền tảng",
      "nav.divisions": "Bộ phận",
      "nav.lab": "Lab",
      "nav.contact": "Liên hệ",
      "nav.cta": "Đặt lịch",

      "hero.eyebrow": "Dayton, Ohio · Kỹ thuật cho hệ thống trọng yếu",
      "hero.h1a": "Giải bài toán khó nhất",
      "hero.h1b": "của hard-tech.",
      "hero.lede":
        "AsterTech kết hợp phần cứng tiên tiến và phần mềm AI/ML để tạo ra giải pháp cho các hệ thống trọng yếu — từ siêu thanh, vi điện tử đến chuỗi cung ứng vật liệu chiến lược.",
      "hero.cta1": "Đặt lịch trao đổi",
      "hero.cta2": "Khám phá năng lực",

      "stats.1k": "Đối tác nghiên cứu",
      "stats.2k": "Lĩnh vực R&D",
      "stats.3k": "Bộ phận tích hợp",

      "partners.label":
        "Đồng hành cùng các viện nghiên cứu và đối tác công nghiệp",

      "cap.eyebrow": "Năng lực",
      "cap.h2": "Từ phân tử đến hệ thống.",
      "cap.lede":
        "Bảy lĩnh vực, một đội ngũ. Chúng tôi đi trọn đường từ thiết kế vật liệu, chế tạo linh kiện đến hệ thống đã được kiểm chứng.",

      "cap.def.k": "Defense",
      "cap.def.t": "Đổi mới lấy nhiệm vụ làm trọng tâm",
      "cap.def.d":
        "Bắt đầu từ bài toán khó nhất của khách hàng, rồi làm ngược lại để tìm ra công nghệ có thể giải nó.",

      "cap.hyp.k": "Hypersonics",
      "cap.hyp.t": "Siêu thanh",
      "cap.hyp.d":
        "Khoa học tiên tiến, chế tạo chính xác và mô hình hoá động lực học cho tốc độ lẫn độ chính xác vượt trội.",

      "cap.micro.k": "Microelectronics",
      "cap.micro.t": "Vi điện tử",
      "cap.micro.d":
        "Kỹ thuật quy trình cho các node bán dẫn thu nhỏ, kèm giải pháp bảo mật chuỗi cung ứng.",

      "cap.mat.k": "Critical Materials",
      "cap.mat.t": "Chuỗi cung ứng vật liệu chiến lược",
      "cap.mat.d":
        "Giải pháp tích hợp phần cứng và phần mềm để vận hành chuỗi cung ứng an toàn, minh bạch và hiệu quả.",

      "cap.dig.k": "Digital Engineering",
      "cap.dig.t": "Kỹ thuật số",
      "cap.dig.d":
        "Nền tảng “digital triplet” do AI dẫn dắt — vượt ra ngoài khuôn khổ digital twin hiện nay.",

      "cap.nrg.k": "Clean Energy",
      "cap.nrg.t": "Năng lượng sạch",
      "cap.nrg.d":
        "Công nghệ mặt trời chi phí thấp thế hệ mới, giải bài toán nguyên liệu và xử lý độc chất.",

      "cap.xr.k": "AR · VR",
      "cap.xr.t": "Đào tạo nhập vai",
      "cap.xr.d":
        "Trải nghiệm huấn luyện tương tác dùng thực tế ảo và tăng cường, giúp nâng cao kỹ năng và khả năng ghi nhớ trong nhiều ngành.",
      "cap.more": "Tìm hiểu thêm",
      "dlg.close": "Đóng",
      "dlg.sub": "Chúng tôi làm gì",
      "dlg.cta": "Đặt lịch trao đổi",
      "dlg.ext": "Xem trên astertechs.com",

      "plat.eyebrow": "Digital Engineering",
      "plat.h2": "Một bản sao số biết nghĩ trước.",
      "plat.lede":
        "Digital triplet của AsterTech không chỉ mô phỏng hệ thống. Nó dự đoán điều gì sắp xảy ra, đề xuất thay đổi và học lại từ mỗi vòng thiết kế.",
      "plat.s1.t": "Mô phỏng",
      "plat.s1.d":
        "Mô hình đa vật lý chạy song song với phần cứng thật, cập nhật theo thời gian thực thay vì chờ một lần chạy thử.",
      "plat.s2.t": "Dự đoán",
      "plat.s2.d":
        "Mô hình AI dự báo hỏng hóc, độ bền và dung sai trước khi một chi tiết được chế tạo — tiết kiệm cả tháng thử nghiệm.",
      "plat.s3.t": "Ra quyết định",
      "plat.s3.d":
        "Đề xuất tham số thiết kế và tự động cân bằng đánh đổi giữa khối lượng, nhiệt và chi phí — con người vẫn là người chốt.",
      "plat.hint": "Kéo để khám phá",

      "div.eyebrow": "Hai bộ phận, một hệ thống",
      "div.h2": "Phần cứng và phần mềm, không tách rời.",
      "div.lede":
        "Đội ngũ vật liệu và đội ngũ AI ngồi cùng một bàn. Đó là lý do một thay đổi thiết kế có thể đi từ wafer đến mô hình trong cùng một tuần.",

      "div.hw.tag": "Hardware",
      "div.hw.t": "Khoa học vật liệu tiên tiến",
      "div.hw.d":
        "Phát triển vật liệu, chi tiết và linh kiện mới — hoặc nâng hiệu năng của những thứ đã có bằng quy trình tiên tiến.",
      "div.hw.l1": "Additive manufacturing — chi tiết chính xác, xây từng lớp",
      "div.hw.l2": "Self-assembly / printing — để vật liệu tự lắp ráp",
      "div.hw.l3": "CVD / ALD — màng mỏng và lớp phủ tiên tiến",
      "div.hw.out":
        "Prototype cho hệ thống trọng yếu, sản lượng thấp trực tiếp đến khách hàng, tích hợp vào nền tảng DoD.",

      "div.sw.tag": "Software",
      "div.sw.t": "Tăng tốc bằng AI/ML",
      "div.sw.d":
        "Phần mềm không phải lớp phủ lên phần cứng. Nó là thứ khiến phần cứng học được, tự tối ưu và chạy nhanh hơn.",
      "div.sw.l1": "Giải pháp AI/ML — thuật toán tối ưu hiệu năng",
      "div.sw.l2": "Tự động hoá quy trình — workflow nhanh, ít lỗi",
      "div.sw.l3": "Công cụ system engineering — thiết kế và tích hợp gọn hơn",
      "div.sw.out":
        "Vòng đời phát triển ngắn hơn nhờ tự động hoá thông minh; tích hợp phần cứng–phần mềm tối ưu cho hệ thống quốc phòng.",

      "lab.eyebrow": "Young AI Innovators Lab",
      "lab.h2": "Ươm mầm thế hệ nhà sáng tạo AI tiếp theo.",
      "lab.d":
        "Chương trình của AsterTech dành cho học sinh, sinh viên và nghiên cứu viên trẻ: học qua dự án thật, hướng dẫn bởi những kỹ sư đang làm việc mỗi ngày.",
      "lab.cta": "Khám phá chương trình",

      "ct.eyebrow": "Liên hệ",
      "ct.h2": "Nói với chúng tôi về bài toán của bạn.",
      "ct.d":
        "Mô tả ngắn về hệ thống, vật liệu hoặc quy trình bạn đang cố gắng cải thiện. Đội ngũ kỹ thuật sẽ phản hồi trong vòng hai ngày làm việc.",
      "ct.loc.k": "Trụ sở",
      "ct.web.k": "Website",
      "ct.domain.k": "Việt Nam",
      "ct.name": "Họ và tên",
      "ct.name.ph": "Nguyễn Minh Anh",
      "ct.email": "Email công việc",
      "ct.email.ph": "ban@congty.com",
      "ct.org": "Tổ chức",
      "ct.org.ph": "Tên công ty / viện nghiên cứu",
      "ct.msg": "Bài toán của bạn",
      "ct.msg.ph":
        "Chúng tôi đang tìm cách giảm khối lượng và nhiệt cho một linh kiện vi điện tử…",
      "ct.send": "Gửi yêu cầu",
      "ct.note": "Thông tin của bạn chỉ được dùng để phản hồi yêu cầu này.",
      "ct.ok": "Đã ghi nhận. Chúng tôi sẽ liên hệ với bạn sớm.",
      "ct.err": "Vui lòng điền các trường bắt buộc và dùng email hợp lệ.",

      "ft.tag": "Hard-tech engineering cho những hệ thống không được phép thất bại.",
      "ft.c1": "Năng lực",
      "ft.c1a": "Defense",
      "ft.c1b": "Hypersonics",
      "ft.c1c": "Microelectronics",
      "ft.c1d": "Critical materials",
      "ft.c2": "Công ty",
      "ft.c2a": "Bộ phận",
      "ft.c2b": "Young AI Innovators Lab",
      "ft.c2c": "Về AsterTech",
      "ft.c2d": "Tuyển dụng",
      "ft.c3": "Kết nối",
      "ft.c3a": "Liên hệ",
      "ft.c3b": "Tin tức",
      "ft.c3c": "astertechs.com",
      "ft.rights": "Bảo lưu mọi quyền."
    },

    en: {
      "meta.title": "AsterTech — Solving the hardest problems in hard-tech",
      "meta.desc":
        "AsterTech unites advanced hardware and AI/ML software to build solutions for defense-critical systems: hypersonics, microelectronics, critical materials, digital engineering and clean energy.",

      "a11y.skip": "Skip to content",

      "nav.capabilities": "Capabilities",
      "nav.platform": "Platform",
      "nav.divisions": "Divisions",
      "nav.lab": "Lab",
      "nav.contact": "Contact",
      "nav.cta": "Book a briefing",

      "hero.eyebrow": "Dayton, Ohio · Engineering for critical systems",
      "hero.h1a": "Solving hard\u2011tech’s",
      "hero.h1b": "hardest problems.",
      "hero.lede":
        "AsterTech unites advanced hardware and AI\u2011ML software to build solutions for defense-critical systems — from hypersonics and microelectronics to critical materials supply chains.",
      "hero.cta1": "Book a briefing",
      "hero.cta2": "Explore capabilities",

      "stats.1k": "Research partners",
      "stats.2k": "R&D domains",
      "stats.3k": "Integrated divisions",

      "partners.label":
        "Working alongside leading research institutions and industry partners",

      "cap.eyebrow": "Capabilities",
      "cap.h2": "From molecules to systems.",
      "cap.lede":
        "Seven domains, one team. We take the full path from materials design and device fabrication to validated systems.",

      "cap.def.k": "Defense",
      "cap.def.t": "Mission-focused innovation",
      "cap.def.d":
        "We start with the customer’s hardest problem, then work backward to the technology that can solve it.",

      "cap.hyp.k": "Hypersonics",
      "cap.hyp.t": "Hypersonics",
      "cap.hyp.d":
        "Advanced science, precision manufacturing and dynamic modeling for speed and accuracy beyond the current envelope.",

      "cap.micro.k": "Microelectronics",
      "cap.micro.t": "Microelectronics",
      "cap.micro.d":
        "Process engineering for miniaturized semiconductor nodes, plus supply-chain security solutions.",

      "cap.mat.k": "Critical Materials",
      "cap.mat.t": "Defense-critical materials supply chain",
      "cap.mat.d":
        "Integrated hardware and software to run supply chains that are secure, transparent and efficient.",

      "cap.dig.k": "Digital Engineering",
      "cap.dig.t": "Digital engineering",
      "cap.dig.d":
        "An AI-driven digital triplet platform that goes beyond today’s digital twin.",

      "cap.nrg.k": "Clean Energy",
      "cap.nrg.t": "Clean energy",
      "cap.nrg.d":
        "Next-generation low-cost solar, raw-materials challenges and environmental toxin removal.",

      "cap.xr.k": "AR · VR",
      "cap.xr.t": "Immersive training",
      "cap.xr.d":
        "Interactive AR and VR training experiences that raise skill development and knowledge retention across industries.",
      "cap.more": "Learn more",
      "dlg.close": "Close",
      "dlg.sub": "What we do",
      "dlg.cta": "Book a briefing",
      "dlg.ext": "View on astertechs.com",

      "plat.eyebrow": "Digital Engineering",
      "plat.h2": "A digital twin that thinks ahead.",
      "plat.lede":
        "AsterTech’s digital triplet doesn’t just simulate a system. It predicts what happens next, proposes changes and learns from every design loop.",
      "plat.s1.t": "Simulate",
      "plat.s1.d":
        "Multi-physics models run alongside real hardware, updating in real time instead of waiting for a single test run.",
      "plat.s2.t": "Predict",
      "plat.s2.d":
        "AI models forecast failure, durability and tolerance before a part is ever built — saving months of testing.",
      "plat.s3.t": "Decide",
      "plat.s3.d":
        "Design parameters are proposed and trade-offs between mass, thermal load and cost are weighed automatically — humans still sign off.",
      "plat.hint": "Drag to explore",

      "div.eyebrow": "Two divisions, one system",
      "div.h2": "Hardware and software, never apart.",
      "div.lede":
        "Our materials team and our AI team sit at the same table. That is why a design change can travel from wafer to model within a week.",

      "div.hw.tag": "Hardware",
      "div.hw.t": "Advanced materials science",
      "div.hw.d":
        "New materials, parts and components — or higher performance from existing ones, using advanced processes.",
      "div.hw.l1": "Additive manufacturing — precision parts built layer by layer",
      "div.hw.l2": "Self-assembly / printing — letting materials build themselves",
      "div.hw.l3": "CVD / ALD — advanced coatings and thin films",
      "div.hw.out":
        "Prototypes for defense-critical systems, low-volume direct-to-customer builds, integration into DoD platforms.",

      "div.sw.tag": "Software",
      "div.sw.t": "Accelerated by AI/ML",
      "div.sw.d":
        "Software is not a layer on top of hardware. It is what lets hardware learn, self-optimize and move faster.",
      "div.sw.l1": "AI/ML solutions — intelligent algorithms that optimize performance",
      "div.sw.l2": "Process automation — faster, error-free workflows",
      "div.sw.l3": "System engineering tools — leaner design and integration",
      "div.sw.out":
        "Shorter development lifecycles through intelligent automation; optimized hardware-software integration for defense systems.",

      "lab.eyebrow": "Young AI Innovators Lab",
      "lab.h2": "Growing the next generation of AI innovators.",
      "lab.d":
        "AsterTech’s program for students, undergraduates and early-career researchers: learn on real projects, mentored by engineers who ship every day.",
      "lab.cta": "Explore the program",

      "ct.eyebrow": "Contact",
      "ct.h2": "Tell us about your problem.",
      "ct.d":
        "Describe the system, material or process you are trying to improve. Our engineering team replies within two business days.",
      "ct.loc.k": "Headquarters",
      "ct.web.k": "Website",
      "ct.domain.k": "Vietnam",
      "ct.name": "Full name",
      "ct.name.ph": "Minh Anh Nguyen",
      "ct.email": "Work email",
      "ct.email.ph": "you@company.com",
      "ct.org": "Organization",
      "ct.org.ph": "Company / research institute",
      "ct.msg": "Your challenge",
      "ct.msg.ph":
        "We are trying to cut mass and thermal load on a microelectronics package…",
      "ct.send": "Send request",
      "ct.note": "Your details are only used to respond to this request.",
      "ct.ok": "Received. We will be in touch shortly.",
      "ct.err": "Please complete the required fields with a valid email.",

      "ft.tag": "Hard-tech engineering for systems that cannot fail.",
      "ft.c1": "Capabilities",
      "ft.c1a": "Defense",
      "ft.c1b": "Hypersonics",
      "ft.c1c": "Microelectronics",
      "ft.c1d": "Critical materials",
      "ft.c2": "Company",
      "ft.c2a": "Divisions",
      "ft.c2b": "Young AI Innovators Lab",
      "ft.c2c": "About AsterTech",
      "ft.c2d": "Careers",
      "ft.c3": "Connect",
      "ft.c3a": "Contact",
      "ft.c3b": "News",
      "ft.c3c": "astertechs.com",
      "ft.rights": "All rights reserved."
    }
  };

  /* Detail content for the capability dialog (keyed by card data-cap) */
  var CAPS = {
    vi: {
      def: {
        k: "Defense",
        t: "Đổi mới lấy nhiệm vụ làm trọng tâm",
        lede: "Chúng tôi bắt đầu từ bài toán khó nhất của khách hàng rồi làm ngược lại để tìm ra công nghệ có thể giải nó — cách AsterTech gọi là “mission-focused innovation”.",
        points: [
          "Prototype và trưởng thành công nghệ cho các hệ thống trọng yếu",
          "Giải pháp sản lượng thấp, giao trực tiếp cho ứng dụng thích hợp",
          "Phối hợp với nhà sản xuất và tích hợp hệ thống để đưa công nghệ vào nền tảng DoD"
        ]
      },
      hyp: {
        k: "Hypersonics",
        t: "Siêu thanh",
        lede: "Chúng tôi kết hợp khoa học tiên tiến, chế tạo chính xác và mô hình hoá động lực học để giải bài toán bay ở tốc độ siêu thanh.",
        points: [
          "Mô hình hoá động lực học cho dòng chảy tốc độ cao",
          "Chế tạo chính xác chi tiết và linh kiện",
          "Vật liệu tiên tiến và lớp phủ màng mỏng (CVD / ALD)"
        ]
      },
      micro: {
        k: "Microelectronics",
        t: "Vi điện tử",
        lede: "Kỹ thuật quy trình giúp thu nhỏ node bán dẫn, đi kèm giải pháp an toàn cho chuỗi cung ứng vi điện tử.",
        points: [
          "Kỹ thuật quy trình cho node bán dẫn thế hệ mới",
          "Đóng gói vi điện tử, xử lý màng mỏng, chế tạo và kiểm thử linh kiện",
          "Nano fabrication và các quy trình vi chế tạo",
          "Giải pháp bảo mật chuỗi cung ứng"
        ]
      },
      mat: {
        k: "Critical Materials",
        t: "Chuỗi cung ứng vật liệu chiến lược",
        lede: "Chuỗi cung ứng vật liệu chiến lược cần cả phần cứng lẫn phần mềm để vừa an toàn, vừa hiệu quả.",
        points: [
          "Giải pháp tích hợp phần cứng – phần mềm cho chuỗi cung ứng",
          "Quản lý nguyên vật liệu và nguồn cung chiến lược",
          "Vận hành an toàn, minh bạch và hiệu quả"
        ]
      },
      dig: {
        k: "Digital Engineering",
        t: "Kỹ thuật số",
        lede: "Chúng tôi phát triển nền tảng “digital triplet” do AI dẫn dắt — bước tiến vượt ra ngoài khuôn khổ digital twin hiện nay.",
        points: [
          "Mô hình đa vật lý chạy song song với phần cứng thật",
          "AI dự báo hỏng hóc, độ bền và dung sai trước khi chế tạo",
          "Đề xuất tham số và cân bằng đánh đổi khối lượng – nhiệt – chi phí",
          "Model-based systems engineering"
        ]
      },
      nrg: {
        k: "Clean Energy",
        t: "Năng lượng sạch",
        lede: "Chúng tôi phát triển công nghệ mặt trời chi phí thấp thế hệ mới, giải bài toán nguyên liệu và xử lý độc chất.",
        points: [
          "Công nghệ quang điện chi phí thấp thế hệ mới",
          "Giải bài toán nguyên vật liệu cho năng lượng sạch",
          "Loại bỏ độc chất tích tụ trong môi trường"
        ]
      },
      xr: {
        k: "AR · VR",
        t: "Đào tạo nhập vai",
        lede: "Chúng tôi tạo ra trải nghiệm huấn luyện nhập vai, tương tác bằng thực tế ảo và thực tế tăng cường.",
        points: [
          "Nội dung huấn luyện AR / VR tương tác",
          "Mô phỏng quy trình và tình huống thực hành",
          "Thiết kế để nâng cao kỹ năng và khả năng ghi nhớ"
        ]
      }
    },

    en: {
      def: {
        k: "Defense",
        t: "Mission-focused innovation",
        lede: "We start from the customer’s hardest problem, then work backward to the technology that can solve it — what AsterTech calls mission-focused innovation.",
        points: [
          "Prototypes and technology maturation for defense-critical systems",
          "Low-volume, direct-to-customer solutions for niche applications",
          "Collaboration with manufacturers and system integrators to bring technology onto DoD platforms"
        ]
      },
      hyp: {
        k: "Hypersonics",
        t: "Hypersonics",
        lede: "We combine advanced science, precision manufacturing and dynamic modeling to solve flight at hypersonic speed.",
        points: [
          "Dynamic modeling for high-speed flow",
          "Precision manufacturing of parts and components",
          "Advanced materials and thin-film coatings (CVD / ALD)"
        ]
      },
      micro: {
        k: "Microelectronics",
        t: "Microelectronics",
        lede: "Process engineering that helps shrink semiconductor nodes, paired with security solutions for the microelectronics supply chain.",
        points: [
          "Process engineering for next-generation semiconductor nodes",
          "Microelectronics packaging, thin-film processing, device fabrication and testing",
          "Nano fabrication and advanced micro-fabrication processes",
          "Supply-chain security solutions"
        ]
      },
      mat: {
        k: "Critical Materials",
        t: "Defense-critical materials supply chain",
        lede: "A critical-materials supply chain needs both hardware and software to be secure and efficient at the same time.",
        points: [
          "Integrated hardware–software solutions for supply chains",
          "Critical raw-materials and supply management",
          "Secure, transparent and efficient operations"
        ]
      },
      dig: {
        k: "Digital Engineering",
        t: "Digital engineering",
        lede: "We are building an AI-driven “digital triplet” platform — a step beyond today’s digital twin.",
        points: [
          "Multi-physics models running alongside real hardware",
          "AI forecasting failure, durability and tolerance before fabrication",
          "Design-parameter proposals that weigh mass, thermal and cost trade-offs",
          "Model-based systems engineering"
        ]
      },
      nrg: {
        k: "Clean Energy",
        t: "Clean energy",
        lede: "We develop next-generation low-cost solar technologies, solve raw-materials challenges and remove accumulated toxins from the environment.",
        points: [
          "Next-generation low-cost photovoltaic technologies",
          "Raw-materials challenges for clean energy",
          "Removal of accumulated toxins from the environment"
        ]
      },
      xr: {
        k: "AR · VR",
        t: "Immersive training",
        lede: "We create immersive, interactive training experiences powered by virtual and augmented reality.",
        points: [
          "Interactive AR / VR training content",
          "Simulation of procedures and practice scenarios",
          "Designed to raise skill development and knowledge retention"
        ]
      }
    }
  };

  var STORAGE_KEY = "astertech-lang";
  var currentLang = "vi";

  function storedLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === "vi" || v === "en") return v;
    } catch (e) {}
    return null;
  }

  function applyLang(lang, animate) {
    if (!I18N[lang]) lang = "vi";
    currentLang = lang;
    var dict = I18N[lang];

    html.setAttribute("lang", lang);
    document.title = dict["meta.title"];
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict["meta.desc"]);

    if (animate && !reduceMotion.matches) {
      html.classList.add("is-switching");
      window.setTimeout(function () {
        html.classList.remove("is-switching");
      }, 180);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = dict[key];
      if (typeof val === "string") nodes[i].textContent = val;
    }

    var phs = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phs.length; j++) {
      var pk = phs[j].getAttribute("data-i18n-ph");
      if (typeof dict[pk] === "string") phs[j].setAttribute("placeholder", dict[pk]);
    }

    var arias = document.querySelectorAll("[data-i18n-aria]");
    for (var a = 0; a < arias.length; a++) {
      var ak = arias[a].getAttribute("data-i18n-aria");
      if (typeof dict[ak] === "string") arias[a].setAttribute("aria-label", dict[ak]);
    }

    syncCards();
    if (capDialog && capDialog.open && currentCap) renderCap(currentCap);

    var langBtns = document.querySelectorAll("[data-lang]");
    for (var k = 0; k < langBtns.length; k++) {
      var btn = langBtns[k];
      var on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      if (btn.closest(".lang") || btn.closest(".sheet__lang")) {
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      }
    }
    var pills = document.querySelectorAll(".lang");
    for (var p = 0; p < pills.length; p++) pills[p].setAttribute("data-lang", lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function urlLang() {
    try {
      var p = new URLSearchParams(window.location.search).get("lang");
      if (p === "vi" || p === "en") return p;
    } catch (e) {}
    return null;
  }

  applyLang(urlLang() || storedLang() || "vi", false);

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang]");
    if (!btn || !btn.tagName || btn.tagName !== "BUTTON") return;
    var lang = btn.getAttribute("data-lang");
    if (lang && lang !== currentLang) {
      applyLang(lang, true);
      try {
        if (new URLSearchParams(window.location.search).has("lang")) {
          var url = new URL(window.location.href);
          url.searchParams.set("lang", lang);
          window.history.replaceState(null, "", url);
        }
      } catch (err) {}
    }
  });

  /* ---------------------------------------------------------
     2. Nav — scrolled state + active section
     --------------------------------------------------------- */
  var nav = document.getElementById("nav");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 14);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  var sections = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) {
      navIO.observe(s);
    });
  }

  /* ---------------------------------------------------------
     3. Mobile sheet
     --------------------------------------------------------- */
  var burger = document.getElementById("burger");
  var sheet = document.getElementById("sheet");
  var lastFocus = null;

  function openSheet() {
    if (!sheet || !burger) return;
    lastFocus = document.activeElement;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      var first = sheet.querySelector("a, button");
      if (first) first.focus({ preventScroll: true });
    });
  }

  function closeSheet() {
    if (!sheet || !burger) return;
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (burger && sheet) {
    burger.addEventListener("click", function () {
      if (sheet.classList.contains("is-open")) closeSheet();
      else openSheet();
    });

    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) closeSheet();
      var link = e.target.closest("a");
      if (link) closeSheet();
    });

    document.addEventListener("keydown", function (e) {
      if (!sheet.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeSheet();
        return;
      }
      if (e.key !== "Tab") return;
      var items = sheet.querySelectorAll("a[href], button:not([disabled])");
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && sheet.classList.contains("is-open")) closeSheet();
    });
  }

  /* ---------------------------------------------------------
     4. Scroll reveals
     --------------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  } else {
    var revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealIO.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 }
    );
    reveals.forEach(function (el) {
      revealIO.observe(el);
    });
  }

  /* ---------------------------------------------------------
     5. Card spotlight (pointer position)
     --------------------------------------------------------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (card) {
      card.addEventListener(
        "pointermove",
        function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty("--mx", e.clientX - r.left + "px");
          card.style.setProperty("--my", e.clientY - r.top + "px");
        },
        { passive: true }
      );
    });
  }

  /* ---------------------------------------------------------
     6. Carousel — 1:1 drag, velocity handoff, momentum projection
     --------------------------------------------------------- */
  var carousel = document.getElementById("carousel");
  var track = document.getElementById("track");

  if (carousel && track) {
    var slides = Array.prototype.slice.call(track.children);
    var dots = Array.prototype.slice.call(document.querySelectorAll("#dots .dot"));
    var hint = carousel.querySelector(".carousel__hint");
    var viewport = track.parentElement;

    var index = 0;
    var x = 0;
    var target = 0;
    var velocity = 0;
    var rafId = null;
    var lastT = 0;
    var dragging = false;
    var pointerId = null;
    var startX = 0;
    var startY = 0;
    var startTranslate = 0;
    var axis = null;
    var samples = [];
    var dragged = false;

    function step() {
      var gap = parseFloat(getComputedStyle(track).columnGap || "20");
      if (isNaN(gap)) gap = 20;
      return viewport.clientWidth + gap;
    }
    function maxScroll() {
      return Math.max(0, track.scrollWidth - viewport.clientWidth);
    }
    function setX(v) {
      x = v;
      track.style.transform = "translate3d(" + v + "px, 0, 0)";
    }
    function clampIndex(i) {
      return Math.max(0, Math.min(slides.length - 1, i));
    }
    function updateDots() {
      dots.forEach(function (d, i) {
        var on = i === index;
        d.classList.toggle("is-active", on);
        d.setAttribute("aria-selected", on ? "true" : "false");
      });
    }

    // Apple's exponential-decay momentum projection
    function project(v, decel) {
      var d = typeof decel === "number" ? decel : 0.998;
      return ((v / 1000) * d) / (1 - d);
    }

    // Progressive resistance past the edges
    function rubberband(overshoot, dimension, constant) {
      var c = constant || 0.55;
      return (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot));
    }

    function tick(now) {
      var dt = Math.min(0.032, (now - lastT) / 1000) || 0.016;
      lastT = now;

      var stiffness = 210;
      var dampingRatio = 0.9;
      var damping = 2 * Math.sqrt(stiffness) * dampingRatio;

      velocity += ((target - x) * stiffness - velocity * damping) * dt;
      x += velocity * dt;

      if (Math.abs(target - x) < 0.4 && Math.abs(velocity) < 8) {
        setX(target);
        rafId = null;
        velocity = 0;
        return;
      }
      setX(x);
      rafId = window.requestAnimationFrame(tick);
    }

    function animateTo(i, initialVelocity) {
      index = clampIndex(i);
      updateDots();

      target = Math.min(0, Math.max(-maxScroll(), -index * step()));

      if (reduceMotion.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        setX(target);
        velocity = 0;
        return;
      }

      velocity = initialVelocity || 0;
      if (rafId) window.cancelAnimationFrame(rafId);
      lastT = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function release(e, commit) {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("is-dragging");
      try {
        if (pointerId !== null) track.releasePointerCapture(pointerId);
      } catch (err) {}
      pointerId = null;

      if (!commit) {
        animateTo(index, 0);
        return;
      }

      // Where the flick is heading, not where the finger let go
      var projected = x + project(velocity);
      var idx = Math.round(-projected / step());
      animateTo(idx, velocity);
    }

    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      axis = null;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startTranslate = x;
      samples = [{ x: e.clientX, t: performance.now() }];
      velocity = 0;

      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      try {
        track.setPointerCapture(e.pointerId);
      } catch (err) {}
      track.classList.add("is-dragging");
    });

    track.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== pointerId) return;

      var dx = e.clientX - startX;
      var dy = e.clientY - startY;

      if (!axis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (axis === "y") {
          release(e, false);
          return;
        }
      }
      if (axis !== "x") return;

      var next = startTranslate + dx;
      var min = -maxScroll();

      if (next > 0) next = rubberband(next, viewport.clientWidth);
      else if (next < min) next = min - rubberband(min - next, viewport.clientWidth);

      setX(next);

      var now = performance.now();
      samples.push({ x: e.clientX, t: now });
      while (samples.length > 6) samples.shift();

      var first = samples[0];
      var dt = (now - first.t) / 1000;
      if (dt > 0.008) velocity = (e.clientX - first.x) / dt;

      if (!dragged && Math.abs(dx) > 14) {
        dragged = true;
        if (hint) hint.classList.add("is-hidden");
      }
    });

    track.addEventListener("pointerup", function (e) {
      if (e.pointerId !== pointerId) return;
      release(e, true);
    });

    track.addEventListener("pointercancel", function (e) {
      if (e.pointerId !== pointerId) return;
      release(e, false);
    });

    track.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });

    dots.forEach(function (d, i) {
      d.addEventListener("click", function () {
        animateTo(i, 0);
      });
    });

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        animateTo(index + 1, 0);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        animateTo(index - 1, 0);
      }
    });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (!dragging) animateTo(index, 0);
      }, 140);
    });

    updateDots();
    setX(0);
  }

  /* ---------------------------------------------------------
     7. Capability cards → accessible detail dialog
     --------------------------------------------------------- */
  var capDialog = document.getElementById("capDialog");
  var currentCap = null;

  function capDict(id) {
    return (CAPS[currentLang] && CAPS[currentLang][id]) || null;
  }

  function renderCap(id) {
    var cap = capDict(id);
    if (!cap || !capDialog) return;
    document.getElementById("capKicker").textContent = cap.k;
    document.getElementById("capTitle").textContent = cap.t;
    document.getElementById("capLede").textContent = cap.lede;
    var list = document.getElementById("capList");
    list.textContent = "";
    cap.points.forEach(function (point) {
      var li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    });
  }

  function syncCards() {
    var more = I18N[currentLang]["cap.more"];
    var hits = document.querySelectorAll(".card__hit");
    for (var i = 0; i < hits.length; i++) {
      var card = hits[i].closest(".card");
      var title = card ? card.querySelector("h3") : null;
      if (title) hits[i].setAttribute("aria-label", more + ": " + title.textContent.trim());
    }
  }

  function openCap(id) {
    if (!capDialog || !capDict(id)) return;
    currentCap = id;
    renderCap(id);
    if (typeof capDialog.showModal === "function") {
      if (!capDialog.open) capDialog.showModal();
    } else {
      capDialog.setAttribute("open", "");
    }
    html.style.overflow = "hidden";
  }

  function closeCap() {
    if (!capDialog) return;
    if (typeof capDialog.close === "function") capDialog.close();
    else {
      capDialog.removeAttribute("open");
      html.style.overflow = "";
      currentCap = null;
    }
  }

  if (capDialog) {
    document.addEventListener("click", function (e) {
      var hit = e.target.closest ? e.target.closest(".card__hit") : null;
      if (hit) {
        openCap(hit.getAttribute("data-cap"));
        return;
      }
      if (e.target.closest && e.target.closest("#capCta")) closeCap();
      if (e.target.closest && e.target.closest("#capClose")) closeCap();
    });

    capDialog.addEventListener("click", function (e) {
      if (e.target === capDialog) closeCap();
    });

    capDialog.addEventListener("close", function () {
      html.style.overflow = "";
      currentCap = null;
    });

    // Deep link: ?cap=micro opens the matching detail directly
    var initialCap = null;
    try {
      initialCap = new URLSearchParams(window.location.search).get("cap");
    } catch (e) {}
    if (initialCap && capDict(initialCap)) {
      window.requestAnimationFrame(function () {
        openCap(initialCap);
      });
    }
  }

  /* ---------------------------------------------------------
     8. Contact form (client-side validation + state)
     --------------------------------------------------------- */
  var form = document.getElementById("form");
  if (form) {
    var ok = document.getElementById("formOk");
    var err = document.getElementById("formErr");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setInvalid(field, invalid) {
      if (!field) return;
      if (invalid) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var email = form.elements.email;
      var msg = form.elements.message;
      var bad = [];

      if (!name.value.trim()) bad.push(name);
      if (!emailRe.test(email.value.trim())) bad.push(email);
      if (!msg.value.trim()) bad.push(msg);

      [name, email, msg].forEach(function (f) {
        setInvalid(f, bad.indexOf(f) !== -1);
      });

      if (bad.length) {
        if (ok) ok.hidden = true;
        if (err) err.hidden = false;
        bad[0].focus();
        return;
      }

      if (err) err.hidden = true;
      if (ok) ok.hidden = false;
      form.reset();

      /* TODO: POST to a real endpoint (Formspree, Cloudflare Worker, etc.)
         Example:
         fetch("https://api.astertech.vn/contact", {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify({ name, email, org, message })
         });
      */
    });

    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid") === "true") {
        setInvalid(e.target, false);
      }
    });
  }
})();
