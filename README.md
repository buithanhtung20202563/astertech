# AsterTech × ANSCENTER — Website

Website tĩnh giới thiệu **AsterTech**, nhà phân phối toàn bộ hệ sinh thái AI của **ANSCENTER (Úc)** tại Việt Nam: ANSBOX, ANSMIND, ANSTS, ANSCMS.

- Ngôn ngữ: Tiếng Việt / English — nút chuyển **VI / EN** trên thanh điều hướng (lưu lựa chọn trong `localStorage`).
- Công nghệ: HTML, CSS, JavaScript thuần. Không framework, không build step, không CDN ngoài.
- Font: Fraunces + Inter — **self-hosted** trong `fonts/` (woff2, đủ bộ ký tự tiếng Việt / Latin).
- Hình ảnh / đồ hoạ: SVG + CSS nội tuyến, không phụ thuộc ảnh ngoài.

## Cấu trúc

```
.
├── index.html            # Trang chính (markup + SVG sprite + nội dung song ngữ)
├── styles.css            # Toàn bộ CSS (font-face + design system + section)
├── partner-program.html  # Trang Chương trình Đối tác 2027 (chính sách ANSMIND)
├── partner-program.css   # CSS riêng cho trang tài liệu đối tác
├── partner-i18n.js       # Bản dịch EN cho trang đối tác (PP_EN, PP_META)
├── partner.js            # Nav, menu mobile, reveal, mục lục, chuyển ngôn ngữ
├── i18n.js               # Từ điển EN (I18N_EN, PH_EN) cho các khoá data-i18n
├── main.js               # Render platform/sectors, modal, nav, carousel, form, chuyển ngôn ngữ
├── fonts/                # Fraunces (normal/italic) + Inter — woff2, self-hosted
├── favicon.svg     # Biểu tượng trang
├── robots.txt
├── sitemap.xml
├── _headers        # Security + cache headers cho Netlify
├── .nojekyll       # Cho phép GitHub Pages phục vụ file bắt đầu bằng "_"
└── README.md
```

## Chạy thử local

```bash
python3 -m http.server 8099
# mở http://localhost:8099/
```

## Các khối nội dung trên trang

1. **Hero** — "AI biết nhìn, biết nghĩ, biết trả lời ngay tại cơ sở của bạn."
2. **Trust** — chuẩn kết nối & tích hợp (RTSP/ONVIF, MQTT, REST API, Modbus, SCADA…)
3. **Nền tảng** (`#platform`) — 6 sản phẩm: ANSBOX, ANSMIND, ANSTS, ANSCMS, AI Apps, LABVIEW/ANSDL — bấm mở modal chi tiết
4. **Vòng đời** (`#lifecycle`) — 4 bước Train / Build / Deploy / Operate
5. **Cách hoạt động** (`#how`) — Sense → Process → Act → Ask
6. **Hai công nghệ lõi** (`#core`) — AI thị giác + LLM cục bộ
7. **Giải pháp** (`#solutions`) — 4 nhóm ngành, chip tác vụ
8. **Năng lực** (`#why`) — nền tảng ANSCENTER & AsterTech Việt Nam
9. **Dự án** (`#cases`) — Phường Kiến An (Hải Phòng), sản xuất cơ khí, giao thông thông minh
10. **Đối tác** (`#partners`) — chương trình đại lý / SI / OEM, liên kết tới `partner-program.html`
11. **Liên hệ** (`#contact`) — form demo có kiểm tra phía client
12. **Footer** + **Modal** sản phẩm

### Trang Chương trình Đối tác 2027 (`partner-program.html`)

Nội dung đầy đủ của tài liệu *AsterTech Partner Program 2027 — Chính sách phát triển hệ sinh thái đối tác ANSMIND tại Việt Nam* (bản 1.0, 12/12/2026), gồm:

- **Tổng quan** — tuyên bố chiến lược, cấu trúc tài liệu, nguyên tắc áp dụng
- **A1** — phạm vi hợp tác: 3 sản phẩm (ANSMIND, ANSTS, ANSCMS), loại hình đối tác, điều kiện gia nhập
- **A2** — phân hạng Registered / Silver / Gold / Platinum, xét hạng, đào tạo và chứng nhận
- **A3** — chính sách thương mại: giá, chiết khấu, thẩm quyền phê duyệt, thanh toán, ví dụ minh họa
- **A4** — đăng ký và bảo vệ cơ hội (Deal Registration & Protection)
- **A5** — triển khai, phân công trách nhiệm, L1/L2/L3, chính sách PoC, SLA
- **A6** — sở hữu trí tuệ, dữ liệu, chấm dứt và chuyển tiếp hợp đồng
- **B7** — kế hoạch kích hoạt 90 ngày và KPI

Khi sửa nội dung, cập nhật song song bản tiếng Việt trong `partner-program.html` (các thẻ có `data-i18n="pp…"`) và bản tiếng Anh trong `partner-i18n.js` (`PP_EN`, `PP_META`). CSS riêng của trang nằm trong `partner-program.css`.

## Chỉnh sửa nội dung

- **Chữ tiếng Việt**: sửa trực tiếp trong `index.html` (các thẻ có `data-i18n`).
- **Bản dịch tiếng Anh**: sửa `I18N_EN` / `PH_EN` trong `i18n.js` (và `productsEN`, `sectorsEN`, `META`, `ARIA` trong `main.js`).
- **Danh sách nền tảng / giải pháp**: render từ mảng `products` và `sectors` trong `main.js`.
- **Màu sắc, typography**: biến CSS ở đầu `styles.css` (`--paper`, `--ink`, `--accent`, `--forest`, `--font-serif`, `--font-sans`).

## Triển khai

- **Production**: https://astertech.vn/ (Netlify project `astertech-vn`)
- **Dự phòng**: https://buithanhtung20202563.github.io/astertech/ (GitHub Pages, nhánh `main`)
- **Netlify URL**: https://astertech-vn.netlify.app/

Mọi thay đổi được push lên nhánh `main` sẽ tự động triển khai.

## Ghi chú thiết kế

Giao diện theo phong cách tạp chí (editorial): nền giấy kem `#f4efe6`, chữ đậm màu mực `#171614`, điểm nhấn cam đỏ `#dc5228` và xanh rừng `#14342b`, tiêu đề serif Fraunces nghiêng kết hợp nhãn mono. Bản dựng dựa trên template Claude Artifact "AsterTech — Nhà phân phối giải pháp AI ANSCENTER tại Việt Nam".
