# AsterTech.vn — Landing page & 3 mẫu thiết kế

Landing page tĩnh, song ngữ Việt/Anh, không cần build. Gồm **3 mẫu thiết kế** cùng nội dung, cùng bộ tương tác:
mẫu gốc phong cách Apple (theo skill *Apple Design* của Emil Kowalski) và 2 mẫu mới **Mint Light** + **Field Notes**
(tham khảo tinh thần `anscenter.com.au`: nền sáng, nhịp dải xen kẽ, thẻ bo tròn, hero rõ ràng).
Chuyển động có thể ngắt, kéo 1:1, thả tay nối vận tốc, dự phóng quán tính, material trong suốt, typography theo cỡ.

## Chạy thử

```bash
cd astertech-vn
python3 -m http.server 8080
# mở http://localhost:8080
```

Không cần build, không phụ thuộc thư viện ngoài.

## Cấu trúc

```
index.html      # Mẫu 01 — Dark Signal (mặc định, nền tối) + JSON-LD + hreflang
styles.css      # @font-face, design tokens, layout, motion, modal, responsive, a11y
main.js         # i18n, nav, scroll reveal, spotlight, carousel, dialog, form
fonts/          # Inter variable (latin, latin-ext, vietnamese) — self-hosted
icons/          # bộ icon Icons8 (PNG trắng 100px, dùng làm mask) cho mẫu 01
designs.html    # Thư viện 3 mẫu thiết kế (song ngữ, ghi nhớ ngôn ngữ)
designs/        # ảnh preview .jpg của 3 mẫu
variants/mint/      # Mẫu 02 — Mint Light (trắng + teal, hero căn giữa, thẻ bo tròn) — có icons/ + fonts/ riêng
variants/editorial/ # Mẫu 03 — Field Notes (giấy ấm, cam đất, serif Fraunces, bảng năng lực đánh số) — có icons/ + fonts/ riêng
favicon.svg
robots.txt      # cho crawler
sitemap.xml     # sitemap 1 URL + alternate VI/EN
_headers        # header bảo mật + cache (Netlify / Cloudflare Pages)
CNAME           # cho GitHub Pages (astertech.vn)
```

## Ba mẫu thiết kế

Mở thư viện tại `/designs.html` để xem preview và bấm vào từng mẫu.

| # | Tên | Đường dẫn | Phong cách |
| --- | --- | --- | --- |
| 01 | Dark Signal (gốc) | `/` | Nền tối, gradient xanh–tím, chuyển động lò xo kiểu Apple |
| 02 | Mint Light | `/variants/mint/` | Nền trắng, mint/teal `#0d9488`, hero căn giữa, dải sáng xen kẽ, thẻ bo tròn — tinh thần `anscenter.com.au` |
| 03 | Field Notes | `/variants/editorial/` | Giấy ấm, mực đen, cam đất `#dc5228`, serif nghiêng Fraunces (self-hosted), bảng năng lực đánh số 01–07, ticker đối tác |

- Cả 3 mẫu dùng **chung bộ 111 key i18n** và cùng hành vi: chuyển VI/EN (ghi nhớ `astertech-lang`, giữ nguyên khi mở bảng chi tiết), nút `?lang=`, deep link `?cap=micro`, dialog năng lực, carousel kéo tay + dots, form validate, mobile sheet, reduced-motion/transparency/contrast.
- Mỗi biến thể có `index.html`, `styles.css`, `main.js`, `favicon.svg` và `fonts/` riêng để có thể deploy độc lập; đường dẫn tương đối nên chạy được cả ở thư mục gốc lẫn subpath.
- Font Fraunces trong Field Notes được tải từ Google Fonts một lần rồi **tự host** (4 file woff2: normal/italic × latin/vietnamese) — không gọi mạng ngoài khi chạy.
- Nút `Design samples` ở footer mẫu 01 và liên kết trong `designs.html` trỏ tương đối (`./`, `variants/mint/`, `variants/editorial/`).
- **Icon:** bộ icon nét mảnh phong cách iOS của **Icons8**, gồm **26 icon/trang** ở cả 3 mẫu: 7 thẻ năng lực (thẻ Digital Engineering dùng icon **AI Agent**), 3 slide nền tảng, 2 panel bộ phận, 3 mục liên hệ, 5 biểu tượng eyebrow (Năng lực, Nền tảng, Bộ phận, Lab, Liên hệ), icon lịch ở CTA, 4 icon nhãn form và icon gửi ở nút submit. Ngoài bộ line trắng, mỗi trang có thêm badge **AI Agent 3D** (3d-fluency) cạnh eyebrow Nền tảng. Icon được tải sẵn về từng thư mục `icons/` và tô màu bằng CSS `mask` + `currentColor` nên đổi màu theo theme/hover, không gọi mạng ngoài khi chạy. Credit `Icons by Icons8` (link tới icons8.com) đặt ở footer mỗi trang theo giấy phép free của Icons8 — nếu có tài khoản trả phí có thể bỏ link này.

