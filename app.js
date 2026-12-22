(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);
  const key = Object.hasOwn(INVITES, params.get("invite")) ? params.get("invite") : "ceremony";
  const invite = INVITES[key];
  const guest = (params.get("name") || "").trim().slice(0, 60);

  /* ---------- fill in the chosen invitation ---------- */
  const text = (sel, value) => { $(sel).textContent = value; };
  const lines = (sel, values) => { const n = $(sel); n.textContent = ""; values.forEach((v, i) => n.append(...(i ? [document.createElement("br"), v] : [v]))); };
  $$("[data-date]").forEach((n) => { n.textContent = `${pad(invite.day)} · ${pad(invite.month)} · ${invite.year}`; });
  lines("#lead", invite.lead);
  lines("#when", ["TAKING PLACE AT", invite.time]);
  const date = new Date(Date.UTC(invite.year, invite.month - 1, invite.day));
  text("#month", date.toLocaleString("en", { month: "long", timeZone: "UTC" }).toUpperCase());
  text("#day", pad(invite.day));
  text("#year", invite.year);
  text("#calYear", invite.year);
  text("#venue", invite.venue);
  text("#address", invite.address);
  text("#tlTitle", invite.timelineTitle);
  $("#map").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(invite.address);
  if (guest) {
    text("#guestName", guest); $("#guestName").hidden = false;
    text("#introGuest", "Dear " + guest); $("#introGuest").hidden = false;
    document.title = `${guest}, you're invited · Henry & Clara`;
  }

  /* ---------- calendar (weeks start on Monday) ---------- */
  {
    const cal = $("#cal");
    cal.setAttribute("aria-label", date.toLocaleDateString("en", { dateStyle: "full", timeZone: "UTC" }));
    const head = cal.createTHead().insertRow();
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((d) => { const th = document.createElement("th"); th.textContent = d; head.append(th); });
    const body = cal.createTBody();
    const skip = (new Date(Date.UTC(invite.year, invite.month - 1, 1)).getUTCDay() + 6) % 7;
    const last = new Date(Date.UTC(invite.year, invite.month, 0)).getUTCDate();
    let row;
    for (let i = 0; i < Math.ceil((skip + last) / 7) * 7; i++) {
      if (i % 7 === 0) row = body.insertRow();
      const cell = row.insertCell(), day = i - skip + 1;
      if (day < 1 || day > last) continue;
      if (day === invite.day) { const s = document.createElement("span"); s.textContent = day; cell.className = "hl"; cell.append(s); }
      else cell.textContent = day;
    }
  }

  /* ---------- schedule ---------- */
  invite.timeline.forEach(([time, label, icon], i) => {
    const ev = document.createElement("div");
    ev.className = i % 2 ? "ev r" : "ev";
    if (icon) { const img = new Image(); img.className = "tl-ico"; img.alt = ""; img.src = `assets/icon-${icon}.webp`; ev.append(img); }
    for (const [cls, v] of [["t", time], ["n", label]]) { const s = document.createElement("span"); s.className = cls; s.textContent = v; ev.append(s); }
    ev.style.gridRow = i + 1;
    $("#timeline").append(ev);
  });

  /* ---------- countdown ---------- */
  const units = $$("#count .n"), target = Date.parse(invite.start);
  const tick = () => {
    const t = Math.max(0, Math.floor((target - Date.now()) / 1000));
    [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].forEach((v, i) => { units[i].textContent = pad(v); });
  };
  tick(); setInterval(tick, 1000);

  /* ---------- album ---------- */
  {
    const track = $("#slTrack"), slides = [...track.children], dots = $$(".dot");
    let cur = 0, timer;
    const left = (k) => slides[k].offsetLeft - track.offsetLeft - (track.clientWidth - slides[k].offsetWidth) / 2;
    const mark = () => dots.forEach((d, k) => d.setAttribute("aria-current", String(k === cur)));
    const go = (i) => { cur = (i + slides.length) % slides.length; track.scrollTo({ left: left(cur), behavior: calm ? "auto" : "smooth" }); mark(); };
    const restart = () => { clearInterval(timer); if (!calm) timer = setInterval(() => go(cur + 1), 4000); };
    track.addEventListener("scroll", () => {
      const near = slides.reduce((b, _, k) => Math.abs(left(k) - track.scrollLeft) < Math.abs(left(b) - track.scrollLeft) ? k : b, 0);
      if (near !== cur) { cur = near; mark(); }
    }, { passive: true });
    $(".sl-prev").addEventListener("click", () => { go(cur - 1); restart(); });
    $(".sl-next").addEventListener("click", () => { go(cur + 1); restart(); });
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k); restart(); }));
    track.addEventListener("pointerdown", restart, { passive: true });
    mark(); restart();
  }

  /* ---------- RSVP ---------- */
  $("#wishForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, btn = form.querySelector("button"), name = form.elements.name.value.trim();
    if (!RSVP_URL) { text("#wishThanks", `Thank you, ${name}! (Demo: nothing was sent.)`); form.reset(); return; }
    btn.disabled = true; btn.textContent = "SENDING…";
    try {
      const body = new URLSearchParams(new FormData(form));
      body.set("guest", guest); body.set("invite", key);
      await fetch(RSVP_URL, { method: "POST", mode: "no-cors", body });
      text("#wishThanks", `Thank you, ${name}! Your reply has been sent.`); form.reset();
    } catch { text("#wishThanks", "That didn't send. Please check your connection and try again."); }
    btn.disabled = false; btn.textContent = "SEND RSVP";
  });

  /* ---------- reveal on scroll ---------- */
  if (!calm && "IntersectionObserver" in window) {
    const els = $$(".std,.env2,.invite-guest,.ribbon,.families,.lead,.crest2,.names,.when,.dateline,.venue,.map,.hearts .top,.hearts .bottom,.script-title,.tl-group h3,.tl .ev,.swatches li,.sp-title,.sp-month,.cal tbody tr,.pol,.who,.album-page .slider,.wishes header,.wishes label,.wishes button,.endcount .caps-sub,.endcount .u,.thankyou .body,.thankyou .sig");
    const seen = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); } }), { threshold: 0.12 });
    els.forEach((n) => {
      n.classList.add("rv");
      const peers = [...n.parentElement.children].filter((c) => c.classList.contains("rv"));
      n.style.transitionDelay = Math.min(peers.indexOf(n), 6) * 0.12 + "s";
      seen.observe(n);
    });
  }

  /* ---------- wavy seams, page fit, opening curtain ---------- */
  const pages = $$(".stage > .page");
  pages.slice(1).forEach((p, i) => {
    if (p.classList.contains("hearts") || pages[i].classList.contains("hearts")) return;
    p.insertAdjacentHTML("afterbegin", `<svg class="seam-top" viewBox="0 0 420 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H420V18C385 40 350 40 315 26S245 6 210 24S140 42 105 26S35 8 0 22Z" fill="${getComputedStyle(pages[i]).backgroundColor}"/></svg>`);
  });
  const fit = () => { $(".stage").style.zoom = Math.min(document.documentElement.clientWidth, 430) / 420; };
  fit(); addEventListener("resize", fit);

  document.body.classList.add("locked");
  $("#intro").addEventListener("click", () => {
    $("#intro").classList.add("open");
    document.body.classList.remove("locked");
    setTimeout(() => $("#intro").classList.add("gone"), calm ? 0 : 1400);
  }, { once: true });
})();
