/**
 * Sinh bản MÔ PHỎNG (HTML tĩnh) toàn bộ các trang theo bản thiết kế docs/thiet-ke-tung-trang.md.
 *
 *  - Giao diện: dùng đúng CSS + tên class của template VSTEP (chỉ để xem thử, chưa phải code của dự án).
 *  - Nội dung: lấy từ dữ liệu thật của LDP (src/data/programs, src/data/blog.ts, trang Về chúng tôi, FAQ...).
 *  - Chỗ chưa có dữ liệu thật được đánh dấu khung nét đứt "dữ liệu mẫu".
 *
 * Chạy:   node mockup/build.mjs        (kết quả ở mockup/site/, mở index.html hoặc all-pages.html)
 * Nguồn template: biến môi trường VSTEP_DIR (mặc định ~/Documents/GiapTex/GiapTech.VietgenVstepLDP)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const VSTEP = process.env.VSTEP_DIR || path.join(os.homedir(), "Documents/GiapTex/GiapTech.VietgenVstepLDP");
const OUT = path.join(HERE, "site");

if (!fs.existsSync(VSTEP)) {
  console.error("Không thấy dự án VSTEP tại", VSTEP, "- đặt biến VSTEP_DIR.");
  process.exit(1);
}

/* ───────────── tiện ích ───────────── */
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (p) => fs.readFileSync(p, "utf8");
function write(rel, content) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}
// Node 24 chạy trực tiếp file .ts (tự bỏ kiểu), không cần biên dịch.
const loadTS = (file) => import(pathToFileURL(file).href);
const stripTags = (s) => s.replace(/<[^>]+>/g, " ").replace(/\{\s*["'] ["']\s*\}/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/* ───────────── dữ liệu ───────────── */
const P = (n) => loadTS(path.join(ROOT, "src/data/programs", n + ".ts"));
const { anhGiaoTiep } = await P("anh-giao-tiep");
const { anhCelpip } = await P("anh-celpip");
const { anhQuocTich } = await P("anh-quoc-tich");
const { ducGiaoTiep } = await P("duc-giao-tiep");
const { ducChungChi } = await P("duc-chung-chi");
const { ducQuocTich } = await P("duc-quoc-tich");
const { BLOG_POSTS_SORTED, formatBlogDate } = await loadTS(path.join(ROOT, "src/data/blog.ts"));

// IELTS hiện còn viết thẳng trong page.tsx -> mô phỏng dùng khung (số buổi, học phí lấy từ trang đó).
const ieltsPlaceholder = "Nội dung chi tiết 4 khóa IELTS hiện nằm trong trang cũ, sẽ chuyển vào dữ liệu có cấu trúc ở giai đoạn P2.";
const ielts = [
  { title: "Lộ trình 0.0 ➡️ 3.0", sessions: "43 buổi, mỗi buổi 75 phút.", fee: "390.000/buổi", feePromo: true, intro: ieltsPlaceholder },
  { title: "Lộ trình 3.0 ➡️ 5.0", sessions: "45 buổi, mỗi buổi 75 phút.", fee: "390.000/buổi", feePromo: true, intro: ieltsPlaceholder },
  { title: "Lộ trình 5.0 ➡️ 6.0", sessions: "39 buổi, mỗi buổi 75 phút.", fee: "420.000/buổi", intro: ieltsPlaceholder },
  { title: "Lộ trình 6.0 ➡️ 7+", sessions: "41 buổi, mỗi buổi 75 phút.", fee: "440.000/buổi", intro: ieltsPlaceholder },
];

const GROUPS = [
  { lang: "tieng-anh", langName: "Tiếng Anh", slug: "giao-tiep", name: "Tiếng Anh giao tiếp", short: "Giao tiếp", flag: "co_nuoc_anh.jpg", data: anhGiaoTiep,
    slugs: ["lv1", "lv2", "lv3", "lv4"], names: ["Tiếng Anh LV1", "Tiếng Anh LV2", "Tiếng Anh LV3", "Tiếng Anh LV4"],
    blurb: "Xây nền từ con số 0, mở rộng vốn từ, củng cố ngữ pháp và luyện phản xạ giao tiếp 1 kèm 1 với giáo viên.",
    who: ["Người mới bắt đầu hoặc mất gốc", "Người muốn tự tin giao tiếp trong công việc, đời sống", "Người cần lộ trình riêng, lịch học linh động"] },
  { lang: "tieng-anh", langName: "Tiếng Anh", slug: "celpip", name: "CELPIP", short: "CELPIP", flag: "co_nuoc_canada.jpg", data: anhCelpip,
    slugs: ["celpip-0-2", "celpip-2-4", "celpip-4-6", "celpip-6-8", "celpip-8-9"], names: ["CELPIP 0-2", "CELPIP 2-4", "CELPIP 4-6", "CELPIP 6-8", "CELPIP 8-9+"],
    blurb: "Luyện thi CELPIP theo từng mốc điểm, dành cho người Việt định cư, làm việc hoặc xin quốc tịch Canada.",
    who: ["Người Việt tại Canada hoặc dự định sang Canada", "Người cần điểm CELPIP để định cư, quốc tịch, công việc", "Người muốn nâng điểm theo từng kỹ năng"] },
  { lang: "tieng-anh", langName: "Tiếng Anh", slug: "ielts", name: "IELTS", short: "IELTS", flag: "co_nuoc_anh.jpg", data: ielts,
    slugs: ["ielts-0-3", "ielts-3-5", "ielts-5-6", "ielts-6-7"], names: ["IELTS 0.0 → 3.0", "IELTS 3.0 → 5.0", "IELTS 5.0 → 6.0", "IELTS 6.0 → 7+"],
    blurb: "Lộ trình IELTS chia theo mốc band điểm, học 1 kèm 1 online.",
    who: ["Người cần chứng chỉ IELTS để du học, định cư, công việc", "Người muốn đi từng bước theo band điểm mục tiêu"] },
  { lang: "tieng-anh", langName: "Tiếng Anh", slug: "quoc-tich", name: "Ôn thi quốc tịch Canada/Mỹ", short: "Quốc tịch", flag: "co_nuoc_canada.jpg", data: anhQuocTich,
    slugs: ["on-thi-quoc-tich-canada-my"], names: ["Ôn thi quốc tịch Canada/Mỹ"],
    blurb: "Ôn thi quốc tịch bằng tiếng Anh cho người Việt, học 1 kèm 1 online.",
    who: ["Người Việt chuẩn bị thi quốc tịch Canada hoặc Mỹ"] },
  { lang: "tieng-duc", langName: "Tiếng Đức", slug: "giao-tiep", name: "Tiếng Đức giao tiếp", short: "Giao tiếp", flag: "co_nuoc_duc.jpg", data: ducGiaoTiep,
    slugs: ["a1", "a2", "b1", "nails", "coaching-1-1"], names: ["Tiếng Đức A1 giao tiếp", "Tiếng Đức A2 giao tiếp", "Tiếng Đức B1 giao tiếp", "Tiếng Đức ngành Nails", "Coaching giao tiếp 1-1"],
    blurb: "Từ A1 đến B1, học giao tiếp theo chủ đề thực tế; có khóa chuyên ngành Nails và coaching 1 kèm 1.",
    who: ["Người mới bắt đầu hoặc mất gốc", "Người làm Nails hoặc cần giao tiếp trong công việc", "Người rất bận, cần lịch học linh động"] },
  { lang: "tieng-duc", langName: "Tiếng Đức", slug: "chung-chi", name: "Tiếng Đức chứng chỉ", short: "Chứng chỉ", flag: "co_nuoc_duc.jpg", data: ducChungChi,
    slugs: ["a1", "a2", "b1", "b2"], names: ["Tiếng Đức A1 chứng chỉ", "Tiếng Đức A2 chứng chỉ", "Tiếng Đức B1 chứng chỉ", "Tiếng Đức B2"],
    blurb: "Luyện thi chứng chỉ tiếng Đức (Goethe, telc, ECL) từ A1 đến B2, bám cấu trúc đề thi.",
    who: ["Người cần chứng chỉ để định cư, du học, làm việc tại Đức", "Người muốn ôn đủ 4 kỹ năng theo đề thi"] },
  { lang: "tieng-duc", langName: "Tiếng Đức", slug: "quoc-tich", name: "Tiếng Đức quốc tịch", short: "Quốc tịch", flag: "co_nuoc_duc.jpg", data: ducQuocTich,
    slugs: ["on-thi", "lid"], names: ["Ôn thi quốc tịch Đức", "Luyện thi Leben in Deutschland (LiD)"],
    blurb: "Ôn thi quốc tịch Đức và luyện thi Leben in Deutschland (LiD) cho người Việt.",
    who: ["Người Việt chuẩn bị nhập quốc tịch Đức", "Người cần thi Leben in Deutschland"] },
];

const money = (fee) => (fee ? fee.replace("/buổi", "đ/buổi") : "Liên hệ tư vấn");
const COURSES = [];
GROUPS.forEach((g) =>
  g.data.forEach((raw, i) => {
    const title = raw.title.replace(/^📣\s*/, "").trim();
    const parts = title.split(" – ");
    const tagline = (parts[1] || raw.intro || g.blurb).replace(/\s+/g, " ").slice(0, 130);
    COURSES.push({
      group: g, slug: g.slugs[i], name: g.names[i], title, tagline: tagline.charAt(0).toUpperCase() + tagline.slice(1),
      sessions: raw.sessions, sessionsShort: raw.sessions ? raw.sessions.match(/^\d+ buổi/)?.[0] || raw.sessions : "",
      format: raw.format || "1 kèm 1 - Skype/Zoom/Meet", schedule: raw.schedule || "Linh động 24/7",
      fee: raw.fee, feeLabel: money(raw.fee), feePromo: raw.feePromo, intro: raw.intro, content: raw.content || [], results: raw.results || [],
      url: `chuong-trinh-hoc/${g.lang}/${g.slug}/${i < g.slugs.length ? g.slugs[i] : i}.html`,
    });
  }),
);
const groupUrl = (g) => `chuong-trinh-hoc/${g.lang}/${g.slug}.html`;

// Giáo viên, mốc lịch sử, FAQ: lấy thẳng từ các trang hiện tại.
const aboutSrc = read(path.join(ROOT, "src/app/gioi-thieu/ve-chung-toi/page.tsx"));
const TEACHERS = aboutSrc
  .split("ts-team-wrapper")
  .slice(1)
  .map((chunk) => {
    const img = chunk.match(/src="([^"]+)"/)?.[1];
    const name = chunk.match(/ts-name">([^<]+)</)?.[1];
    const cert = stripTags(chunk.match(/ts-designation">([\s\S]*?)<\/p>/)?.[1] || "");
    const bioRaw = chunk.match(/ts-designation">[\s\S]*?<\/p>\s*<p className="ts-designation">([\s\S]*?)<\/p>/)?.[1] || "";
    const bio = bioRaw.replace(/\{" "\}/g, " ").replace(/<br\s*\/?>/g, "§").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").split("§").map((s) => s.trim()).filter(Boolean);
    return { img: img?.replace("/images/", ""), name, cert, bio, lang: /Đức/.test(cert + bio.join(" ")) ? "Tiếng Đức & Tiếng Anh" : "Tiếng Anh" };
  })
  .filter((t) => t.name);
const TIMELINE = [...aboutSrc.matchAll(/slide-title[^>]*>\s*([^<]+?)\s*<\/h2>\s*<h5[^>]*>([\s\S]*?)<\/h5>/g)].map((m) => ({ year: m[1].trim(), text: stripTags(m[2]) }));

const faqSrc = read(path.join(ROOT, "src/app/gioi-thieu/cau-hoi-thuong-gap/page.tsx"));
const FAQ = faqSrc
  .split("<h3>")
  .slice(1)
  .map((part) => {
    const title = stripTags(part.split("</h3>")[0]);
    const items = part
      .split("<CollapseToggle")
      .slice(1)
      .map((seg) => {
        const q = stripTags(seg.match(/>([\s\S]*?)<\/CollapseToggle>/)?.[1] || "").replace(/^🤔\s*/, "").replace(/\s+\?$/, "?");
        let body = seg.match(/<div className="card-body">([\s\S]*?)<\/Collapse>/)?.[1] || "";
        body = body.replace(/\s*<\/div>\s*$/, "");
        body = body
          .replace(/\{\s*["'] ["']\s*\}/g, " ")
          .replace(/<br\s*\/?>/g, "<br>")
          .replace(/<Link /g, "<a ").replace(/<\/Link>/g, "</a>")
          .replace(/\s(className|rel|target|aria-[a-z]+)=("[^"]*"|\{[^}]*\})/g, "")
          .replace(/\{[^}]*\}/g, "")
          .replace(/\(\+9\)\s*847-291-4353/g, "0866.538.942") // hotline dùng chung (đã chốt)
          .replace(/\s+/g, " ");
        return { q, body };
      })
      .filter((x) => x.q);
    return { title, items };
  });

/* ───────────── thông tin trung tâm (dùng chung VSTEP) ───────────── */
const CONTACT = {
  email: "tuyensinh@vietgeneducation.edu.vn",
  phone: "0866.538.942",
  phoneRaw: "0866538942",
  locations: "Hà Nội - TP.HCM - Học online toàn quốc",
  facebook: "https://www.facebook.com/vietgeneducation",
  zalo: "https://zalo.me/0866538942",
  whatsapp: "https://wa.me/840866538942",
};

/* ───────────── trạng thái trang hiện tại + đường dẫn ───────────── */
let CUR = { file: "index.html", depth: 0 };
const R = () => "../".repeat(CUR.depth);
const h = (p) => R() + p; // liên kết tới trang khác
const A = (p) => R() + "assets/images/" + p; // ảnh của template
const L = (p) => R() + "assets/ldp/" + p; // ảnh của LDP
const popup = (cls, text, extra = "") => `<button type="button" class="${cls}" data-popup ${extra}>${text}</button>`;

/* ───────────── khung chung ───────────── */
const NAV = [
  { label: "Trang chủ", to: "index.html" },
  { label: "Giới thiệu", to: "gioi-thieu/ve-chung-toi.html", children: [
    { label: "Về chúng tôi", to: "gioi-thieu/ve-chung-toi.html" },
    { label: "Đội ngũ giáo viên", to: "gioi-thieu/doi-ngu-giao-vien.html" },
    { label: "Câu hỏi thường gặp", to: "gioi-thieu/cau-hoi-thuong-gap.html" } ] },
  { label: "Chương trình", to: "chuong-trinh-hoc.html", mega: true },
  { label: "Cảm nhận", to: "cam-nhan-hoc-vien.html" },
  { label: "Tin tức", to: "tin-tuc.html" },
  { label: "Tuyển dụng", to: "tuyen-dung.html" },
  { label: "Liên hệ", to: "lien-he.html" },
];

function menuHTML(active) {
  const isActive = (to) => (to === "index.html" ? active === to : active === to || (to !== "index.html" && active.startsWith(to.replace(/\.html$/, "/"))) || (to === "gioi-thieu/ve-chung-toi.html" && active.startsWith("gioi-thieu/")) || (to === "chuong-trinh-hoc.html" && active.startsWith("chuong-trinh-hoc")) || (to === "tin-tuc.html" && active.startsWith("tin-tuc")));
  return NAV.map((it) => {
    let sub = "";
    if (it.children) sub = `<ul class="sub-menu">${it.children.map((c) => `<li><a href="${h(c.to)}">${c.label}</a></li>`).join("")}</ul>`;
    if (it.mega) {
      const langs = ["tieng-anh", "tieng-duc"];
      sub = `<ul class="sub-menu"><li><a href="${h("chuong-trinh-hoc.html")}"><strong>Tất cả chương trình (25)</strong></a></li>${langs
        .map((lg) => {
          const gs = GROUPS.filter((g) => g.lang === lg);
          return `<li class="menu-item-has-children"><a href="#">${gs[0].langName}</a><ul class="sub-menu">${gs.map((g) => `<li><a href="${h(groupUrl(g))}">${g.short}</a></li>`).join("")}</ul></li>`;
        })
        .join("")}</ul>`;
    }
    return `<li class="${it.children || it.mega ? "menu-item-has-children" : ""}"><a href="${h(it.to)}" class="${isActive(it.to) ? "vg-active" : ""}">${it.label}</a>${sub}</li>`;
  }).join("");
}

const header = (active) => `
<div class="full-width-header header-style1 home1-modifiy">
 <header id="rs-header" class="rs-header">
  <div class="topbar-area dark-parimary-bg"><div class="container"><div class="row y-middle">
    <div class="col-md-7"><ul class="topbar-contact">
      <li><i class="flaticon-email"></i><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
      <li><i class="flaticon-location"></i>${CONTACT.locations}</li></ul></div>
    <div class="col-md-5 text-end"><ul class="topbar-right"><li class="login-register"><i class="fa fa-phone"></i>Hotline: <a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></li></ul></div>
  </div></div></div>
  <div class="menu-area menu-sticky" id="mkMenuArea"><div class="container"><div class="row y-middle">
    <div class="col-lg-2 col-6"><div class="logo-cat-wrap"><div class="logo-part"><a href="${h("index.html")}"><img src="${A("vstep/logo-horizontal.png")}" alt="VIETGEN"></a></div></div></div>
    <div class="col-lg-8 col-6 text-end"><div class="rs-menu-area"><div class="main-menu">
      <div class="mobile-menu"><button type="button" class="rs-menu-toggle" id="mkMenuToggle" aria-label="Mở menu" aria-expanded="false"><i class="fa fa-bars"></i></button></div>
      <nav class="rs-menu" id="mkNav"><ul class="nav-menu">${menuHTML(active)}</ul></nav>
    </div></div></div>
    <div class="col-lg-2 text-end relative d-none d-lg-block"><button type="button" class="vg-header-cta" data-popup><span class="vg-header-cta-text">Đăng Ký Ngay</span></button></div>
  </div></div></div>
 </header>
</div>`;

const footLinks = (arr) => arr.map(([t, p]) => `<li><a href="${h(p)}">${t}</a></li>`).join("");
const footer = () => `
<footer id="rs-footer" class="rs-footer">
 <div class="footer-top"><div class="container"><div class="row">
  <div class="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50"><h4 class="widget-title">Khám Phá</h4><ul class="site-map">${footLinks([["Về chúng tôi", "gioi-thieu/ve-chung-toi.html"], ["Đội ngũ giáo viên", "gioi-thieu/doi-ngu-giao-vien.html"], ["Câu hỏi thường gặp", "gioi-thieu/cau-hoi-thuong-gap.html"], ["Cảm nhận học viên", "cam-nhan-hoc-vien.html"], ["Tin tức", "tin-tuc.html"], ["Tuyển dụng", "tuyen-dung.html"]])}</ul></div>
  <div class="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50"><h4 class="widget-title">Chương Trình</h4><ul class="site-map">${footLinks(GROUPS.map((g) => [/^Tiếng/.test(g.name) ? g.name : `${g.langName} – ${g.name}`, groupUrl(g)]))}</ul></div>
  <div class="col-lg-3 col-md-12 col-sm-12 footer-widget md-mb-50"><h4 class="widget-title">Cơ Sở</h4><ul class="site-map">${footLinks([["Hà Nội – Ecolife, 58 Tố Hữu", "lien-he.html"], ["TP.HCM – Quận 10 & Bình Thạnh", "lien-he.html"], ["Học online toàn quốc", "lien-he.html"]])}</ul></div>
  <div class="col-lg-3 col-md-12 col-sm-12 footer-widget"><h4 class="widget-title">Liên Hệ</h4><ul class="address-widget">
    <li><i class="flaticon-location"></i><div class="desc">${CONTACT.locations}</div></li>
    <li><i class="flaticon-call"></i><div class="desc"><a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></div></li>
    <li><i class="flaticon-email"></i><div class="desc"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div></li></ul></div>
 </div></div></div>
 <div class="footer-bottom"><div class="container"><div class="row y-middle">
  <div class="col-lg-4 md-mb-20"><div class="footer-logo md-text-center"><a href="${h("index.html")}"><img src="${A("vstep/logo-horizontal-white.png")}" alt="VIETGEN"></a></div></div>
  <div class="col-lg-4 md-mb-20"><div class="copyright text-center md-text-start"><p>&copy; 2026 VIETGEN Language Education. All Rights Reserved.</p></div></div>
  <div class="col-lg-4 text-end md-text-start"><ul class="footer-social">
    <li><a href="${CONTACT.facebook}" target="_blank" rel="noopener"><i class="fa fa-facebook"></i></a></li>
    <li><a href="#"><i class="fa fa-youtube-play"></i></a></li>
    <li><a href="${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa fa-whatsapp"></i></a></li></ul></div>
 </div></div></div>
</footer>`;

const floating = () => `
<div class="vg-floating-contact">
 <a href="${CONTACT.zalo}" target="_blank" rel="noopener" class="vg-float-btn vg-float-zalo" aria-label="Chat Zalo"><svg viewBox="0 0 64 28" width="40" height="18" aria-hidden="true"><path fill="#0068ff" d="M1.6 2.2h15.1v3.6L6.9 20.1h10.2v4.1H1.1v-3.6L10.9 6.3H1.6V2.2Z M31.3 9.1h4.3v15.1h-4.1l-.2-1.9a6.3 6.3 0 0 1-5 2.3c-4.1 0-7.2-3.3-7.2-7.9s3.1-7.9 7.2-7.9c2.1 0 3.9.8 5 2.3V9.1Zm-4 11.6c2.2 0 3.8-1.7 3.8-4.1s-1.6-4.1-3.8-4.1-3.8 1.7-3.8 4.1 1.6 4.1 3.8 4.1Z M39.7 1.1h4.3v23.1h-4.3V1.1Z M55.3 24.6c-4.6 0-8.1-3.4-8.1-7.9s3.5-7.9 8.1-7.9 8.1 3.4 8.1 7.9-3.5 7.9-8.1 7.9Zm0-3.9c2.2 0 3.8-1.7 3.8-4s-1.6-4-3.8-4-3.8 1.7-3.8 4 1.6 4 3.8 4Z"/></svg></a>
 <a href="${CONTACT.facebook}" target="_blank" rel="noopener" class="vg-float-btn vg-float-facebook" aria-label="Facebook VIETGEN"><i class="fa fa-facebook"></i></a>
 <a href="${CONTACT.whatsapp}" target="_blank" rel="noopener" class="vg-float-btn vg-float-whatsapp" aria-label="Chat WhatsApp"><i class="fa fa-whatsapp"></i></a>
</div>`;

const offerBar = () => `
<div class="vg-offer-bar" id="mkOffer" role="region" aria-label="Ưu đãi có hạn" hidden><div class="vg-offer-inner">
 <div class="vg-offer-text"><span class="vg-offer-headline">Nhận ưu đãi học phí ngay hôm nay</span></div>
 <div class="vg-offer-clock"><span class="vg-offer-unit"><strong data-cd="h">11</strong><small>Giờ</small></span><i>:</i><span class="vg-offer-unit"><strong data-cd="m">59</strong><small>Phút</small></span><i>:</i><span class="vg-offer-unit"><strong data-cd="s">59</strong><small>Giây</small></span></div>
 <button type="button" class="vg-offer-cta" data-popup>Nhận Ưu Đãi</button>
 <button type="button" class="vg-offer-close" id="mkOfferClose" aria-label="Đóng thông báo ưu đãi">&times;</button>
</div></div>`;

const popupHTML = () => `
<div id="vgLeadPopup" class="vg-popup-overlay"><div class="vg-popup-box" role="dialog" aria-modal="true" aria-label="Đăng ký nhận tư vấn">
 <button type="button" class="vg-popup-close" aria-label="Đóng" data-popup-close>&times;</button>
 <div class="row g-0">
  <div class="col-lg-6 vg-popup-left">
   <div class="vg-popup-badge"><i class="fa fa-comments"></i> ĐĂNG KÝ NHẬN TƯ VẤN LỘ TRÌNH</div>
   <h3 class="vg-popup-title">HỌC 1 KÈM 1 ONLINE<br>LỘ TRÌNH RIÊNG CHO BẠN</h3>
   <div class="vg-popup-subtitle">TIẾNG ANH · TIẾNG ĐỨC · CELPIP · QUỐC TỊCH</div>
   <ul class="vg-popup-tags"><li><i class="fa fa-graduation-cap"></i> Người mới bắt đầu, mất gốc</li><li><i class="fa fa-book"></i> Ôn thi chứng chỉ, quốc tịch</li></ul>
   <div class="vg-popup-img"><img src="${L("banner/banner2.png")}" alt="Học viên VIETGEN"></div>
   <div class="vg-popup-stats"><div class="vg-popup-stat"><strong>1:1</strong><span>Giáo viên – học viên</span></div><div class="vg-popup-stat"><strong>24/7</strong><span>Lịch học linh động</span></div><div class="vg-popup-stat"><strong>25</strong><span>Khóa học</span></div><div class="vg-popup-stat"><strong>2</strong><span>Ngôn ngữ</span></div></div>
  </div>
  <div class="col-lg-6 vg-popup-right">
   <h4 class="vg-popup-form-title">Đăng Ký Nhận Tư Vấn</h4>
   <div class="vg-popup-region-tabs"><button type="button" class="vg-region-tab active" data-lang="anh">Tiếng Anh</button><button type="button" class="vg-region-tab" data-lang="duc">Tiếng Đức</button></div>
   <form class="vg-popup-form" id="mkPopupForm">
    <input type="text" placeholder="Họ và tên" required><input type="tel" placeholder="Số điện thoại" required><input type="email" placeholder="Email" required>
    <select id="mkPopupCourse"><option value="">Khóa học bạn quan tâm</option>${GROUPS.map((g) => `<optgroup label="${g.name}" data-lang="${g.lang === "tieng-anh" ? "anh" : "duc"}">${COURSES.filter((c) => c.group === g).map((c) => `<option>${esc(c.name)}</option>`).join("")}</optgroup>`).join("")}</select>
    <button type="submit" class="vg-popup-submit">NHẬN TƯ VẤN NGAY</button>
   </form>
   <div class="vg-popup-message vg-popup-message-ok" id="mkPopupMsg" role="status" hidden>Bản mô phỏng: biểu mẫu thật sẽ gửi qua /api/register (2 mail: trung tâm + xác nhận khách).</div>
   <div class="vg-popup-note"><i class="fa fa-shield"></i> Thông tin của bạn được bảo mật tuyệt đối</div>
  </div>
 </div></div></div>`;

const toolbar = () => `
<div class="mk-toolbar"><button type="button" id="mkToolToggle" aria-expanded="false">📐 Mô phỏng</button>
 <div class="mk-tool-panel" id="mkToolPanel" hidden>
  <div class="mk-tool-title">${esc(CUR.pageId || "")}</div>
  <a href="${h("all-pages.html")}">📑 Danh sách tất cả trang</a>
  <label><input type="checkbox" id="mkNotes"> Hiện nhãn khối thiết kế</label>
  <div class="mk-tool-hint">Bản dựng thử bằng CSS template VSTEP + nội dung thật của LDP. Khung nét đứt = chưa có dữ liệu.</div>
 </div></div>`;

const breadcrumbs = (title, trail) => `
<div class="rs-breadcrumbs img1" data-mk="Breadcrumb"><div class="breadcrumbs-img"><img src="${A("breadcrumbs/2.jpg")}" alt=""></div>
 <div class="breadcrumbs-text white-color"><h1 class="page-title">${esc(title)}</h1><ul>${[["Trang chủ", "index.html"], ...trail].map(([t, p], i, a) => (i === a.length - 1 ? `<li>${esc(t)}</li>` : `<li><a href="${p ? h(p) : "#"}">${esc(t)}</a></li>`)).join("")}</ul></div></div>`;

const newsletter = (title = "Đăng Ký Nhận Tư Vấn Lộ Trình", gray = false) => `
<div class="rs-newsletter style1 ${gray ? "gray-bg" : ""} mb--90 sm-mb-0 sm-pb-70" data-mk="Newsletter + QuickSignup"><div class="container"><div class="newsletter-wrap"><div class="row y-middle">
 <div class="col-lg-6 col-md-12 md-mb-30"><div class="content-part"><div class="sec-title"><div class="title-icon md-mb-15"><img src="${A("newsletter.png")}" alt=""></div><h2 class="title mb-0 white-color">${esc(title)}</h2></div></div></div>
 <div class="col-lg-6 col-md-12">${quickSignup()}</div>
</div></div></div></div>`;
const quickSignup = () => `<form class="newsletter-form mk-quick"><input type="tel" placeholder="Nhập số điện thoại của bạn" required><button type="submit">Đăng Ký</button></form><div class="vg-quick-msg vg-quick-msg-ok" hidden>Đã nhận thông tin! VIETGEN sẽ gọi lại cho bạn sớm. (mô phỏng)</div>`;

const secTitle = (sub, title, extra = "") => `<div class="sec-title ${extra}">${sub ? `<div class="sub-title primary">${sub}</div>` : ""}<h2 class="title mb-0">${title}</h2></div>`;
const headRow = (sub, title, btnHTML) => `<div class="row y-middle mb-50 md-mb-30"><div class="col-md-6 sm-mb-30">${secTitle(sub, title)}</div><div class="col-md-6"><div class="btn-part text-end sm-text-start">${btnHTML}</div></div></div>`;
const placeholderTag = (t = "Dữ liệu mẫu — chờ thông tin thật") => `<span class="mk-ph-tag">${t}</span>`;

const courseCard = (c, cls = "col-lg-4 col-md-6 mb-30") => `
<div class="${cls}"><div class="courses-item">
 <div class="img-part"><a href="${h(c.url)}"><img src="${L(c.group.flag)}" alt="${esc(c.name)}"></a></div>
 <div class="content-part">
  <ul class="meta-part"><li><span class="price">${c.feeLabel}</span></li><li><a class="categorie" href="${h(groupUrl(c.group))}">${c.group.langName} · ${c.group.short}</a></li></ul>
  <h3 class="title"><a href="${h(c.url)}">${esc(c.name)}</a></h3>
  <p class="mk-tagline">${esc(c.tagline)}</p>
  <div class="bottom-part"><div class="info-meta"><ul>${c.sessionsShort ? `<li class="user"><i class="fa fa-clock-o"></i> ${c.sessionsShort}</li>` : ""}<li class="ratings"><i class="fa fa-user-o"></i> 1 kèm 1</li></ul></div>
  <div class="btn-part"><a href="${h(c.url)}">Xem chi tiết <i class="flaticon-right-arrow"></i></a></div></div>
 </div></div></div>`;

const teamCard = (t, withBio = false) => `
<div class="mk-team"><div class="team-item"><img src="${L(t.img)}" alt="${esc(t.name)}"><div class="content-part"><h4 class="name"><a href="${h("gioi-thieu/doi-ngu-giao-vien.html")}">${esc(t.name)}</a></h4><span class="designation">${esc(t.cert)}</span></div></div>
 <div class="mk-cap"><h4>${esc(t.name)}</h4><span>${esc(t.cert)}</span>${withBio ? `<p>${t.bio.map(esc).join("<br>")}</p>` : ""}</div></div>`;

/* ───────────── dựng trang ───────────── */
const PAGES = [];
const CSS_FILES = ["bootstrap.min.css", "font-awesome.min.css", "animate.css", "linea-fonts.css", "flaticon.css", "rsmenu-main.css", "rs-spacing.css", "style.css", "responsive.css", "vietgen-fix.css", "app.css"];

function page({ file, id, kind, title, desc, active, body, note }) {
  CUR = { file, depth: file.split("/").length - 1, pageId: id };
  const content = body(); // gọi sau khi CUR đã đặt
  const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} – VIETGEN (mô phỏng)</title><meta name="description" content="${esc(desc || "")}">
<link rel="shortcut icon" href="${A("vstep/logo-badge.png")}">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
${CSS_FILES.map((f) => `<link rel="stylesheet" href="${R()}assets/css/${f}">`).join("\n")}
<link rel="stylesheet" href="${R()}assets/css/swiper-bundle.min.css">
<link rel="stylesheet" href="${R()}assets/css/mockup.css">
</head><body class="defult-home" data-page="${esc(file)}">
${header(active || file)}
${content}
${footer()}
${floating()}${offerBar()}${popupHTML()}${toolbar()}
<button type="button" id="scrollUp" aria-label="Lên đầu trang"><i class="fa fa-angle-up"></i></button>
<script src="${R()}assets/js/swiper-bundle.min.js"></script>
<script src="${R()}assets/js/mockup.js"></script>
</body></html>`;
  write(file, html);
  PAGES.push({ file, id, kind, title, note });
}

/* ═══ P01 Trang chủ ═══ */
const FEATURED = ["lv1", "celpip-0-2", "on-thi-quoc-tich-canada-my", "a1", "a1", "lid"];
const featuredCourses = [
  COURSES.find((c) => c.group.slug === "giao-tiep" && c.group.lang === "tieng-anh" && c.slug === "lv1"),
  COURSES.find((c) => c.slug === "celpip-0-2"),
  COURSES.find((c) => c.slug === "on-thi-quoc-tich-canada-my"),
  COURSES.find((c) => c.group.slug === "giao-tiep" && c.group.lang === "tieng-duc" && c.slug === "a1"),
  COURSES.find((c) => c.group.slug === "chung-chi" && c.slug === "a1"),
  COURSES.find((c) => c.slug === "lid"),
];
const catIcons = ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "1.png"];
const recentPosts = BLOG_POSTS_SORTED;

page({
  file: "index.html", id: "P01 · Trang chủ", kind: "Giữ URL, làm lại",
  title: "Học tiếng Anh, tiếng Đức 1 kèm 1 online", desc: "VIETGEN – học tiếng Anh, tiếng Đức, CELPIP, ôn thi quốc tịch 1 kèm 1 online, lộ trình riêng, lịch linh động 24/7.",
  body: () => `
<div id="rs-banner" class="rs-banner style1" data-mk="Banner (TypingTitle)"><div class="container"><div class="banner-content text-center">
 <h1 class="banner-title capitalize vg-type-title">Hơn 4 năm đào tạo <br><span class="vg-type-mark" id="mkTyping">Tiếng Anh</span></h1>
 <div class="desc mb-35">Học 1 kèm 1 online · Lộ trình thiết kế riêng cho từng học viên<br>Giáo viên chuyên nghiệp · Lịch học linh động 24/7</div>
 <div class="banner-btn">${popup("readon banner-style", "Đăng Ký Tư Vấn")}<a class="readon banner-style vg-btn-outline" href="${h("chuong-trinh-hoc.html")}">Xem Chương Trình</a></div>
</div></div></div>

<div id="rs-about" class="vg-intro-schedule pt-80 pb-80 md-pt-55 md-pb-55" data-mk="Giới thiệu + hộp 'Vì sao chọn VIETGEN' (thay hộp lịch khai giảng)"><div class="container"><div class="row">
 <div class="col-lg-7 md-mb-40"><div class="about-part">
  <div class="sec-title mb-30"><div class="sub-title primary">Về VIETGEN</div><h2 class="title">Đồng hành cùng người Việt chinh phục ngoại ngữ</h2>
   <div class="desc">VIETGEN đào tạo tiếng Anh và tiếng Đức trực tuyến theo mô hình 1 giáo viên – 1 học viên, giúp bạn hoàn thiện toàn diện 4 kỹ năng nghe, nói, đọc, viết và chuẩn bị cho các kỳ thi chứng chỉ, quốc tịch. Với hơn 4 năm kinh nghiệm đào tạo hàng chục ngàn học viên người Việt trên khắp thế giới, chúng tôi luôn lắng nghe và thấu hiểu từng học viên để cải thiện chất lượng mỗi ngày.</div></div>
  <div class="btn-part mt-25"><a class="readon" href="${h("gioi-thieu/ve-chung-toi.html")}">Tìm hiểu thêm</a></div></div></div>
 <div class="col-lg-5"><div class="vg-schedule-box"><h3 class="vg-schedule-title">Vì sao chọn VIETGEN</h3>
  <ul class="vg-schedule-list">
   <li><div class="vg-schedule-date"><span>1:1</span>kèm</div><div class="vg-schedule-desc">Học 1 giáo viên – 1 học viên, trực tuyến qua Zoom/Meet</div></li>
   <li><div class="vg-schedule-date"><span>24/7</span>lịch</div><div class="vg-schedule-desc">Tự chọn giờ học phù hợp với lịch cá nhân</div></li>
   <li><div class="vg-schedule-date"><span>4</span>kỹ năng</div><div class="vg-schedule-desc">Nghe – Nói – Đọc – Viết, lộ trình thiết kế riêng</div></li></ul>
  ${popup("readon banner-style vg-schedule-cta", "Đăng Ký Tư Vấn")}</div></div>
</div></div></div>

<div class="vg-cert-section pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Chứng chỉ & quốc tịch"><div class="container"><div class="vg-cert-box"><div class="row align-items-center">
 <div class="col-lg-7 md-mb-40">
  <h2 class="vg-cert-title">Chứng chỉ & Ôn thi quốc tịch</h2><h4 class="vg-cert-subtitle">Chọn đúng kỳ thi, học đúng lộ trình</h4>
  <p class="vg-cert-desc">VIETGEN luyện thi các chứng chỉ ngôn ngữ và ôn thi quốc tịch cho người Việt, bám sát cấu trúc đề thi của từng kỳ thi.</p>
  <h5 class="vg-cert-list-title">Tiếng Đức</h5>
  <ul class="vg-cert-list"><li><i class="fa fa-check-circle"></i> <strong>Chứng chỉ A1–B2:</strong> Goethe, telc, ECL</li><li><i class="fa fa-check-circle"></i> <strong>Quốc tịch:</strong> ôn thi và Leben in Deutschland (LiD)</li></ul>
  <h5 class="vg-cert-list-title">Tiếng Anh</h5>
  <ul class="vg-cert-list vg-cert-list-alt"><li><i class="fa fa-check-circle"></i> <strong>CELPIP</strong> 0 → 9+</li><li><i class="fa fa-check-circle"></i> <strong>IELTS</strong> 0.0 → 7+</li><li><i class="fa fa-check-circle"></i> <strong>Quốc tịch</strong> Canada/Mỹ</li></ul>
  ${popup("readon banner-style uppercase", "Nhận tư vấn lộ trình")}</div>
 <div class="col-lg-5"><div class="vg-cert-img"><img src="${L("co_nuoc_duc.jpg")}" alt="Cờ Đức"></div></div>
</div></div></div></div>

<div id="rs-categories" class="rs-categories gray-bg style1 pt-94 pb-70 md-pt-64 md-pb-40" data-mk="Danh mục (7 nhóm)"><div class="container">
 ${headRow("Chương trình", "Chọn Nhóm Chương Trình", popup("readon", "Tư vấn miễn phí"))}
 <div class="row justify-content-center">${GROUPS.map((g, i) => `<div class="col-lg-3 col-md-6 mb-30"><a class="categories-item" href="${h(groupUrl(g))}"><div class="icon-part"><img src="${A("categories/icons/" + catIcons[i])}" alt=""></div><div class="content-part"><h4 class="title">${g.name}</h4><span class="courses">${g.data.length} khóa · ${g.langName}</span></div></a></div>`).join("")}</div>
</div></div>

<div id="rs-popular-courses" class="rs-popular-courses bg6 style1 pt-94 pb-70 md-pt-64 md-pb-40" data-mk="Khóa học nổi bật (6 thẻ)"><div class="container">
 ${headRow("Khóa học", "Khóa Học Nổi Bật", `<a href="${h("chuong-trinh-hoc.html")}" class="readon">Xem tất cả</a>`)}
 <div class="row">${featuredCourses.map((c) => courseCard(c)).join("")}</div>
</div></div>

<div class="vg-format-section pt-100 pb-100 md-pt-70 md-pb-70 gray-bg" data-mk="Hình thức đào tạo (3 thẻ)"><div class="container">
 <div class="sec-title2 text-center mb-50 md-mb-30"><h2 class="title mb-16">Hình Thức <span style="color:#0b0c51">Đào Tạo</span></h2>
  <div class="desc">Lộ trình thiết kế riêng, giáo viên có kinh nghiệm giảng dạy trực tuyến và lịch học linh động theo quỹ thời gian của từng học viên.</div></div>
 <div class="row">${[
   ["zoom.jpg", "vg-overlay-orange", "1 KÈM 1<br>ONLINE", "Zoom / Meet", "Học trực tuyến 1 kèm 1", "Một giáo viên – một học viên, trao đổi trực tiếp, sửa lỗi ngay trong buổi học."],
   ["video.jpg", "vg-overlay-blue", "LỊCH HỌC<br>24/7", "Linh động", "Lịch học linh động 24/7", "Học viên tự chọn thời gian phù hợp với lịch trình cá nhân và các cam kết khác."],
   ["partner.jpg", "vg-overlay-orange", "LỘ TRÌNH<br>RIÊNG", "Cá nhân hóa", "Lộ trình riêng từng học viên", "Thiết kế theo mục tiêu, sở thích và trình độ hiện tại, từ người mới bắt đầu đến nâng cao."],
 ].map(([img, ov, ot, os, t, d], i) => `<div class="col-lg-4 col-md-6${i < 2 ? " md-mb-30" : ""}"><div class="vg-format-card"><div class="vg-format-img" style="background-image:url('${A("vstep/formats/" + img)}')"><div class="vg-format-overlay ${ov}"><h4>${ot}</h4><span>${os}</span></div></div><div class="vg-format-body"><h4 class="title">${t}</h4><p class="desc">${d}</p></div></div></div>`).join("")}</div>
</div></div>

<div class="vg-roadmap-section pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Quy trình 3 bước"><div class="container">
 <div class="sec-title2 text-center mb-50 md-mb-30"><h2 class="title mb-0">Quy Trình <span style="color:#0b0c51">Nhanh Chóng</span></h2></div>
 <div class="row">${[
   ["fa fa-pencil-square-o", "01", "Đăng ký tư vấn", "Để lại thông tin, tư vấn viên liên hệ trong thời gian sớm nhất."],
   ["fa fa-map-signs", "02", "Xếp lộ trình & học thử", "Xác định trình độ, mục tiêu và chọn khóa phù hợp, học thử trải nghiệm."],
   ["fa fa-video-camera", "03", "Học 1 kèm 1", "Học cùng giáo viên theo lịch bạn chọn, được hỗ trợ trong suốt quá trình học."],
 ].map(([ic, n, t, d], i) => `<div class="col-lg-4 col-md-4${i < 2 ? " md-mb-30" : ""}"><div class="vg-roadmap-item text-center"><div class="vg-roadmap-icon"><i class="${ic}"></i></div><div class="vg-roadmap-card"><span class="vg-roadmap-number">${n}</span><h4 class="title">${t}</h4><p class="desc">${d}</p></div></div></div>`).join("")}</div>
</div></div>

<div class="mk-commit gray-bg pt-80 pb-80 md-pt-55 md-pb-55" data-mk="Cam kết đồng hành (dùng chung VSTEP)"><div class="container">
 <div class="sec-title2 text-center mb-40 md-mb-30"><h2 class="title mb-12">Cam Kết <span style="color:#0b0c51">Đồng Hành</span></h2><div class="desc">VIETGEN đồng hành cùng bạn trong suốt quá trình học.</div></div>
 <div class="row justify-content-center">
  <div class="col-lg-5 col-md-6 md-mb-30"><div class="mk-commit-card"><i class="fa fa-road"></i><h4>Lộ trình học rõ ràng</h4><p>Mục tiêu, số buổi và nội dung từng giai đoạn được thống nhất ngay từ đầu.</p></div></div>
  <div class="col-lg-5 col-md-6"><div class="mk-commit-card"><i class="fa fa-headphones"></i><h4>Hỗ trợ 24/7</h4><p>Hỗ trợ qua hotline <a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a>, Zalo và Facebook trong suốt quá trình học.</p></div></div>
 </div></div></div>

<div class="rs-cta section-wrap gray-bg" data-mk="CTA ảnh + nút"><div class="row align-items-center">
 <div class="col-lg-6"><div class="img-part"><img src="${L("banner/banner3.png")}" alt="Học viên VIETGEN"></div></div>
 <div class="col-lg-6"><div class="content"><div class="sec-title mb-40"><h2 class="title">Sẵn sàng bắt đầu?</h2><div class="desc">Đăng ký tư vấn và học thử để được xếp lộ trình phù hợp và nhận ưu đãi.</div></div><div class="btn-part">${popup("readon banner-style uppercase", "Đăng ký ngay")}</div></div></div>
</div></div>

<div id="rs-team" class="rs-team style1 gray-bg pt-94 pb-100 md-pt-64 md-pb-70" data-mk="Đội ngũ giáo viên (Swiper)"><div class="container">
 ${headRow("Giáo viên", "Đội Ngũ Giáo Viên", `<a href="${h("gioi-thieu/doi-ngu-giao-vien.html")}" class="readon">Xem tất cả</a>`)}
 <div class="swiper mk-swiper" data-swiper='{"loop":true,"spaceBetween":30,"autoplay":{"delay":5000,"disableOnInteraction":false},"breakpoints":{"0":{"slidesPerView":1},"576":{"slidesPerView":2},"992":{"slidesPerView":4}}}'><div class="swiper-wrapper">${TEACHERS.map((t) => `<div class="swiper-slide">${teamCard(t)}</div>`).join("")}</div></div>
</div></div>

<div class="rs-testimonial home-style1 pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Cảm nhận đối tác (Swiper)"><div class="container">
 <div class="sec-title mb-50 md-mb-30 text-center"><div class="sub-title primary">Cảm nhận</div><h2 class="title mb-0">Đối Tác Nói Gì Về VIETGEN</h2></div>
 <div class="swiper mk-swiper" data-swiper='{"loop":true,"spaceBetween":30,"autoplay":{"delay":6000,"disableOnInteraction":false},"pagination":{"el":".swiper-pagination","clickable":true},"breakpoints":{"0":{"slidesPerView":1},"768":{"slidesPerView":2}}}'><div class="swiper-wrapper">${[
   ["Chúng tôi muốn gửi lời cảm ơn chân thành nhất tới toàn thể đội ngũ của VIETGEN đã phối hợp hỗ trợ học viện giảng dạy tiếng Anh cho học viên. Sự hỗ trợ chuyên nghiệp và chất lượng của quý trung tâm đã giúp chúng tôi đạt được những mục tiêu đào tạo một cách hiệu quả và thành công.", "img_1.jpg", "Đơn vị hợp tác", "Đào tạo tiếng Anh"],
   ["Việc có được các khóa học chất lượng từ VIETGEN không chỉ giúp nhân sự của chúng tôi nâng cao trình độ ngôn ngữ mà còn mở ra cơ hội mới trong công việc và sự phát triển mỗi cá nhân. Chúng tôi rất đánh giá cao sự linh hoạt trong việc tùy chỉnh nội dung đào tạo.", "img_2.jpg", "Đơn vị hợp tác", "Đào tạo tiếng Anh"],
   ["Những giáo viên tận tâm và giàu kinh nghiệm của trung tâm đã tạo ra một môi trường học tập tích cực và động viên, giúp nhân sự của chúng tôi tự tin hơn khi sử dụng tiếng Đức trong công việc hàng ngày.", "img_3.jpg", "Đơn vị hợp tác", "Đào tạo tiếng Đức"],
 ].map(([t, im, n, d]) => `<div class="swiper-slide"><div class="testi-item"><div class="author-desc"><div class="desc"><img class="quote" src="${A("testimonial/style5/quote2.png")}" alt="">${t}</div><div class="author-img"><img src="${L("clients/" + im)}" alt=""></div></div><div class="author-part"><span class="name">${n}</span><span class="designation">${d}</span></div></div></div>`).join("")}</div><div class="swiper-pagination"></div></div>
</div></div>

<div class="rs-partner pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Đối tác (logo chạy)"><div class="container">
 <div class="sec-title2 text-center mb-50 md-mb-30"><h2 class="title mb-0">Đơn Vị <span style="color:#0b0c51">Hợp Tác Đào Tạo</span></h2></div>
 <div class="swiper mk-swiper" data-swiper='{"loop":true,"spaceBetween":30,"autoplay":{"delay":2500,"disableOnInteraction":false},"breakpoints":{"0":{"slidesPerView":2},"768":{"slidesPerView":3},"992":{"slidesPerView":5}}}'><div class="swiper-wrapper">${[1, 2, 3, 4, 5, 6].map((i) => `<div class="swiper-slide"><div class="partner-item"><img src="${L("clients/client" + i + ".png")}" alt="Đối tác ${i}"></div></div>`).join("")}</div></div>
</div></div>

<div class="rs-counter mk-counters pt-80 pb-80" data-mk="Số liệu (đếm khi cuộn)"><div class="container"><div class="row couter-area">${[
  [16250, "Đăng ký học thử"], [6730, "Học viên tiếng Anh"], [9140, "Học viên tiếng Đức"], [16, "Đơn vị hợp tác"],
].map(([n, t]) => `<div class="col-md-3 col-6 sm-mb-30"><div class="counter-item text-center"><div class="counter-text"><h2 class="rs-count" data-count="${n}">${n.toLocaleString("vi-VN")}</h2><h4 class="title mb-0">${t}</h4></div></div></div>`).join("")}</div></div></div>

<div class="bg2"><div id="rs-blog" class="rs-blog style1 pt-94 pb-100 md-pt-64 md-pb-70" data-mk="Tin tức mới nhất (3 + 3)"><div class="container">
 <div class="sec-title mb-60 md-mb-30 text-center"><div class="sub-title primary">Tin tức</div><h2 class="title mb-0">Bài Viết Mới Nhất</h2></div>
 <div class="row">
  <div class="col-lg-7 col-md-12 pr-75 md-pr-15 md-mb-50">${recentPosts.slice(0, 3).map((p, i) => `<div class="row align-items-center no-gutter white-bg blog-item${i < 2 ? " mb-30" : ""}"><div class="col-md-6"><div class="image-part"><a href="${h("tin-tuc/" + p.slug + ".html")}"><img src="${L(p.image.replace("/images/", ""))}" alt=""></a></div></div><div class="col-md-6"><div class="blog-content"><ul class="blog-meta"><li><i class="fa fa-user-o"></i> ${p.author}</li></ul><h3 class="title"><a href="${h("tin-tuc/" + p.slug + ".html")}">${esc(p.shortTitle)}</a></h3><div class="btn-part"><a class="readon-arrow" href="${h("tin-tuc/" + p.slug + ".html")}">Đọc tiếp</a></div></div></div></div>`).join("")}</div>
  <div class="col-lg-5 lg-pl-0">${recentPosts.slice(3, 6).map((p, i) => { const [y, m, d] = p.date.split("-"); return `<div class="events-short${i < 2 ? " mb-30" : ""}"><div class="date-part"><span class="month">Th${+m}</span><div class="date">${+d}</div></div><div class="content-part"><div class="categorie"><a href="${h("tin-tuc.html")}">${p.category}</a></div><h4 class="title mb-0"><a href="${h("tin-tuc/" + p.slug + ".html")}">${esc(p.shortTitle)}</a></h4></div></div>`; }).join("")}</div>
 </div></div></div>
 ${newsletter("Để Lại Số Điện Thoại, VIETGEN Gọi Tư Vấn")}</div>`,
});

/* ═══ P02 Về chúng tôi ═══ */
page({
  file: "gioi-thieu/ve-chung-toi.html", id: "P02 · Về chúng tôi", kind: "Giữ URL, làm lại", title: "Về chúng tôi", desc: "Về VIETGEN – trung tâm tiếng Anh, tiếng Đức 1 kèm 1 online.", active: "gioi-thieu/ve-chung-toi.html",
  body: () => `${breadcrumbs("Về Chúng Tôi", [["Giới thiệu", ""], ["Về chúng tôi", ""]])}
<div id="rs-about" class="rs-about style1 pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Giới thiệu"><div class="container"><div class="row align-items-center">
 <div class="col-lg-6 order-last padding-0 md-pl-15 md-pr-15 md-mb-30"><div class="img-part"><img src="${L("team/meeting_1.jpg")}" alt="Lễ ký kết hợp đồng"></div></div>
 <div class="col-lg-6 pr-70 md-pr-15"><div class="sec-title"><div class="sub-title primary">Về VIETGEN</div><h2 class="title mb-17">Giáo dục không biên giới</h2>
  <div class="bold-text mb-22">Đồng hành cùng người Việt trên khắp thế giới chinh phục ngoại ngữ.</div>
  <div class="desc">Xuất phát từ lớp học tự kèm cho các du học sinh nhằm nâng cao khả năng giao tiếp tiếng Anh cho nhau ở các nước Úc, Anh, Mỹ, VIETGEN ngày nay đào tạo tiếng Anh và tiếng Đức theo mô hình 1 giáo viên – 1 học viên cho cộng đồng người Việt trong và ngoài nước.</div></div></div>
</div></div></div>

<div class="rs-cta style2" data-mk="CTA"><div class="partition-bg-wrap inner-page"><div class="container"><div class="row y-bottom">
 <div class="col-lg-6 pb-50 md-pt-70 md-pb-70"><div class="video-wrap"><a class="popup-videos" href="${CONTACT.facebook}" target="_blank" rel="noopener"><i class="fa fa-play"></i><h4 class="title mb-0">Xem hoạt động của VIETGEN</h4></a></div></div>
 <div class="col-lg-6 pl-62 pt-134 pb-150 md-pt-50 md-pb-50 md-pl-15"><div class="sec-title mb-40 md-mb-20"><h2 class="title mb-16">Bắt đầu hành trình cùng VIETGEN</h2><div class="desc">Đăng ký tư vấn để được xếp lộ trình học phù hợp với mục tiêu của bạn.</div></div><div class="btn-part"><a class="readon2" href="${h("lien-he.html")}">Liên hệ ngay</a></div></div>
</div></div></div></div>

<div id="rs-counter" class="rs-counter style2-about pt-100 md-pt-70 mk-counters" data-mk="Số liệu"><div class="container"><div class="row couter-area">${[[16250, "Đăng ký học thử", 1], [6730, "Học viên tiếng Anh", 2], [9140, "Học viên tiếng Đức", 3]].map(([n, t, b]) => `<div class="col-md-4 sm-mb-30"><div class="counter-item text-center"><div class="counter-bg"><img src="${A("counter/bg" + b + ".png")}" alt=""></div><div class="counter-text"><h2 class="rs-count" data-count="${n}">${n.toLocaleString("vi-VN")}</h2><h4 class="title mb-0">${t}</h4></div></div></div>`).join("")}</div></div></div>

<div class="rs-about style1 pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Tab Tầm nhìn / Sứ mệnh / Giá trị / Hành trình"><div class="container"><div class="row align-items-center">
 <div class="col-lg-6 padding-0 md-pl-15 md-pr-15 md-mb-30"><div class="img-part"><img src="${L("team/meeting_2.jpg")}" alt=""></div>
  <ul class="nav nav-tabs histort-part" role="tablist" data-tabs>${[["tab-vision", "fa fa-eye", "Tầm nhìn"], ["tab-mission", "fa fa-flag", "Sứ mệnh"], ["tab-values", "fa fa-diamond", "Giá trị cốt lõi"], ["tab-history", "fa fa-history", "Hành trình"]].map(([id, ic, lb], i, a) => `<li class="nav-item tab-btns single-history${i === a.length - 1 ? " last-item" : ""}"><button type="button" class="nav-link tab-btn${i === 0 ? " active" : ""}" data-tab="${id}"><span class="icon-part"><i class="${ic}"></i></span>${lb}</button></li>`).join("")}</ul></div>
 <div class="col-lg-5 offset-lg-1"><div class="tab-content tabs-content">
  <div class="tab-pane tab fade show active" id="tab-vision"><div class="sec-title mb-25"><h2 class="title">Tầm nhìn</h2><div class="desc">Bằng khát vọng tiên phong cùng chiến lược đầu tư bền vững, VIETGEN định hướng phát triển thành một tập đoàn đa sản phẩm giáo dục cho người Việt trên toàn cầu và trong nước. Không ngừng đổi mới, sáng tạo để kiến tạo hệ sinh thái các sản phẩm giáo dục chất lượng. Quyết tâm trở thành thương hiệu giảng dạy đáng tin của mọi thế hệ.</div></div></div>
  <div class="tab-pane tab fade" id="tab-mission"><div class="sec-title mb-25"><h2 class="title">Sứ mệnh</h2><div class="desc">Đồng hành cùng người Việt trên khắp thế giới chinh phục ngoại ngữ – Giáo dục không biên giới.</div></div></div>
  <div class="tab-pane tab fade" id="tab-values"><div class="sec-title mb-25"><h2 class="title">Giá trị cốt lõi</h2><div class="desc"><strong>VIET (VietNam):</strong> tự hào lan tỏa nét đẹp giá trị, tinh thần của người Việt; luôn sáng tạo, chăm chỉ, vượt khó, tương trợ giúp đỡ đồng bào trong và ngoài nước.<br><strong>G (Global):</strong> hướng tới sống và làm việc đạt tiêu chuẩn công dân toàn cầu.<br><strong>E (Education):</strong> luôn học hỏi thêm những điều mới để nâng cao giá trị bản thân theo thời gian.<br><strong>N (Net):</strong> xóa nhòa khoảng cách địa lý trong học tập, xây dựng mạng lưới dạy ngôn ngữ cho cộng đồng người Việt toàn cầu.</div></div></div>
  <div class="tab-pane tab fade" id="tab-history"><div class="sec-title mb-25"><h2 class="title">Hành trình</h2><div class="desc">${TIMELINE.map((t) => `<strong>${esc(t.year)}:</strong> ${esc(t.text)}`).join("<br><br>")}</div></div></div>
 </div></div>
</div></div></div>

<div id="rs-team" class="rs-team style1 pt-94 pb-100 md-pt-64 md-pb-70 gray-bg" data-mk="Đội ngũ giáo viên (Swiper)"><div class="container">
 <div class="sec-title mb-50 md-mb-30"><div class="sub-title primary">Giáo viên</div><h2 class="title mb-0">Đạt Chuẩn Chất Lượng Quốc Tế</h2></div>
 <div class="swiper mk-swiper" data-swiper='{"loop":true,"spaceBetween":30,"autoplay":{"delay":5000,"disableOnInteraction":false},"breakpoints":{"0":{"slidesPerView":1},"576":{"slidesPerView":2},"992":{"slidesPerView":4}}}'><div class="swiper-wrapper">${TEACHERS.map((t) => `<div class="swiper-slide">${teamCard(t)}</div>`).join("")}</div></div>
</div></div>

<div class="rs-testimonial style2 pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Cảm nhận"><div class="container"><div class="row">
 <div class="col-lg-5 pr-90 md-pr-15 md-mb-30"><div class="donation-part"><img src="${L("team/meeting_3.jpg")}" alt=""><h3 class="title mb-10">Đối tác tin tưởng VIETGEN</h3><div class="desc mb-38">Hợp tác đào tạo với 16 đơn vị lớn nhỏ.</div><div class="btn-part"><a class="readon2" href="${h("cam-nhan-hoc-vien.html")}">Xem cảm nhận</a></div></div></div>
 <div class="col-lg-7 lg-pl-0 ml--15 md-ml-0">${["img_1.jpg", "img_3.jpg"].map((im, i) => `<div class="testi-wrap${i === 0 ? " mb-50" : ""}"><div class="img-part"><img src="${L("clients/" + im)}" alt=""></div><div class="content-part new-content pt-12"><div class="desc">${i === 0 ? "Sự hỗ trợ chuyên nghiệp và chất lượng của VIETGEN đã giúp chúng tôi đạt được những mục tiêu đào tạo một cách hiệu quả và thành công." : "Những giáo viên tận tâm và giàu kinh nghiệm đã giúp nhân sự của chúng tôi tự tin hơn khi sử dụng tiếng Đức trong công việc hàng ngày."}</div><div class="info"><h5 class="name">Đơn vị hợp tác</h5><div class="designation">${i === 0 ? "Đào tạo tiếng Anh" : "Đào tạo tiếng Đức"}</div></div></div></div>`).join("")}</div>
</div></div></div>
${newsletter()}`,
});

/* ═══ P03 Đội ngũ giáo viên ═══ */
page({
  file: "gioi-thieu/doi-ngu-giao-vien.html", id: "P03 · Đội ngũ giáo viên", kind: "Mới", title: "Đội ngũ giáo viên", desc: "Đội ngũ giáo viên VIETGEN đạt chuẩn chất lượng quốc tế.", active: "gioi-thieu/doi-ngu-giao-vien.html",
  body: () => `${breadcrumbs("Đội Ngũ Giáo Viên", [["Giới thiệu", ""], ["Đội ngũ giáo viên", ""]])}
<div id="rs-team" class="rs-team style1 pt-94 pb-100 md-pt-64 md-pb-70 white-bg" data-mk="Lưới giáo viên (dữ liệu từ trang Về chúng tôi)"><div class="container">
 <div class="sec-title text-center mb-45"><span class="sub-title">Giáo viên</span><h2 class="title">Đạt Chuẩn Chất Lượng Quốc Tế</h2><p class="desc pt-20">Đội ngũ giáo viên có chứng chỉ quốc tế, kinh nghiệm giảng dạy trực tuyến và thời gian sinh sống, làm việc ở nước ngoài.</p></div>
 <div class="row">${TEACHERS.map((t) => `<div class="col-lg-4 col-sm-6 mb-30">${teamCard(t, true)}</div>`).join("")}</div></div>
${newsletter()}`,
});

/* ═══ P04 FAQ ═══ */
function fixLinks(html) {
  return html.replace(/href="\/([^"#]*)"/g, (m, p) => `href="${h((p || "index") + ".html")}"`);
}
page({
  file: "gioi-thieu/cau-hoi-thuong-gap.html", id: "P04 · Câu hỏi thường gặp", kind: "Giữ URL, làm lại", title: "Câu hỏi thường gặp", desc: "Giải đáp các thắc mắc thường gặp khi đăng ký học tại VIETGEN.", active: "gioi-thieu/cau-hoi-thuong-gap.html",
  body: () => `${breadcrumbs("Câu Hỏi Thường Gặp", [["Giới thiệu", ""], ["Câu hỏi thường gặp", ""]])}
<div class="rs-faq gray-bg pt-100 pb-100 md-pt-70 md-pb-70" data-mk="FAQ (accordion + lọc nhóm)"><div class="container"><div class="row">
 <div class="col-lg-8 md-mb-50">
  <div class="mk-filter" data-filter-group="faq"><button type="button" class="active" data-f="all">Tất cả</button>${FAQ.map((g, i) => `<button type="button" data-f="g${i}">${esc(g.title)}</button>`).join("")}</div>
  ${FAQ.map((g, gi) => `<div class="mk-faq-group" data-g="g${gi}"><h4 class="mk-faq-title">${esc(g.title)}</h4><div class="accordion-box">${g.items.map((it, i) => `<div class="card accordion block"><div class="card-header"><h5 class="mb-0"><button type="button" class="btn btn-link acc-btn ${gi === 0 && i === 0 ? "" : "collapsed"}" aria-expanded="${gi === 0 && i === 0}">${esc(it.q)}</button></h5></div><div class="collapse ${gi === 0 && i === 0 ? "show" : ""}"><div class="card-body acc-content">${fixLinks(it.body)}</div></div></div>`).join("")}</div></div>`).join("")}
 </div>
 <div class="col-lg-4"><div class="mk-side-card"><h4>Cần tư vấn thêm?</h4><p>Gọi hotline hoặc để lại thông tin, tư vấn viên sẽ liên hệ.</p><p><i class="fa fa-phone"></i> <a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></p>${popup("readon", "Đăng ký tư vấn")}</div></div>
</div></div></div>${newsletter()}`,
});

/* ═══ P05 Tất cả chương trình ═══ */
page({
  file: "chuong-trinh-hoc.html", id: "P05 · Tất cả chương trình", kind: "Mới", title: "Chương trình học", desc: "25 khóa tiếng Anh, tiếng Đức, CELPIP, IELTS và ôn thi quốc tịch, học 1 kèm 1 online.", active: "chuong-trinh-hoc.html",
  body: () => `${breadcrumbs("Chương Trình Học", [["Chương trình học", ""]])}
<div id="rs-popular-courses" class="rs-popular-courses style3 pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Bộ lọc + lưới 25 khóa"><div class="container">
 <div class="mk-filter mk-filter-lg" data-filter-group="courses-lang"><button type="button" class="active" data-f="all">Tất cả <b>${COURSES.length}</b></button><button type="button" data-f="tieng-anh">Tiếng Anh <b>${COURSES.filter((c) => c.group.lang === "tieng-anh").length}</b></button><button type="button" data-f="tieng-duc">Tiếng Đức <b>${COURSES.filter((c) => c.group.lang === "tieng-duc").length}</b></button></div>
 <div class="mk-filter" data-filter-group="courses-group"><button type="button" class="active" data-f="all">Mọi nhóm</button>${["Giao tiếp", "Chứng chỉ", "Quốc tịch", "CELPIP", "IELTS"].map((n) => `<button type="button" data-f="${n}">${n}</button>`).join("")}</div>
 <p class="mk-count"><span id="mkCount">${COURSES.length}</span> khóa phù hợp</p>
 <div class="row" id="mkCourseGrid">${COURSES.map((c) => courseCard(c, `col-lg-4 col-md-6 mb-30 mk-course" data-lang="${c.group.lang}" data-grp="${c.group.short}`)).join("")}</div>
 <div class="mk-empty" id="mkEmpty" hidden>Chưa có khóa phù hợp. <button type="button" class="readon" data-popup>Nhận tư vấn</button></div>
</div></div>${newsletter()}`,
});

/* ═══ P06 Trang nhóm (7) ═══ */
GROUPS.forEach((g) => {
  const list = COURSES.filter((c) => c.group === g);
  const side = GROUPS.filter((x) => x.lang === g.lang);
  const posts = BLOG_POSTS_SORTED.filter((p) => p.relatedProgram.href.endsWith(`/${g.lang}/${g.slug}`)).slice(0, 3);
  page({
    file: groupUrl(g), id: `P06 · Nhóm: ${g.name}`, kind: "Giữ URL, đổi vai trò", title: g.name, desc: g.blurb, active: groupUrl(g),
    body: () => `${breadcrumbs(g.name, [["Chương trình học", "chuong-trinh-hoc.html"], [g.langName, ""], [g.short, ""]])}
<div class="rs-popular-courses style3 gray-bg pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Giới thiệu nhóm + thẻ khóa + sidebar"><div class="container"><div class="row">
 <div class="col-lg-8 md-mb-50">
  <div class="mk-group-intro"><h2 class="title">${esc(g.name)}</h2><p>${esc(g.blurb)}</p><h5>Dành cho ai</h5><ul class="review-list">${g.who.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
  <div class="row">${list.map((c) => courseCard(c, "col-md-6 mb-30")).join("")}</div>
  ${posts.length ? `<h4 class="mk-faq-title mt-40">Bài viết liên quan</h4>${posts.map((p) => `<div class="mk-rel"><a href="${h("tin-tuc/" + p.slug + ".html")}">${esc(p.title)}</a><span>${formatBlogDate(p.date)}</span></div>`).join("")}` : ""}
 </div>
 <div class="col-lg-4"><div class="mk-sticky"><div class="mk-side-card"><h4>Chương trình ${g.langName}</h4><ul class="mk-side-menu">${side.map((x) => `<li class="${x === g ? "active" : ""}"><a href="${h(groupUrl(x))}">${x.name} <span>${x.data.length}</span></a></li>`).join("")}</ul></div>
  <div class="mk-side-card"><h4>Tư vấn miễn phí</h4><p><i class="fa fa-phone"></i> <a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></p>${popup("readon", "Đăng ký tư vấn")}</div></div></div>
</div></div></div>${newsletter()}`,
  });
});

/* ═══ P07 Chi tiết khóa (25) ═══ */
const entryHTML = (e) => (typeof e === "string" ? esc(e) : `<span class="theme_color">${esc(e.label)}:</span> ${esc(e.text)}`);
const hasFeedback = (c) => c.group.lang === "tieng-anh";
COURSES.forEach((c) => {
  const g = c.group;
  const related = [...COURSES.filter((x) => x.group === g && x !== c), ...COURSES.filter((x) => x.group.lang === g.lang && x.group !== g)].slice(0, 3);
  const tabs = [["t-over", "Tổng quan"]];
  if (c.results.length) tabs.push(["t-road", "Lộ trình"]);
  tabs.push(["t-teach", "Giảng viên"], ["t-faq", "Hỏi đáp"]);
  if (hasFeedback(c)) tabs.push(["t-rev", "Đánh giá"]);
  const faqItems = FAQ[0].items.slice(0, 5);
  page({
    file: c.url, id: `P07 · Chi tiết: ${c.name}`, kind: "Mới", title: c.name, desc: c.tagline, active: groupUrl(g).replace(/\.html$/, "/") + "x",
    body: () => `${breadcrumbs(c.name, [["Chương trình học", "chuong-trinh-hoc.html"], [g.name, groupUrl(g)], [c.name, ""]])}
<section class="intro-section gray-bg pt-94 pb-100 md-pt-64 md-pb-70" data-mk="Chi tiết khóa: tab + thẻ thông tin"><div class="container"><div class="row clearfix">
 <div class="col-lg-8 md-mb-50"><div class="intro-info-tabs">
  <div class="mk-course-head"><span class="mk-chip">${g.langName} · ${g.short}</span><h2>${esc(c.title)}</h2><ul class="mk-meta">${c.sessionsShort ? `<li><i class="fa fa-clock-o"></i> ${c.sessionsShort}</li>` : ""}<li><i class="fa fa-user-o"></i> 1 kèm 1</li><li><i class="fa fa-calendar-o"></i> ${esc(c.schedule)}</li></ul></div>
  <ul class="nav nav-tabs intro-tabs tabs-box" role="tablist" data-tabs>${tabs.map(([id, lb], i) => `<li class="nav-item tab-btns"><button type="button" class="nav-link tab-btn${i === 0 ? " active" : ""}" data-tab="${id}">${lb}</button></li>`).join("")}</ul>
  <div class="tab-content tabs-content">
   <div class="tab-pane tab fade show active" id="t-over"><div class="content white-bg pt-30"><div class="course-overview"><div class="inner-box">
    <h4>Tổng quan khóa học</h4>${c.intro ? `<p ${/Nội dung chi tiết 4 khóa IELTS/.test(c.intro) ? 'class="mk-ph"' : ""}>${esc(c.intro)}</p>` : ""}
    ${c.content.map((b) => `${b.heading ? `<h3>${esc(b.heading)}</h3>` : ""}${b.intro ? `<p>${esc(b.intro)}</p>` : ""}${b.items ? `<ul class="review-list">${b.items.map((e) => `<li>${entryHTML(e)}</li>`).join("")}</ul>` : ""}`).join("")}
   </div></div></div></div>
   ${c.results.length ? `<div class="tab-pane fade" id="t-road"><div class="content"><div class="accordion-box">${c.results.map((r, i) => `<div class="card accordion block"><div class="card-header"><h5 class="mb-0"><button type="button" class="btn btn-link acc-btn ${i === 0 ? "" : "collapsed"}">${esc(r.title)}</button></h5></div><div class="collapse ${i === 0 ? "show" : ""}"><div class="card-body acc-content"><ul class="review-list">${r.items.map((e) => `<li>${entryHTML(e)}</li>`).join("")}</ul></div></div></div>`).join("")}</div></div></div>` : ""}
   <div class="tab-pane fade" id="t-teach"><div class="content pt-30 pb-30 pl-30 pr-30 white-bg"><h3 class="instructor-title">Giáo viên của khóa</h3><div class="row rs-team style1 transparent-bg clearfix">${TEACHERS.filter((t) => g.lang === "tieng-duc" ? /Đức/.test(t.lang) : true).slice(0, 2).map((t) => `<div class="col-lg-6 col-md-6 col-sm-12 sm-mb-30">${teamCard(t)}</div>`).join("")}</div><p class="mk-note">Danh sách giáo viên theo từng khóa cần xác nhận với trung tâm (mô phỏng lấy 2 giáo viên đầu theo ngôn ngữ).</p></div></div>
   <div class="tab-pane fade" id="t-faq"><div class="content"><div class="accordion-box">${faqItems.map((it, i) => `<div class="card accordion block"><div class="card-header"><h5 class="mb-0"><button type="button" class="btn btn-link acc-btn ${i === 0 ? "" : "collapsed"}">${esc(it.q)}</button></h5></div><div class="collapse ${i === 0 ? "show" : ""}"><div class="card-body acc-content">${fixLinks(it.body)}</div></div></div>`).join("")}</div></div></div>
   ${hasFeedback(c) ? `<div class="tab-pane fade" id="t-rev"><div class="content pt-30 pb-30 white-bg"><div class="mk-gallery">${[1, 2, 3, 4, 5, 6].map((i) => `<a href="${L("feedback/tienganh/img_" + i + ".png")}" data-lightbox><img src="${L("feedback/tienganh/img_" + i + ".png")}" alt="Phản hồi học viên ${i}" loading="lazy"></a>`).join("")}</div></div></div>` : ""}
  </div></div></div>
 <div class="video-column col-lg-4"><div class="inner-column mk-sticky">
  <div class="intro-video media-icon"><img class="video-img" src="${L(g.flag)}" alt="${esc(g.name)}"><h4>${esc(c.name)}</h4></div>
  <div class="course-features-info"><ul>
   ${c.sessions ? `<li class="lectures-feature"><i class="fa fa-clock-o"></i><span class="label">Số buổi</span><span class="value">${esc(c.sessions.replace(/\.$/, ""))}</span></li>` : ""}
   <li class="lectures-feature"><i class="fa fa-user-o"></i><span class="label">Hình thức</span><span class="value">${esc(c.format)}</span></li>
   <li class="lectures-feature"><i class="fa fa-calendar-o"></i><span class="label">Lịch học</span><span class="value">${esc(c.schedule)}</span></li>
   <li class="lectures-feature"><i class="fa fa-money"></i><span class="label">Học phí</span><span class="value">${c.feeLabel}</span></li>
   ${c.fee && c.feePromo ? `<li class="lectures-feature mk-promo"><i class="fa fa-gift"></i><span class="label">Ưu đãi</span><span class="value">Chưa bao gồm ưu đãi trong tháng</span></li>` : ""}
  </ul></div>
  <div class="btn-part">${popup("btn readon2", "Đăng Ký Khóa Này", `data-course="${esc(c.name)}"`)}<a class="mk-call" href="tel:${CONTACT.phoneRaw}"><i class="fa fa-phone"></i> ${CONTACT.phone}</a></div>
 </div></div>
</div>
<div class="mk-related"><h4 class="mk-faq-title">Khóa học liên quan</h4><div class="row">${related.map((x) => courseCard(x, "col-lg-4 col-md-6 mb-30")).join("")}</div></div>
</div></section>${newsletter("Đăng Ký Tư Vấn Miễn Phí", true)}`,
  });
});

/* ═══ P08 Cảm nhận học viên ═══ */
page({
  file: "cam-nhan-hoc-vien.html", id: "P08 · Cảm nhận học viên", kind: "Giữ URL, làm lại", title: "Cảm nhận học viên", desc: "Cảm nhận của học viên và đối tác về các khóa học tại VIETGEN.", active: "cam-nhan-hoc-vien.html",
  body: () => `${breadcrumbs("Cảm Nhận Học Viên", [["Cảm nhận học viên", ""]])}
<div class="rs-testimonial home-style1 pt-100 pb-70 md-pt-70" data-mk="Cảm nhận đối tác (Swiper)"><div class="container"><div class="sec-title mb-50 md-mb-30 text-center"><div class="sub-title primary">Đối tác</div><h2 class="title mb-0">Đơn Vị Hợp Tác Nói Gì</h2></div>
 <div class="swiper mk-swiper" data-swiper='{"loop":true,"spaceBetween":30,"pagination":{"el":".swiper-pagination","clickable":true},"breakpoints":{"0":{"slidesPerView":1},"768":{"slidesPerView":2}}}'><div class="swiper-wrapper">${[
   ["Việc có được các khóa học chất lượng từ VIETGEN không chỉ giúp nhân sự của chúng tôi nâng cao trình độ ngôn ngữ mà còn mở ra cơ hội mới trong công việc và sự phát triển mỗi cá nhân.", "img_2.jpg", "Đào tạo tiếng Anh"],
   ["Những giáo viên tận tâm và giàu kinh nghiệm của trung tâm đã tạo ra một môi trường học tập tích cực và động viên, giúp nhân sự của chúng tôi tự tin hơn khi sử dụng tiếng Đức.", "img_3.jpg", "Đào tạo tiếng Đức"],
   ["Sự hỗ trợ chuyên nghiệp và chất lượng của quý trung tâm đã giúp chúng tôi đạt được những mục tiêu đào tạo một cách hiệu quả và thành công.", "img_1.jpg", "Đào tạo tiếng Anh"],
 ].map(([t, im, d]) => `<div class="swiper-slide"><div class="testi-item"><div class="author-desc"><div class="desc"><img class="quote" src="${A("testimonial/style5/quote2.png")}" alt="">${t}</div><div class="author-img"><img src="${L("clients/" + im)}" alt=""></div></div><div class="author-part"><span class="name">Đơn vị hợp tác</span><span class="designation">${d}</span></div></div></div>`).join("")}</div><div class="swiper-pagination"></div></div></div></div>
<div class="gray-bg pt-80 pb-80" data-mk="Thư viện ảnh cảm nhận (lightbox)"><div class="container"><div class="sec-title mb-40 text-center"><h2 class="title mb-0">Phản Hồi Từ Học Viên</h2><div class="desc mt-12">Ảnh chụp phản hồi thật của học viên các khóa tiếng Anh.</div></div>
 <div class="mk-gallery mk-gallery-lg">${[1, 2, 3, 4, 5, 6].map((i) => `<a href="${L("feedback/tienganh/img_" + i + ".png")}" data-lightbox><img src="${L("feedback/tienganh/img_" + i + ".png")}" alt="Phản hồi học viên ${i}" loading="lazy"></a>`).join("")}</div>
 <p class="mk-note text-center mt-20">Chưa có ảnh phản hồi của học viên tiếng Đức nên chưa tạo nhóm "Tiếng Đức".</p></div></div>
<div class="rs-counter mk-counters pt-80 pb-80" data-mk="Số liệu"><div class="container"><div class="row couter-area">${[[16250, "Đăng ký học thử"], [6730, "Học viên tiếng Anh"], [9140, "Học viên tiếng Đức"], [16, "Đơn vị hợp tác"]].map(([n, t]) => `<div class="col-md-3 col-6 sm-mb-30"><div class="counter-item text-center"><div class="counter-text"><h2 class="rs-count" data-count="${n}">${n.toLocaleString("vi-VN")}</h2><h4 class="title mb-0">${t}</h4></div></div></div>`).join("")}</div></div></div>
${newsletter("Bạn Cũng Muốn Đạt Mục Tiêu?")}`,
});

/* ═══ P09 Tin tức ═══ */
const cats = [...new Set(BLOG_POSTS_SORTED.map((p) => p.category))];
const sidebarBlog = (current) => `<div class="widget-area">
 <div class="search-widget mb-50"><div class="search-wrap"><input type="search" placeholder="Tìm bài viết..." class="search-input" id="mkSearch"><button type="button"><i class="fa fa-search"></i></button></div></div>
 <div class="recent-posts-widget mb-50"><h3 class="widget-title">${current ? "Bài liên quan" : "Bài viết mới"}</h3>${BLOG_POSTS_SORTED.filter((p) => p.slug !== current).slice(0, 4).map((p) => `<div class="show-featured"><div class="post-img"><a href="${h("tin-tuc/" + p.slug + ".html")}"><img src="${L(p.image.replace("/images/", ""))}" alt=""></a></div><div class="post-desc"><a href="${h("tin-tuc/" + p.slug + ".html")}">${esc(p.shortTitle)}</a><span class="date"><i class="fa fa-calendar"></i> ${formatBlogDate(p.date)}</span></div></div>`).join("")}</div>
 <div class="widget-archives mb-50"><h3 class="widget-title">Chuyên mục</h3><ul>${cats.map((c) => `<li><a href="${h("tin-tuc.html")}?chuyen-muc=${encodeURIComponent(c)}">${c} (${BLOG_POSTS_SORTED.filter((p) => p.category === c).length})</a></li>`).join("")}</ul></div>
 <div class="mk-side-card"><h4>Đăng ký tư vấn</h4><p>Nhận lộ trình học phù hợp.</p>${popup("readon", "Đăng ký ngay")}</div></div>`;
page({
  file: "tin-tuc.html", id: "P09 · Tin tức", kind: "Mới", title: "Tin tức", desc: "Bài viết về học tiếng Anh, tiếng Đức, CELPIP và ôn thi quốc tịch.", active: "tin-tuc.html",
  body: () => `${breadcrumbs("Tin Tức", [["Tin tức", ""]])}
<div class="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Danh sách bài + sidebar (tìm kiếm, chuyên mục)"><div class="container"><div class="row">
 <div class="col-lg-4 col-md-12 order-last">${sidebarBlog()}</div>
 <div class="col-lg-8 pr-50 md-pr-15"><div class="mk-filter" data-filter-group="blog"><button type="button" class="active" data-f="all">Tất cả <b>${BLOG_POSTS_SORTED.length}</b></button>${cats.map((c) => `<button type="button" data-f="${esc(c)}">${c}</button>`).join("")}</div>
  <div class="row" id="mkBlogGrid">${BLOG_POSTS_SORTED.map((p) => `<div class="col-12 mb-60 mk-post" data-cat="${esc(p.category)}" data-text="${esc((p.title + " " + p.excerpt).toLowerCase())}"><div class="blog-item"><div class="blog-img"><a href="${h("tin-tuc/" + p.slug + ".html")}"><img src="${L(p.image.replace("/images/", ""))}" alt="${esc(p.imageAlt)}"></a></div><div class="blog-content"><h3 class="blog-title"><a href="${h("tin-tuc/" + p.slug + ".html")}">${esc(p.title)}</a></h3><div class="blog-meta"><ul class="btm-cate"><li><div class="blog-date"><i class="fa fa-calendar-check-o"></i> ${formatBlogDate(p.date)}</div></li><li><div class="author"><i class="fa fa-user-o"></i> ${p.author}</div></li><li><div class="tag-line"><i class="fa fa-book"></i><a href="#">${p.category}</a></div></li></ul></div><div class="blog-desc">${esc(p.excerpt)}</div><div class="blog-button"><a class="blog-btn" href="${h("tin-tuc/" + p.slug + ".html")}">Đọc tiếp</a></div></div></div></div>`).join("")}</div>
  <div class="mk-empty" id="mkBlogEmpty" hidden>Không có bài phù hợp.</div></div>
</div></div></div>${newsletter()}`,
});

/* ═══ P10 Chi tiết bài viết (8) ═══ */
BLOG_POSTS_SORTED.forEach((p, idx) => {
  const prev = BLOG_POSTS_SORTED[idx + 1], next = BLOG_POSTS_SORTED[idx - 1];
  const rel = p.relatedProgram.href.replace(/^\//, "") + ".html";
  page({
    file: `tin-tuc/${p.slug}.html`, id: `P10 · Bài viết ${idx + 1}/${BLOG_POSTS_SORTED.length}`, kind: "Mới", title: p.title, desc: p.excerpt, active: "tin-tuc/x",
    body: () => `${breadcrumbs("Chi Tiết Bài Viết", [["Tin tức", "tin-tuc.html"], [p.shortTitle, ""]])}
<div class="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Bài viết + sidebar"><div class="container"><div class="row">
 <div class="col-lg-4 col-md-12 order-last">${sidebarBlog(p.slug)}</div>
 <div class="col-lg-8 pr-50 md-pr-15"><div class="blog-deatails"><div class="bs-img"><img src="${L(p.image.replace("/images/", ""))}" alt="${esc(p.imageAlt)}"></div>
  <div class="blog-full"><ul class="single-post-meta"><li><span class="p-date"><i class="fa fa-calendar-check-o"></i> ${formatBlogDate(p.date)}</span></li><li><span class="p-date"><i class="fa fa-user-o"></i> ${p.author}</span></li><li class="Post-cate"><div class="tag-line"><i class="fa fa-book"></i><a href="${h("tin-tuc.html")}">${p.category}</a></div></li></ul>
   <h2 class="title mb-30">${esc(p.title)}</h2>
   ${p.blocks.map((b) => b.type === "p" ? `<div class="blog-desc mb-30"><p>${esc(b.text)}</p></div>` : b.type === "h2" ? `<h3 class="title mb-20 mk-h">${esc(b.text)}</h3>` : b.type === "blockquote" ? `<blockquote><p>${esc(b.text)}</p></blockquote>` : b.type === "ul" ? `<ul class="unorder-list mb-30">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : `<div class="blog-img mb-30"><img src="${L(b.src.replace("/images/", ""))}" alt="${esc(b.alt)}"></div>`).join("")}
   <div class="mk-related-course"><div><small>Khóa học liên quan</small><strong>${esc(p.relatedProgram.label)}</strong></div><a class="readon" href="${h(rel)}">Xem khóa học</a></div>
  </div></div>
  <div class="ps-navigation"><ul><li>${prev ? `<a href="${h("tin-tuc/" + prev.slug + ".html")}"><span class="next-link">← Bài trước</span></a>` : ""}</li><li>${next ? `<a href="${h("tin-tuc/" + next.slug + ".html")}"><span class="link-text">Bài sau →</span></a>` : ""}</li></ul></div>
  <div class="mk-share"><span>Chia sẻ:</span><a href="#"><i class="fa fa-facebook"></i></a><a href="#">Zalo</a><a href="#"><i class="fa fa-link"></i> Sao chép liên kết</a></div>
 </div></div></div></div>${newsletter("Cần Tư Vấn Lộ Trình Học?")}`,
  });
});

/* ═══ P11 Tuyển dụng ═══ */
page({
  file: "tuyen-dung.html", id: "P11 · Tuyển dụng", kind: "Giữ URL, làm lại", title: "Tuyển dụng", desc: "Các vị trí đang tuyển dụng tại VIETGEN.", active: "tuyen-dung.html",
  body: () => `${breadcrumbs("Tuyển Dụng", [["Tuyển dụng", ""]])}
<div class="gray-bg pt-100 pb-100 md-pt-70 md-pb-70" data-mk="Danh sách vị trí (accordion)"><div class="container"><div class="row">
 <div class="col-lg-8 md-mb-40"><div class="sec-title mb-40"><div class="sub-title primary">Cơ hội nghề nghiệp</div><h2 class="title">Các Vị Trí Đang Tuyển</h2></div>
  <div class="accordion-box">${[
    ["Giáo viên tiếng Anh - online", "💻 Làm việc online", "Giáo viên fulltime, giáo viên parttime, các trình độ."],
    ["Giáo viên tiếng Đức - online", "💻 Làm việc online", "Giáo viên fulltime, giáo viên parttime, các trình độ."],
    ["CTV tư vấn và chăm sóc học viên", "💻 Làm việc online & offline · 🙋 Cộng tác viên", "CTV fulltime, CTV parttime."],
  ].map(([t, m, d], i) => `<div class="card accordion block"><div class="card-header"><h5 class="mb-0"><button type="button" class="btn btn-link acc-btn ${i === 0 ? "" : "collapsed"}">${t}</button></h5></div><div class="collapse ${i === 0 ? "show" : ""}"><div class="card-body acc-content"><p><strong>${m}</strong></p><p>${d}</p><p class="mk-ph">Mô tả công việc, yêu cầu, quyền lợi: chờ nội dung từ trung tâm.</p><a class="readon" href="mailto:${CONTACT.email}?subject=Ứng tuyển ${encodeURIComponent(t)}">Ứng tuyển ngay</a></div></div></div>`).join("")}</div></div>
 <div class="col-lg-4"><div class="mk-side-card"><img src="${L("news/tuyen_dung.png")}" alt="Tuyển dụng" style="width:100%;border-radius:8px;margin-bottom:14px"><h4>Không thấy vị trí phù hợp?</h4><p>Gửi CV về <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p></div></div>
</div></div></div>${newsletter()}`,
});

/* ═══ P12 Liên hệ ═══ */
page({
  file: "lien-he.html", id: "P12 · Liên hệ", kind: "Mới", title: "Liên hệ", desc: "Liên hệ VIETGEN – hotline, chi nhánh Hà Nội, TP.HCM và học online.", active: "lien-he.html",
  body: () => `${breadcrumbs("Liên Hệ", [["Liên hệ", ""]])}
<div class="contact-page-section pt-100 pb-100 md-pt-70 md-pb-70"><div class="container">
 <div class="rs-contact-img mb-90" data-mk="Ảnh + bản đồ"><div class="row"><div class="col-lg-6 md-mb-30"><div class="img-part"><img src="${L("banner/banner4.png")}" alt="VIETGEN"></div></div><div class="col-lg-6 pl-50 md-pl-15"><div class="contact-map3"><div class="mk-map"><i class="fa fa-map-marker"></i><span>Bản đồ Google (iframe, tải khi cuộn tới)</span></div></div></div></div></div>
 <div class="row mb-90 md-mb-50" data-mk="3 thẻ cơ sở (dùng chung VSTEP)">${[
   ["Hà Nội", "Tòa nhà Ecolife, 58 Tố Hữu, Hà Đông"], ["TP. Hồ Chí Minh", "Quận 10 & Bình Thạnh"], ["Học Online", "Qua Zoom, toàn quốc"],
 ].map(([t, a], i) => `<div class="col-lg-4 col-md-12${i < 2 ? " md-mb-30" : ""}"><div class="rs-contact-wrap"><div class="inner-part text-center"><h2 class="title2">${t}</h2></div>
   <div class="address-item"><div class="address-icon"><i class="flaticon-location"></i></div><div class="address-text"><span class="label">Địa chỉ</span><span class="des">${a}</span></div></div>
   <div class="address-item"><div class="address-icon"><i class="flaticon-call"></i></div><div class="address-text"><span class="label">Hotline</span><span class="des"><a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></span></div></div>
   <div class="address-item"><div class="address-icon"><i class="flaticon-email"></i></div><div class="address-text"><span class="label">Email</span><span class="des"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></span></div></div></div></div>`).join("")}</div>
 <div class="rs-quick-contact" data-mk="Form liên hệ → /api/register"><div class="inner-part text-center mb-50"><h2 class="title mb-15">Gửi Thông Tin Cho VIETGEN</h2><p>Để lại thông tin, tư vấn viên sẽ liên hệ trong thời gian sớm nhất.</p></div>
  <div id="form-messages" class="success" role="status" hidden>Bản mô phỏng: biểu mẫu thật gửi qua /api/register.</div>
  <form id="contact-form" class="mk-contact-form"><div class="row">
   <div class="col-lg-6 mb-35 col-md-12"><input class="from-control" type="text" placeholder="Họ và tên" required></div>
   <div class="col-lg-6 mb-35 col-md-12"><input class="from-control" type="email" placeholder="Email" required></div>
   <div class="col-lg-6 mb-35 col-md-12"><input class="from-control" type="tel" placeholder="Số điện thoại" required></div>
   <div class="col-lg-6 mb-35 col-md-12"><select class="from-control"><option value="">Khóa học bạn quan tâm</option>${GROUPS.map((g) => `<optgroup label="${g.name}">${COURSES.filter((c) => c.group === g).map((c) => `<option>${esc(c.name)}</option>`).join("")}</optgroup>`).join("")}</select></div>
   <div class="col-lg-12 mb-50"><textarea class="from-control" placeholder="Lời nhắn (không bắt buộc)"></textarea></div></div>
   <div class="form-group mb-0"><input class="btn-send" type="submit" value="Gửi Thông Tin"></div></form></div>
</div></div>${newsletter()}`,
});

/* ═══ P15 404 ═══ */
page({
  file: "404.html", id: "P15 · 404", kind: "Giữ, làm lại", title: "Không tìm thấy trang", desc: "Trang không tồn tại.", active: "404.html",
  body: () => `${breadcrumbs("Không Tìm Thấy Trang", [["Lỗi 404", ""]])}
<div class="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70" data-mk="404"><div class="container"><div class="sec-title text-center"><h2 class="title mb-17">Rất tiếc, không tìm thấy trang này</h2><div class="desc mb-30">Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi. Bạn có thể quay lại trang chủ hoặc xem danh sách chương trình học của VIETGEN.</div><div class="btn-part"><a class="readon banner-style" href="${h("index.html")}">Về Trang Chủ</a> <a class="readon banner-style vg-btn-outline" href="${h("chuong-trinh-hoc.html")}">Xem Chương Trình Học</a></div></div></div></div>`,
});

/* ═══ Hub: danh sách trang ═══ */
CUR = { file: "all-pages.html", depth: 0, pageId: "Danh sách trang" };
const byKind = (re) => PAGES.filter((p) => re.test(p.id));
const row = (p) => `<tr><td><a href="${p.file}">${esc(p.title.length > 70 ? p.title.slice(0, 68) + "…" : p.title)}</a><div class="mk-hub-file">${p.file}</div></td><td>${p.kind}</td></tr>`;
const section = (title, list) => `<h3>${title} <small>(${list.length})</small></h3><table class="mk-hub-table"><tbody>${list.map(row).join("")}</tbody></table>`;
write("all-pages.html", `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mô phỏng – danh sách trang</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="assets/css/bootstrap.min.css"><link rel="stylesheet" href="assets/css/mockup.css"></head>
<body class="mk-hub"><div class="container py-5"><h1>VIETGEN – Bản mô phỏng ${PAGES.length} trang</h1>
<p class="lead">Dựng bằng CSS template VSTEP + nội dung thật của LDP. Theo bản thiết kế <code>docs/thiet-ke-tung-trang.md</code>. Khung nét đứt "dữ liệu mẫu" = chưa có thông tin thật.</p>
<div class="row"><div class="col-lg-6">${section("P01 Trang chủ", byKind(/^P01/))}${section("Giới thiệu (P02–P04)", byKind(/^P0[234]/))}${section("P05 Tất cả chương trình", byKind(/^P05/))}${section("P06 Trang nhóm", byKind(/^P06/))}${section("Khác (P08, P09, P11, P12, P15)", byKind(/^P(08|09|11|12|15)/))}</div>
<div class="col-lg-6">${section("P07 Chi tiết khóa học", byKind(/^P07/))}${section("P10 Bài viết", byKind(/^P10/))}<h3>Hoãn / ẩn</h3><ul><li>P13 Test trình độ – hoãn (Q5)</li><li>P14 Tài liệu miễn phí – ẩn khỏi menu</li></ul></div></div></div></body></html>`);

/* ───────────── tài nguyên: CSS, JS, ảnh ───────────── */
fs.mkdirSync(path.join(OUT, "assets/css"), { recursive: true });
fs.mkdirSync(path.join(OUT, "assets/js"), { recursive: true });
const usedImages = new Set();
for (const f of CSS_FILES) {
  let css = read(path.join(VSTEP, "src/styles", f));
  css = css.replace(/url\((['"]?)\/assets\//g, (m, q) => `url(${q}../`);
  for (const m of css.matchAll(/url\(['"]?\.\.\/(images\/[^)'"?#]+)/g)) usedImages.add(m[1]);
  write("assets/css/" + f, css);
}
fs.copyFileSync(path.join(VSTEP, "node_modules/swiper/swiper-bundle.min.css"), path.join(OUT, "assets/css/swiper-bundle.min.css"));
fs.copyFileSync(path.join(VSTEP, "node_modules/swiper/swiper-bundle.min.js"), path.join(OUT, "assets/js/swiper-bundle.min.js"));
fs.copyFileSync(path.join(HERE, "mockup.css"), path.join(OUT, "assets/css/mockup.css"));
fs.copyFileSync(path.join(HERE, "mockup.js"), path.join(OUT, "assets/js/mockup.js"));
fs.cpSync(path.join(VSTEP, "public/assets/fonts"), path.join(OUT, "assets/fonts"), { recursive: true, filter: (s) => !/\.(zip|html|scss)$/.test(s) });

// ảnh template được HTML dùng
const allHtml = [...PAGES.map((p) => p.file), "all-pages.html"].map((f) => read(path.join(OUT, f))).join("\n");
for (const m of allHtml.matchAll(/assets\/images\/([^"')\s<>]+)/g)) usedImages.add("images/" + m[1]);
let copied = 0, missing = [];
for (const rel of usedImages) {
  const src = path.join(VSTEP, "public/assets", rel);
  if (!fs.existsSync(src)) { missing.push(rel); continue; }
  fs.mkdirSync(path.dirname(path.join(OUT, "assets", rel)), { recursive: true });
  fs.copyFileSync(src, path.join(OUT, "assets", rel));
  copied++;
}
// ảnh của LDP
const ldpUsed = new Set();
for (const m of allHtml.matchAll(/assets\/ldp\/([^"')\s<>?]+)/g)) ldpUsed.add(m[1]);
let ldpMissing = [];
for (const rel of ldpUsed) {
  const src = path.join(ROOT, "public/images", rel);
  if (!fs.existsSync(src)) { ldpMissing.push(rel); continue; }
  fs.mkdirSync(path.dirname(path.join(OUT, "assets/ldp", rel)), { recursive: true });
  fs.copyFileSync(src, path.join(OUT, "assets/ldp", rel));
}

console.log(`Đã sinh ${PAGES.length} trang + all-pages.html → ${path.relative(ROOT, OUT)}/`);
console.log(`Ảnh template: ${copied} (thiếu ${missing.length}) · ảnh LDP: ${ldpUsed.size - ldpMissing.length} (thiếu ${ldpMissing.length})`);
if (missing.length) console.log("  template thiếu:", missing.slice(0, 8).join(", "));
if (ldpMissing.length) console.log("  LDP thiếu:", ldpMissing.join(", "));
console.log(`Giáo viên: ${TEACHERS.length} · mốc lịch sử: ${TIMELINE.length} · FAQ: ${FAQ.map((g) => g.items.length).join("+")}`);