## Điều chỉnh nhanh

| Việc cần làm | Vị trí |
| --- | --- |
| Đổi màu thương hiệu | `styles.css` → `:root` (`--accent`, `--accent-2`, `--violet`) |
| Đổi chữ / dịch thuật | `main.js` → object `I18N` (vi + en) và text mặc định trong `index.html` |
| Nội dung bảng chi tiết từng năng lực | `main.js` → object `CAPS` (vi + en), key trùng `data-cap` trên thẻ |
| Đổi ảnh/đồ hoạ | SVG inline trong `index.html` (radar, die, lattice, cube…) |
| Gắn form thật | `main.js` → khối `TODO` trong handler `submit` |
| Đổi domain/SEO | `index.html` → `canonical`, `hreflang`, `og:url`, JSON-LD |

## Tính năng tương tác

- **Thẻ năng lực click được toàn bộ bề mặt:** mỗi thẻ là một `<button>` phủ kín (`.card__hit`) → mở `<dialog>` chi tiết (nội dung riêng cho 7 lĩnh vực, VI/EN). Hỗ trợ bàn phím, Esc, click nền để đóng, khoá cuộn nền, tự trả focus về thẻ. Trên điện thoại bảng chi tiết trượt lên từ đáy (bottom sheet).
- **Deep link:** `?cap=micro` mở sẵn bảng chi tiết; `?lang=en` mở sẵn tiếng Anh. Kết hợp được: `/?lang=en&cap=dig`.
- **Carousel “Digital triplet”:** kéo 1:1, nối vận tốc, dự phóng quán tính, snap, rubber-band; điều khiển bằng ← →; dots.
- Các phần tử không tương tác (panel Hardware/Software, logo đối tác) không còn hiệu ứng hover gây hiểu nhầm là bấm được.

## Song ngữ & font

- Mặc định `vi`, ghi nhớ trong `localStorage` (`astertech-lang`), cập nhật `<html lang>`, `document.title`, meta description; chuyển không cần reload.
- Font Inter variable tự host (3 file woff2 ~144 KB, phủ tiếng Việt). Trên macOS/iOS `-apple-system` (SF Pro) được ưu tiên trước Inter. Không gọi Google Fonts/CDN.

---

## Đưa lên mạng tại https://astertech.vn/

> **Trạng thái hiện tại (18/12/2026):** site đã được đưa lên Netlify và đang live công khai tại
> **https://astertech-vn.netlify.app/** (project Netlify `astertech-vn`, đã claim, đã bật Public).
> Trong Netlify đã thêm sẵn custom domain `astertech.vn` (primary) và `www.astertech.vn` (redirect về primary),
> cả hai đang ở trạng thái **Waiting for DNS**.
>
> `astertech.vn` hiện chưa có bản ghi DNS (NXDOMAIN/không có NS) → cần vào trang quản lý tên miền tại nhà đăng ký
> để bật tên miền và thêm bản ghi DNS (hoặc trỏ nameserver về Netlify DNS).

### Bản ghi DNS cần thêm tại nhà đăng ký / DNS provider

| Loại | Tên | Giá trị |
| --- | --- | --- |
| ALIAS / ANAME / CNAME flattened (khuyến nghị) | `@` (`astertech.vn`) | `apex-loadbalancer.netlify.com` |
| hoặc A (fallback nếu provider không hỗ trợ ALIAS) | `@` (`astertech.vn`) | `75.2.60.5` |
| CNAME | `www` | `astertech-vn.netlify.app` |

