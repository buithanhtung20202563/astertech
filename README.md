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

