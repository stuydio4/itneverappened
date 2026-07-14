/* ============================================================
   לעולם לא קרה · NEVER HAPPENED — app logic
   ============================================================ */
(() => {
  "use strict";

  /* -- OWNER: replace this one demo number with the real line -- */
  const WHATSAPP_NUMBER = "972505550184"; // digits only, international

  const WA_MSG = {
    he: "היי, הגעתי דרך האתר של לעולם לא קרה ואני רוצה לדבר על ניקיון דירה.",
    en: "Hi, I came through the Never Happened website and would like to talk about apartment cleaning.",
  };
  const waLink = (lang) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MSG[lang])}`;

  /* ---------- content ---------- */
  const SERVICES = {
    he: [
      "עובדים <strong>בכל גוש דן</strong>",
      "זמינים ופעילים <strong>24/7</strong>",
      "כל החומרים והציוד - <strong>עלינו</strong>",
      "מנקים <strong>הכל</strong>: דירה, בית פרטי, או אפילו מרתף של סבתא",
    ],
    en: [
      "Working throughout <strong>Gush Dan</strong>",
      "Available and active <strong>24/7</strong>",
      "All materials and equipment are <strong>on us</strong>",
      "We clean <strong>everything</strong>: apartments, private homes, even Grandma's basement",
    ],
  };

  const STEPS = {
    he: [
      ["מספרים לנו מה קרה", "שולחים לנו הודעה קצרה בוואטסאפ."],
      ["אנחנו מגיעים בזמן", "עם כל החומרים, ציוד, מצב רוח וחיוך לא שיפוטי."],
      ["כאילו מעולם לא קרה", "הבית נקי. ואת מה שהיה נשמור לעצמנו."],
    ],
    en: [
      ["Tell us what happened", "Send us a short WhatsApp message."],
      ["We show up on time", "With all the materials, equipment, good energy, and a judgment-free smile."],
      ["Like it never happened", "The home is clean. What happened there stays with us."],
    ],
  };

  const REVIEWS = {
    he: [
      ["הם החזירו לי את הצבע המקורי של הרצפה. לא ידעתי שזה הצבע", "דנה, חולון"],
      ["הזמנתי אחרי מסיבה. לא שאלו שאלות. מעריכה", "נועם, כפר סבא"],
      ["בעל הדירה החזיר את כל הפיקדון. זה כל מה שצריך לדעת", "יעל, צפון תל-אביב"],
    ],
    en: [
      ["They brought back the original color of my floor. I didn't know that was the color", "Dana, Holon"],
      ["Booked them after a party. They asked no questions. Respect", "Noam, Kfar Saba"],
      ["My landlord returned the full deposit. That's all you need to know", "Yael, North Tel Aviv"],
    ],
  };

  const T = {
    he: {
      dir: "rtl",
      title: "לעולם לא קרה · ניקיון דירות בגוש דן",
      brand: "לעולם לא קרה",
      waShort: "דברו איתנו בוואטסאפ",
      heroEyebrow: "זה",
      heroName: "<span>לעולם</span><span>לא קרה</span>",
      heroDesc: "נקיון דירות ובתים בגוש דן",
      heroCta1: "תור של הדירה שלי!",
      heroCta2: "איך זה עובד?",
      scrollCue: "בואו איתנו לנקות את הדירה",
      judgeLine: "אין לנו זמן לשפוט - רק לנקות",
      svcHead: "לא משנה מה קרה",
      svcSub: "אנחנו תמיד פה עבורכם",
      procHead: "שלושה צעדים פשוטים",
      proofStat: "<b>117</b> דירות שכחו מה קרה החודש",
      proofReviews: "דירוג ממוצע",
      finaleHead: "כאילו מעולם לא קרה",
      finaleSub: "הודעה אחת בוואטסאפ. אנחנו לוקחים מכאן.",
      footBrand: "לעולם לא קרה<small>נקיון דירות ובתים בגוש דן</small>",
      footerNav: "ניווט",
      footerHow: "איך זה עובד",
      footerWork: "איך אנחנו עובדים",
      footerContact: "ליצור קשר",
      footerReviews: "מה חושבים עלינו",
      footerNavAria: "ניווט באתר",
      address: "רבי טרפון 18, בני ברק",
      rights: "© 2026 לעולם לא קרה. כל הזכויות שמורות.",
      waAria: "פתחו שיחת וואטסאפ",
      igAria: "פתחו את עמוד האינסטגרם",
    },
    en: {
      dir: "ltr",
      title: "NEVER HAPPENED · Apartment cleaning in Gush Dan",
      brand: "NEVER HAPPENED",
      waShort: "Chat on WhatsApp",
      heroEyebrow: "it",
      heroName: "<span>NEVER</span><span>HAPPENED</span>",
      heroDesc: "Apartment and home cleaning in <span class=\"desc__mobile-line\">Gush Dan</span>",
      heroCta1: "Book my apartment!",
      heroCta2: "How does it work?",
      scrollCue: "Let's clean the apartment",
      judgeLine: "We don't have time to judge, only to clean",
      svcHead: "It doesn't matter what happened",
      svcSub: "We're always here for you",
      procHead: "Three simple steps",
      proofStat: "<b>117</b> apartments forgot what happened this month",
      proofReviews: "Average rating",
      finaleHead: "Like it never happened",
      finaleSub: "One WhatsApp message. We take it from here.",
      footBrand: "NEVER HAPPENED<small>Apartment and home cleaning in Gush Dan</small>",
      footerNav: "Navigation",
      footerHow: "How it works",
      footerWork: "How we work",
      footerContact: "Contact us",
      footerReviews: "What people think about us",
      footerNavAria: "Site navigation",
      address: "18 Rabbi Tarfon St., Bnei Brak",
      rights: "© 2026 NEVER HAPPENED. All rights reserved.",
      waAria: "Open WhatsApp chat",
      igAria: "Open our Instagram page",
    },
  };

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;

  /* ---------- SVG snippets ---------- */
  const CHECK = '<svg class="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6"/></svg>';

  /* ---------- build repeatable lists ---------- */
  function buildLists(lang) {
    // services
    const rows = $(".rows");
    rows.innerHTML = "";
    SERVICES[lang].forEach((title) => {
      const row = document.createElement("div");
      row.className = "row";
      row.setAttribute("role", "listitem");
      row.innerHTML =
        `<span class="row__check" aria-hidden="true">${CHECK}</span>` +
        `<span class="row__body"><span class="row__title">${title}</span></span>`;
      rows.appendChild(row);
    });

    // steps
    const steps = $(".steps");
    steps.innerHTML = "";
    STEPS[lang].forEach(([title, body], i) => {
      const li = document.createElement("li");
      li.className = "step";
      li.innerHTML =
        `<span class="step__dot">0${i + 1}</span>` +
        `<h3>${title}</h3><p>${body}</p>`;
      steps.appendChild(li);
    });

    // reviews
    const rv = $(".reviews");
    rv.innerHTML = "";
    REVIEWS[lang].forEach(([quote, who]) => {
      const d = document.createElement("figure");
      d.className = "review";
      d.innerHTML = `<q data-shine="“${quote}”">“${quote}”</q><cite>— ${who}</cite>`;
      rv.appendChild(d);
    });
  }

  /* ---------- apply language ---------- */
  function setLang(lang) {
    const t = T[lang];
    root.lang = lang;
    root.dir = t.dir;
    document.title = t.title;

    $$("[data-k]").forEach((el) => { if (t[el.dataset.k] != null) el.textContent = t[el.dataset.k]; });
    $$("[data-k-html]").forEach((el) => { if (t[el.dataset.kHtml] != null) el.innerHTML = t[el.dataset.kHtml]; });
    $$("[data-k-aria]").forEach((el) => { if (t[el.dataset.kAria] != null) el.setAttribute("aria-label", t[el.dataset.kAria]); });

    // whatsapp links + aria
    $$("[data-wa]").forEach((a) => {
      a.href = waLink(lang);
      a.setAttribute("aria-label", t.waAria);
    });

    // hero primary keeps its playful label but still opens WhatsApp
    const heroCta = $("[data-hero-cta]");
    if (heroCta) { heroCta.textContent = t.heroCta1; heroCta.setAttribute("aria-label", t.waAria); }

    $$(".lang button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    buildLists(lang);
    try { localStorage.setItem("nh-lang", lang); } catch (e) {}
    observeBeats();
  }

  /* ============================================================
     THE STAGE — scroll-driven crossfade
     ============================================================ */
  const stage  = $(".stage");
  const canvas = $("#stageCanvas");
  const ctx    = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");

  let frames = [];          // decoded Image objects for the active set
  let setKey = "";          // "desktop" | "mobile"
  let ready = false;
  let loadGeneration = 0;

  /* keep the canvas backing store matched to the stage box (in device px) */
  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const r = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width  * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w)  canvas.width  = w;
    if (canvas.height !== h) canvas.height = h;
  }

  /* paint one frame to fill the canvas - mirrors object-fit:cover + 50% 46% */
  function drawCover(img) {
    if (!img || !img.complete || !img.naturalWidth) return false;
    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale, dh = ih * scale;
    ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.46, dw, dh);
    return true;
  }

  /* base frame at full alpha, next frame blended over it - one synchronous
     paint per rAF, so there is no async src swap to flash at a seam */
  function paint(idx, nextI, eased) {
    ctx.globalAlpha = 1;
    if (!drawCover(frames[idx])) return;   // target not decoded yet, hold last paint
    if (eased > 0 && nextI !== idx) {
      ctx.globalAlpha = eased;
      drawCover(frames[nextI]);
      ctx.globalAlpha = 1;
    }
  }

  const srcFor = (kind, i) => `assets/${kind}/frame-0${i + 1}.webp`;
  const smoothstep = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const wantSet = () =>
    matchMedia("(orientation:portrait)").matches ? "mobile" : "desktop";

  async function loadSet(kind) {
    const generation = ++loadGeneration;
    const imgs = [];
    for (let i = 0; i < 7; i++) {
      const im = new Image();
      im.src = srcFor(kind, i);
      imgs.push(im);
    }
    // frame 01 first so the room is never blank, then the rest
    try { await imgs[0].decode(); } catch (e) {}
    if (generation !== loadGeneration) return;
    frames = imgs; setKey = kind;
    sizeCanvas();
    ctx.globalAlpha = 1;
    drawCover(imgs[0]);

    if (kind === "mobile") {
      await Promise.all(imgs.slice(1).map(async (im) => {
        try { if (im.decode) await im.decode(); } catch (e) {}
      }));
      if (generation !== loadGeneration) return;
    } else {
      imgs.slice(1).forEach((im) => im.decode && im.decode().catch(() => {}));
    }

    ready = true;
    render(progressNow());
  }

  function progressNow() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }

  let shineFired = false;
  function render(p) {
    if (!ready) return;
    root.style.setProperty("--clean", p.toFixed(4));

    const seg = p * 6;
    const idx = Math.min(5, Math.max(0, Math.floor(seg)));
    const t = seg - idx;
    let eased = smoothstep(0.18, 0.82, t);
    if (reduced.matches) eased = t >= 0.5 ? 1 : 0;

    const nextI = Math.min(6, idx + 1);
    paint(idx, nextI, eased);

    // one-shot shine on the primary CTAs when the room lands immaculate
    if (p > 0.985 && !shineFired) {
      shineFired = true;
      $$(".btn--primary").forEach((b) => b.classList.add("shine"));
    } else if (p < 0.9 && shineFired) {
      shineFired = false;
      $$(".btn--primary").forEach((b) => b.classList.remove("shine"));
    }
  }

  /* rAF-throttled scroll */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      render(progressNow());
      ticking = false;
    });
  }

  /* swap desktop<->mobile set on orientation/resize, keep scroll position */
  function checkSet() {
    const want = wantSet();
    if (want !== setKey) { ready = false; loadSet(want); }
    else { sizeCanvas(); render(progressNow()); }
  }

  function naturalTargetY(target) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    if (target.id === "contact") return max;
    if (!matchMedia("(max-width:760px)").matches) {
      return Math.min(max, Math.max(0,
        window.scrollY + target.getBoundingClientRect().top));
    }

    const focusSelectors = {
      services: ".services__inner",
      process: ".process__inner",
      reviews: ".proof__inner",
    };
    const focus = target.querySelector(focusSelectors[target.id]) || target;
    const rect = focus.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    const navHeight = $(".nav")?.getBoundingClientRect().height || 0;
    const availableHeight = viewportHeight - navHeight;
    const focusTop = window.scrollY + rect.top;
    const offset = rect.height <= availableHeight
      ? navHeight + (availableHeight - rect.height) / 2
      : navHeight + 12;

    return Math.min(max, Math.max(0, focusTop - offset));
  }

  function slowScrollTo(target, duration = 1800) {
    if (!target) return;
    const end = naturalTargetY(target);
    if (reduced.matches) {
      window.scrollTo(0, end);
      render(progressNow());
      return;
    }
    const start = window.scrollY;
    const distance = end - start;
    const started = performance.now();
    const ease = (t) => t < .5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const frame = (now) => {
      const t = Math.min(1, (now - started) / duration);
      window.scrollTo(0, start + distance * ease(t));
      if (t < 1) requestAnimationFrame(frame);
      else {
        window.scrollTo(0, end);
        render(progressNow());
        history.replaceState(null, "", `#${target.id}`);
      }
    };
    requestAnimationFrame(frame);
  }

  /* ============================================================
     REVEALS + process line
     ============================================================ */
  let beatObserver = null;
  function observeBeats() {
    if (beatObserver) beatObserver.disconnect();
    beatObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("in");
      }),
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" }
    );
    $$(".beat").forEach((b) => beatObserver.observe(b));
  }

  function watchReviews() {
    const reviews = $(".reviews");
    const proof = $(".proof");
    if (!reviews || !proof) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        proof.classList.add("reviews-shine");
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(reviews);
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    // language: stored -> default he
    let lang = "he";
    try { lang = localStorage.getItem("nh-lang") || "he"; } catch (e) {}
    if (!T[lang]) lang = "he";
    setLang(lang);

    $$(".lang button").forEach((b) =>
      b.addEventListener("click", () => setLang(b.dataset.lang)));

    $$('[data-slow-scroll]').forEach((link) =>
      link.addEventListener("click", (event) => {
        const target = $(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        slowScrollTo(target);
      }));

    loadSet(wantSet());
    watchReviews();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", checkSet, { passive: true });
    matchMedia("(orientation:portrait)").addEventListener?.("change", checkSet);
    reduced.addEventListener?.("change", () => render(progressNow()));

    // browser restores scroll on back/forward — re-sync a few frames in
    window.addEventListener("pageshow", () => requestAnimationFrame(() => render(progressNow())));
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