Sau khi thêm, Netlify tự kiểm tra DNS và cấp HTTPS (Let's Encrypt) trong vài phút đến vài giờ.
Có thể kiểm tra bằng `dig +short astertech.vn` và `dig +short www.astertech.vn`.

### Bước 1 — Có tên miền `astertech.vn`

- Nếu **chưa có**: đăng ký `.vn` tại nhà đăng ký được VNNIC uỷ quyền (iNET, PA Vietnam, Nhân Hoà, Mắt Bão, Tenten…), chuẩn bị CCCD/hộ chiếu hoặc giấy phép DN.
- Nếu **đã có**: đăng nhập trang quản lý DNS của nhà đăng ký để thêm bản ghi ở bước 3 (hoặc chuyển nameserver về Cloudflare/Netlify nếu muốn quản lý DNS ở đó).

### Bước 2 — Chọn hosting tĩnh (miễn phí, có HTTPS tự động)

| Cách | Thao tác | Ghi chú |
| --- | --- | --- |
| **Cloudflare Pages** (khuyến nghị) | dash.cloudflare.com → Workers & Pages → Create → Pages → **Upload assets** → kéo thả thư mục `astertech-vn` (hoặc file zip) → Deploy | Miễn phí, CDN toàn cầu, HTTPS tự động, đọc `_headers` |
| **Netlify Drop** | app.netlify.com/drop → kéo thả thư mục `astertech-vn` (hoặc `astertech-vn-deploy.zip`) → Deploy | Nhanh nhất, không cần CLI; cần tài khoản Netlify để giữ site |
| **Vercel** | `cd astertech-vn && npx vercel --prod` (cần đăng nhập) | Zero-config cho site tĩnh |
| **GitHub Pages** | Đưa thư mục lên repo GitHub → Settings → Pages → deploy từ nhánh; file `CNAME` đã có sẵn | Repo public (hoặc GitHub Pro cho private) |

### Bước 3 — Trỏ tên miền

Trong dashboard hosting → **Custom domain** → thêm `astertech.vn` và `www.astertech.vn`, rồi tạo đúng các bản ghi DNS mà dashboard hiển thị. Dạng thường gặp:

| Loại | Tên | Giá trị |
| --- | --- | --- |
| CNAME | `www` | `<site>.pages.dev` / `<site>.netlify.app` / `<site>.vercel.app` (giá trị host cấp) |
| A hoặc ALIAS/flattened CNAME | `@` (`astertech.vn`) | IP/giá trị host cấp (Cloudflare Pages hỗ trợ CNAME trần; Netlify/Vercel có A record riêng) |
| TXT (nếu host yêu cầu xác minh) | `@` | giá trị xác minh của host |

Sau khi DNS cập nhật (vài phút đến 24–48 giờ), hosting tự cấp HTTPS cho `https://astertech.vn/` và `https://www.astertech.vn/`.

### Nên làm thêm khi lên production

- Thay form giả bằng endpoint thật (Formspree / Cloudflare Worker / API nội bộ) — xem `TODO` trong `main.js`.
- Bật redirect `www` → apex (hoặc ngược lại) trong cài đặt domain của hosting.
- Có thể đổi `?lang=en` thành đường dẫn `/en` riêng nếu sau này cần SEO tách ngôn ngữ.

## GitHub

Repo local đã khởi tạo nhánh `main` và commit sẵn; remote đã trỏ:
`git@github.com:buithanhtung20202563/astertech-vn.git` (SSH key trên máy đã xác thực đúng tài khoản).

Repo trên GitHub chưa tồn tại nên chưa push được. Cần đăng nhập GitHub CLI (hoặc tạo repo rỗng trên web) rồi chạy:

```bash
gh auth login                 # chọn GitHub.com → SSH (nếu chưa đăng nhập)
gh repo create buithanhtung20202563/astertech-vn --public --description "AsterTech.vn — bilingual landing page + 3 design samples"
git push -u origin main
```

Hoặc tạo repo rỗng `astertech-vn` tại github.com/new rồi chỉ cần `git push -u origin main`.

## Accessibility

- Skip link, focus-visible rõ ràng, dialog chuẩn (`showModal`, Esc, trả focus), điều khiển carousel bằng bàn phím (← →), `aria-selected` cho dots, `aria-label` đầy đủ cho thẻ năng lực và nút đóng.
- Tôn trọng `prefers-reduced-motion` (tắt marquee/aura/spring/modal animation), `prefers-reduced-transparency` (nav/sheet đặc), `prefers-contrast: more`.
- Font hệ thống, `text-size-adjust`, input 16px để tránh zoom trên iOS.
