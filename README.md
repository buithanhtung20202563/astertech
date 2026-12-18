<p align="center">
  <img src="designs/banner.png" alt="AsterTech — Three designs. One codebase." width="100%" />
</p>

<div align="center">

# AsterTech.vn — Landing page & 3 mẫu thiết kế

**Landing page tĩnh song ngữ Việt/Anh cho công ty deep-tech — ba phong cách thiết kế, một codebase, không build, không phụ thuộc thư viện ngoài.**

[![Live demo](https://img.shields.io/badge/live-astertech--vn.netlify.app-2f6bff?style=flat-square&logo=netlify&logoColor=white&labelColor=0b0f17)](https://astertech-vn.netlify.app/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-buithanhtung20202563.github.io%2Fastertech-181717?style=flat-square&logo=github&logoColor=white&labelColor=0b0f17)](https://buithanhtung20202563.github.io/astertech/)
[![Stack](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20vanilla%20JS-e34f26?style=flat-square&labelColor=0b0f17)](#cấu-trúc)
[![i18n](https://img.shields.io/badge/i18n-VI%20%7C%20EN-0d9488?style=flat-square&labelColor=0b0f17)](#song-ngữ--font)
[![Dependencies](https://img.shields.io/badge/dependencies-0-22c55e?style=flat-square&labelColor=0b0f17)](#chạy-thử)
[![Icons](https://img.shields.io/badge/icons-Icons8-1fb141?style=flat-square&labelColor=0b0f17)](https://icons8.com)

</div>

---

## Ba mẫu thiết kế

Mở thư viện tại [`/designs.html`](https://astertech-vn.netlify.app/designs.html) để xem preview và bấm vào từng mẫu.

<table>
  <tr>
    <td width="33%" valign="top" align="center">
      <a href="https://astertech-vn.netlify.app/"><img src="designs/preview-main.jpg" alt="Dark Signal" width="100%" /></a>
      <h3>01 · Dark Signal</h3>
      <p><a href="https://astertech-vn.netlify.app/"><b>Live ↗</b></a> · <code>/</code></p>
      <p align="left">Nền tối, gradient xanh–tím, chuyển động lò xo kiểu Apple (theo tinh thần <i>Apple Design</i> của Emil Kowalski). Mẫu gốc, mặc định.</p>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://astertech-vn.netlify.app/variants/mint/"><img src="designs/preview-mint.jpg" alt="Mint Light" width="100%" /></a>
      <h3>02 · Mint Light</h3>
      <p><a href="https://astertech-vn.netlify.app/variants/mint/"><b>Live ↗</b></a> · <code>/variants/mint/</code></p>
      <p align="left">Nền trắng, mint/teal <code>#0d9488</code>, hero căn giữa, dải sáng xen kẽ, thẻ bo tròn — tinh thần <code>anscenter.com.au</code>.</p>
    </td>
    <td width="33%" valign="top" align="center">
      <a href="https://astertech-vn.netlify.app/variants/editorial/"><img src="designs/preview-editorial.jpg" alt="Field Notes" width="100%" /></a>
      <h3>03 · Field Notes</h3>
      <p><a href="https://astertech-vn.netlify.app/variants/editorial/"><b>Live ↗</b></a> · <code>/variants/editorial/</code></p>
      <p align="left">Giấy ấm, mực đen, cam đất <code>#dc5228</code>, serif nghiêng Fraunces (self-hosted), bảng năng lực đánh số 01–07, ticker đối tác.</p>
    </td>
  </tr>
</table>

- Cả 3 mẫu dùng **chung bộ 111 key i18n** và cùng hành vi: chuyển VI/EN (ghi nhớ `astertech-lang`, giữ nguyên khi mở bảng chi tiết), nút `?lang=`, deep link `?cap=micro`, dialog năng lực, carousel kéo tay + dots, form validate, mobile sheet, reduced-motion/transparency/contrast.
- Mỗi biến thể có `index.html`, `styles.css`, `main.js`, `favicon.svg`, `fonts/`, `icons/` riêng để có thể deploy độc lập; đường dẫn tương đối nên chạy được cả ở thư mục gốc lẫn subpath (như GitHub Pages `/astertech/`).
- Font Inter variable tự host (3 file woff2 ~144 KB, phủ tiếng Việt). Riêng Field Notes dùng thêm Fraunces (4 file woff2: normal/italic × latin/vietnamese). Không gọi Google Fonts/CDN khi chạy.

## Điểm nhấn

- **Ba thẩm mỹ, một nội dung:** đổi qua lại giữa nền tối Apple-esque, nền sáng mint và editorial giấy ấm mà không lệch một chữ nào.
- **Song ngữ tại chỗ:** mặc định tiếng Việt, chuyển Anh không reload, cập nhật `<html lang>`, `<title>` và meta description; hỗ trợ `?lang=en` / `?lang=vi`.
- **Bộ icon Icons8 tự host:** 26 icon/trang (mask + `currentColor`, đổi màu theo theme/hover) và badge **AI Agent 3D** ở eyebrow Nền tảng.
- **Tương tác không thư viện:** con lắc lò xo, kéo 1:1, thả tay nối vận tốc, phóng xa quán tính, dialog `<dialog>` native, bottom sheet trên mobile.
- **Tôn trọng người dùng:** `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`, skip link, điều khiển bàn phím, focus-visible rõ ràng.
- **Không build, không dependency:** chỉ `index.html`, `styles.css`, `main.js` + font/icon tĩnh — deploy bằng cách kéo thả zip.

## Cấu trúc

```
index.html      # Mẫu 01 — Dark Signal (mặc định, nền tối) + JSON-LD + hreflang
styles.css      # @font-face, design tokens, layout, motion, modal, responsive, a11y
main.js         # i18n, nav, scroll reveal, spotlight, carousel, dialog, form
fonts/          # Inter variable (latin, latin-ext, vietnamese) — self-hosted
icons/          # bộ icon Icons8 (PNG trắng 100px, dùng làm mask) + badge AI Agent 3D
designs.html    # Thư viện 3 mẫu thiết kế (song ngữ, ghi nhớ ngôn ngữ)
designs/        # ảnh preview 880×550 của 3 mẫu + banner.png + social-preview.png
variants/mint/      # Mẫu 02 — Mint Light (trắng + teal, hero căn giữa, thẻ bo tròn) — icons/ + fonts/ riêng
variants/editorial/ # Mẫu 03 — Field Notes (giấy ấm, cam đất, serif Fraunces, bảng năng lực đánh số) — icons/ + fonts/ riêng
favicon.svg
robots.txt      # cho crawler
sitemap.xml     # sitemap 1 URL + alternate VI/EN
_headers        # header bảo mật + cache (Netlify / Cloudflare Pages)
.nojekyll       # để GitHub Pages phục vụ nguyên trạng, không qua Jekyll
```

## Chạy thử

```bash
python3 -m http.server 8099
# mở http://localhost:8099/            — Dark Signal
#     http://localhost:8099/designs.html
#     http://localhost:8099/variants/mint/
#     http://localhost:8099/variants/editorial/
```

Không cần build, không cài `npm install`. Mọi thứ chạy từ thư mục tĩnh.

## Điều chỉnh nhanh

| Việc cần làm | Vị trí |
| --- | --- |
| Đổi màu thương hiệu | `styles.css` → `:root` (`--accent`, `--accent-2`, `--violet`; Mint/Editorial có token riêng trong `variants/*/styles.css`) |
| Đổi chữ / dịch thuật | `main.js` → object `I18N` (vi + en) và text mặc định trong `index.html` |
| Nội dung bảng chi tiết từng năng lực | `main.js` → object `CAPS` (vi + en), key trùng `data-cap` trên thẻ |
| Đổi ảnh/đồ hoạ | SVG inline trong `index.html` |
| Gắn form thật | `main.js` → khối `TODO` trong handler `submit` |
| Đổi domain/SEO | `index.html` → `canonical`, `hreflang`, `og:url`, JSON-LD |

## Song ngữ & icon

- **i18n:** 111 key `data-i18n*` mỗi trang, đủ cả `vi` và `en`; mặc định `vi`, ghi nhớ trong `localStorage` (`astertech-lang`), hỗ trợ `?lang=en`. Deep link `?cap=micro` mở sẵn bảng chi tiết (kết hợp được: `/?lang=en&cap=dig`).
- **Icon:** bộ icon nét mảnh phong cách iOS của **Icons8**, gồm **26 icon/trang** ở cả 3 mẫu: 7 thẻ năng lực (thẻ Digital Engineering dùng icon **AI Agent**), 3 slide nền tảng, 2 panel bộ phận, 3 mục liên hệ, 5 biểu tượng eyebrow (Năng lực, Nền tảng, Bộ phận, Lab, Liên hệ), icon lịch ở CTA, 4 icon nhãn form và icon máy bay giấy ở nút submit. Ngoài bộ line trắng, mỗi trang có thêm badge **AI Agent 3D** (3d-fluency) cạnh eyebrow Nền tảng. Icon được tải sẵn về từng thư mục `icons/` và tô màu bằng CSS `mask` + `currentColor` nên đổi màu theo theme/hover, không gọi mạng ngoài khi chạy.
- **Credit:** `Icons by Icons8` (link tới icons8.com) đặt ở footer mỗi trang theo giấy phép free của Icons8 — nếu có tài khoản trả phí có thể bỏ link này. Bộ sưu tập tham khảo: [icons8.com/icons/set/ai-agent](https://icons8.com/icons/set/ai-agent).

## Tính năng tương tác

- **Thẻ năng lực click được toàn bộ bề mặt:** mỗi thẻ là một `<button>` phủ kín (`.card__hit`) → mở `<dialog>` chi tiết (nội dung riêng cho 7 lĩnh vực, VI/EN). Hỗ trợ bàn phím, Esc, click nền để đóng, khoá cuộn nền, tự trả focus về thẻ. Trên điện thoại bảng chi tiết trượt lên từ đáy (bottom sheet).
- **Carousel “Digital triplet”:** kéo 1:1, nối vận tốc, phóng xa quán tính, snap, rubber-band; điều khiển bằng ← →; dots có `aria-selected`.
- **Form validate:** kiểm tra bắt buộc/định dạng email, thông báo lỗi và trạng thái thành công song ngữ; sẵn `TODO` để nối endpoint thật (Formspree, Worker, API nội bộ…).
- **Mobile sheet:** menu điều hướng dạng tấm trượt với backdrop, đóng bằng Esc/click ngoài.
- Các phần tử không tương tác (panel Hardware/Software, logo đối tác) không có hiệu ứng hover gây hiểu nhầm là bấm được.

## Accessibility

- Skip link, focus-visible rõ ràng, dialog chuẩn (`showModal`, Esc, trả focus), điều khiển carousel bằng bàn phím (← →), `aria-selected` cho dots, `aria-label` đầy đủ cho thẻ năng lực và nút đóng.
- Tôn trọng `prefers-reduced-motion` (tắt marquee/aura/spring/modal animation), `prefers-reduced-transparency` (nav/sheet đặc), `prefers-contrast: more`.
- Font hệ thống, `text-size-adjust`, input 16px để tránh zoom trên iOS.

---

## Đưa lên mạng

> **Trạng thái hiện tại (18/12/2026):**
> - **Netlify** (project `astertech-vn`, đã claim, Public): live tại **https://astertech-vn.netlify.app/** — bản chính. Custom domain `astertech.vn` (primary) + `www.astertech.vn` (redirect) đã thêm trên Netlify, đang **Waiting for DNS**.
> - **GitHub Pages** (mirror): live tại **https://buithanhtung20202563.github.io/astertech/** — deploy tự động từ nhánh `main`.
> - `astertech.vn` hiện chưa có bản ghi DNS nên chưa trỏ về được. Khi DNS xong, `https://astertech.vn/` sẽ tự trỏ về Netlify (đã cấu hình sẵn) và có HTTPS Let's Encrypt.

### Bản ghi DNS cần thêm tại nhà đăng ký / DNS provider

| Loại | Tên | Giá trị |
| --- | --- | --- |
| ALIAS / ANAME / CNAME flattened (khuyến nghị) | `@` (`astertech.vn`) | `apex-loadbalancer.netlify.com` |
| hoặc A (fallback nếu provider không hỗ trợ ALIAS) | `@` (`astertech.vn`) | `75.2.60.5` |
| CNAME | `www` | `astertech-vn.netlify.app` |

Sau khi thêm, Netlify tự kiểm tra DNS và cấp HTTPS (Let's Encrypt) trong vài phút đến vài giờ. Kiểm tra bằng `dig +short astertech.vn` và `dig +short www.astertech.vn`.

### Cập nhật bản live

- **Netlify:** vào `app.netlify.com/projects/astertech-vn/deploys` → kéo thả file zip (hoặc thư mục) vào ô *Choose files* → xác nhận **Publish new version**.
- **GitHub Pages:** chỉ cần `git push origin main` — Pages tự build lại.

### Nên làm thêm khi lên production

- Thay form giả bằng endpoint thật (Formspree / Cloudflare Worker / API nội bộ) — xem `TODO` trong `main.js`.
- Giữ `www` → apex (hoặc ngược lại) trong cài đặt domain của hosting.
- Có thể đổi `?lang=en` thành đường dẫn `/en` riêng nếu sau này cần tách ngôn ngữ cho SEO.
- Nếu muốn dùng `astertech.vn` trên GitHub Pages thay vì Netlify: Settings → Pages → Custom domain → nhập `astertech.vn` (GitHub sẽ tự tạo file `CNAME`); khi đó bỏ custom domain bên Netlify để tránh xung đột.

## GitHub

Repo công khai: **https://github.com/buithanhtung20202563/astertech** — nhánh `main`, remote `origin git@github.com:buithanhtung20202563/astertech.git`.

```bash
git add -A
git commit -m "Mô tả thay đổi"
git push origin main
```

- Repo đã có **About** (description, homepage, topics) và release `v1.0.0` kèm file zip deploy.
- Social preview: vào **Settings → Social preview** và tải lên [`designs/social-preview.png`](designs/social-preview.png) (1280×640) — GitHub không cho đặt ảnh này qua API/git.

## Credit

- Icons by [Icons8](https://icons8.com) — bộ [AI Agent](https://icons8.com/icons/set/ai-agent) và các icon liên quan, dùng theo giấy phép free có ghi nguồn.
- Font [Inter](https://rsms.me/inter/) (SIL OFL) và [Fraunces](https://fonts.google.com/specimen/Fraunces) (SIL OFL) — self-hosted.
- Nội dung & thương hiệu AsterTech.vn.
