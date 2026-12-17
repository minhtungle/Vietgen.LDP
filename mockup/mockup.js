/* Hành vi tối thiểu để bản mô phỏng "chạy được" (menu, popup, tab, accordion, lọc, slider, đếm ngược...). */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const sstore = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };

  /* header: dính khi cuộn + menu mobile */
  const menuArea = $("#mkMenuArea"), up = $("#scrollUp");
  let spacer = null;
  function onScroll() {
    const y = scrollY, st = y > 120;
    menuArea.classList.toggle("sticky", st);
    if (st && !spacer) { spacer = document.createElement("div"); spacer.className = "vg-sticky-spacer"; spacer.setAttribute("aria-hidden", "true"); menuArea.parentNode.insertBefore(spacer, menuArea); }
    if (!st && spacer) { spacer.remove(); spacer = null; }
    up.classList.toggle("vg-scroll-visible", y > 500);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  up.addEventListener("click", () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));
  const toggle = $("#mkMenuToggle"), nav = $("#mkNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("rs-menu-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.firstElementChild.className = "fa " + (open ? "fa-times" : "fa-bars");
  });
  $$("li.menu-item-has-children > a", nav).forEach((a) =>
    a.addEventListener("click", (e) => {
      if (innerWidth < 992) {
        const li = a.parentElement;
        if (a.getAttribute("href") === "#" || !li.classList.contains("vg-submenu-open")) { e.preventDefault(); e.stopPropagation(); li.classList.toggle("vg-submenu-open"); }
      } else if (a.getAttribute("href") === "#") e.preventDefault();
    }),
  );

  /* popup */
  const overlay = $("#vgLeadPopup"), select = $("#mkPopupCourse");
  let lastBtn = null;
  function openPopup(btn) {
    lastBtn = btn || null;
    if (btn && btn.dataset.course) select.value = btn.dataset.course;
    overlay.classList.add("vg-popup-active"); document.body.style.overflow = "hidden";
    $(".vg-popup-close", overlay).focus();
  }
  function closePopup() { overlay.classList.remove("vg-popup-active"); document.body.style.overflow = ""; if (lastBtn) lastBtn.focus(); }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-popup]"); if (b) { e.preventDefault(); openPopup(b); }
    if (e.target.closest("[data-popup-close]") || e.target === overlay) closePopup();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") { closePopup(); const lb = $(".mk-lightbox"); if (lb) lb.remove(); } });
  $$(".vg-region-tab").forEach((t) => t.addEventListener("click", () => {
    $$(".vg-region-tab").forEach((x) => x.classList.toggle("active", x === t));
    $$("optgroup", select).forEach((og) => (og.hidden = og.dataset.lang !== t.dataset.lang));
    select.value = "";
  }));
  $$("optgroup", select).forEach((og) => (og.hidden = og.dataset.lang !== "anh"));
  $("#mkPopupForm").addEventListener("submit", (e) => { e.preventDefault(); $("#mkPopupMsg").hidden = false; });
  if (document.body.dataset.page === "index.html" && !sstore("mk-auto")) setTimeout(() => { sstore("mk-auto", "1"); openPopup(null); }, 2500);

  /* form nhanh / liên hệ */
  $$(".mk-quick").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); f.nextElementSibling.hidden = false; }));
  const cf = $("#contact-form"); if (cf) cf.addEventListener("submit", (e) => { e.preventDefault(); $("#form-messages").hidden = false; scrollTo({ top: cf.offsetTop - 200 }); });

  /* thanh đếm ngược 12 giờ */
  const bar = $("#mkOffer");
  if (!sstore("mk-offer-closed")) {
    const KEY = "mk-offer-deadline", W = 12 * 3600e3;
    let dl = Number(store(KEY)); if (!dl || dl < Date.now()) { dl = Date.now() + W; store(KEY, dl); }
    const p2 = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let r = dl - Date.now(); if (r <= 0) { dl = Date.now() + W; store(KEY, dl); r = W; }
      const s = Math.floor(r / 1000);
      $('[data-cd="h"]').textContent = p2(Math.floor(s / 3600)); $('[data-cd="m"]').textContent = p2(Math.floor((s % 3600) / 60)); $('[data-cd="s"]').textContent = p2(s % 60);
    };
    tick(); setInterval(tick, 1000); bar.hidden = false;
  }
  $("#mkOfferClose").addEventListener("click", () => { bar.hidden = true; sstore("mk-offer-closed", "1"); });

  /* tab */
  $$("[data-tabs]").forEach((ul) => {
    const btns = $$("[data-tab]", ul), panes = btns.map((b) => document.getElementById(b.dataset.tab));
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.classList.toggle("active", x === b));
      panes.forEach((p) => p && p.classList.toggle("show", p.id === b.dataset.tab) + p.classList.toggle("active", p.id === b.dataset.tab));
    }));
  });
  if (location.hash && document.querySelector(`[data-tab="${location.hash.slice(1)}"]`)) document.querySelector(`[data-tab="${location.hash.slice(1)}"]`).click();

  /* accordion */
  $$(".acc-btn").forEach((b) => b.addEventListener("click", () => {
    const card = b.closest(".card"), group = b.closest(".accordion-box"), wasOpen = !b.classList.contains("collapsed");
    $$(".acc-btn", group).forEach((x) => { x.classList.add("collapsed"); x.setAttribute("aria-expanded", "false"); x.closest(".card").querySelector(".collapse").classList.remove("show"); });
    if (!wasOpen) { b.classList.remove("collapsed"); b.setAttribute("aria-expanded", "true"); card.querySelector(".collapse").classList.add("show"); }
  }));

  /* lọc */
  function setActive(group, btn) { $$("button", group).forEach((x) => x.classList.toggle("active", x === btn)); }
  const grid = $("#mkCourseGrid");
  if (grid) {
    const st = { lang: "all", grp: "all" };
    const apply = () => {
      let n = 0;
      $$(".mk-course", grid).forEach((c) => { const ok = (st.lang === "all" || c.dataset.lang === st.lang) && (st.grp === "all" || c.dataset.grp === st.grp); c.hidden = !ok; if (ok) n++; });
      $("#mkCount").textContent = n; $("#mkEmpty").hidden = n > 0;
    };
    $$("[data-filter-group^=courses]").forEach((g) => $$("button", g).forEach((b) => b.addEventListener("click", () => { setActive(g, b); st[g.dataset.filterGroup === "courses-lang" ? "lang" : "grp"] = b.dataset.f; apply(); })));
    const q = new URLSearchParams(location.search); if (q.get("ngon-ngu")) { const b = $(`[data-filter-group=courses-lang] [data-f="${q.get("ngon-ngu")}"]`); if (b) b.click(); }
  }
  const faq = $('[data-filter-group="faq"]');
  if (faq) $$("button", faq).forEach((b) => b.addEventListener("click", () => { setActive(faq, b); $$(".mk-faq-group").forEach((g) => (g.hidden = b.dataset.f !== "all" && g.dataset.g !== b.dataset.f)); }));
  const blog = $('[data-filter-group="blog"]'), search = $("#mkSearch");
  if (blog) {
    let cat = "all";
    const apply = () => {
      const q = (search.value || "").toLowerCase().trim(); let n = 0;
      $$(".mk-post").forEach((p) => { const ok = (cat === "all" || p.dataset.cat === cat) && (!q || p.dataset.text.includes(q)); p.hidden = !ok; if (ok) n++; });
      $("#mkBlogEmpty").hidden = n > 0;
    };
    $$("button", blog).forEach((b) => b.addEventListener("click", () => { setActive(blog, b); cat = b.dataset.f; apply(); }));
    search.addEventListener("input", apply);
    const c = new URLSearchParams(location.search).get("chuyen-muc"); if (c) { const b = $$("button", blog).find((x) => x.dataset.f === c); if (b) b.click(); }
  }

  /* slider */
  if (window.Swiper) $$(".mk-swiper").forEach((el) => {
    const o = JSON.parse(el.dataset.swiper); if (calm) delete o.autoplay;
    if (o.pagination) o.pagination.el = el.querySelector(".swiper-pagination");
    new Swiper(el, o);
  });

  /* đếm số khi cuộn tới */
  const fmt = (n) => n.toLocaleString("vi-VN");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const to = +en.target.dataset.count; if (calm) return;
      const t0 = performance.now(), D = 1400;
      (function step(t) { const k = Math.min(1, (t - t0) / D); en.target.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); })(t0);
    }), { threshold: 0.4 });
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  /* chữ gõ ở banner */
  const ty = $("#mkTyping");
  if (ty && !calm) {
    const words = ["Tiếng Anh", "Tiếng Đức", "CELPIP", "Ôn thi quốc tịch"]; let w = 0, i = words[0].length, del = true;
    ty.style.minWidth = "9ch";
    (function loop() {
      if (del) { i--; if (i <= 0) { del = false; w = (w + 1) % words.length; } } else { i++; if (i >= words[w].length) { del = true; ty.textContent = words[w]; return setTimeout(loop, 2400); } }
      ty.textContent = words[w].slice(0, Math.max(i, 0)) || " "; setTimeout(loop, del ? 35 : 70);
    })();
    setTimeout(() => {}, 0); const first = setTimeout(() => {}, 0); clearTimeout(first);
  }

  /* lightbox */
  $$("[data-lightbox]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const lb = document.createElement("div"); lb.className = "mk-lightbox"; lb.innerHTML = `<button aria-label="Đóng">&times;</button><img src="${a.href}" alt="">`;
    lb.addEventListener("click", () => lb.remove()); document.body.appendChild(lb);
  }));
  $$("[data-teacher]").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

  /* thanh công cụ mô phỏng */
  const tt = $("#mkToolToggle"), panel = $("#mkToolPanel"), notes = $("#mkNotes");
  tt.addEventListener("click", () => { panel.hidden = !panel.hidden; tt.setAttribute("aria-expanded", !panel.hidden); });
  const apply = () => document.body.classList.toggle("mk-notes", notes.checked);
  notes.checked = store("mk-notes") === "1"; apply();
  notes.addEventListener("change", () => { store("mk-notes", notes.checked ? "1" : "0"); apply(); });
})();
