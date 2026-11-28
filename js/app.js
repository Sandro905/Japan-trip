// ============================================================
// GIAPPONE 2027 — tiny hash-router SPA, no dependencies.
// Routes: #/home  #/day/N  #/packing  #/info  #/bookings
// Language persisted in localStorage ("jp_lang"); theme override in "jp_theme".
// All localStorage keys are prefixed "jp_": GitHub Pages serves every
// repo of the same user from ONE origin, so unprefixed keys would
// collide with the sibling trip sites.
// ============================================================

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const LANGS = ["it", "en", "zh"];
  const NS = "jp_";

  let lang = localStorage.getItem(NS + "lang") || "it";
  if (!LANGS.includes(lang)) lang = "it";

  const t = () => UI[lang];

  // ---------- theme ----------
  // Default = the phone setting. The switch stores an override ("jp_theme") only
  // while it differs from the phone: switching back to the phone's own theme
  // removes it, so the site follows the phone again.
  const THEME_BG = { light: "#F4F1EA", dark: "#11162A" };
  const mqDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const sysTheme = () => (mqDark && mqDark.matches ? "dark" : "light");
  function curTheme() {
    const s = localStorage.getItem(NS + "theme");
    return s === "dark" || s === "light" ? s : sysTheme();
  }
  function applyTheme() {
    const th = curTheme();
    document.documentElement.setAttribute("data-theme", th);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_BG[th]);
    const btn = $("#themeBtn");
    if (btn) {
      btn.setAttribute("aria-label", t().theme);
      btn.setAttribute("title", t().theme);
      btn.setAttribute("aria-pressed", th === "dark" ? "true" : "false");
    }
  }
  function toggleTheme() {
    const next = curTheme() === "dark" ? "light" : "dark";
    if (next === sysTheme()) localStorage.removeItem(NS + "theme");
    else localStorage.setItem(NS + "theme", next);
    applyTheme();
  }
  if (mqDark && mqDark.addEventListener) mqDark.addEventListener("change", applyTheme);

  // ---------- helpers ----------
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Localized text: a plain string is the same in every language (proper names),
  // an object is { it, en, zh }.
  const L = (x) => (typeof x === "string" ? x : x[lang]);

  // The lodging a day sleeps in: a BOOKINGS record referenced by id (or null).
  function stayOf(d) {
    if (!d || !d.stay) return null;
    const b = BOOKINGS.find((x) => x.id === d.stay);
    if (!b) throw new Error("Day " + d.num + ": unknown stay id '" + d.stay + "'");
    return b;
  }

  const dayLabel = (n) => (lang === "zh" ? "第" + n + "天" : t().day + " " + n);
  // 1 → 一, 12 → 十二 (day counter on the home cards: 一日目 = "day one")
  function kanjiNum(n) {
    const k = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
    const tens = Math.floor(n / 10), ones = n % 10;
    return (tens > 1 ? k[tens] : "") + (tens ? "十" : "") + k[ones];
  }
  // Japanese date of day n, for the vertical strip on the day hero: 一月二十六日 + 火 (weekday)
  function jpDate(n) {
    const [y, m, d] = TRIP.start.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + n - 1));
    return {
      date: kanjiNum(dt.getUTCMonth() + 1) + "月" + kanjiNum(dt.getUTCDate()) + "日",
      wd: "日月火水木金土"[dt.getUTCDay()],
    };
  }
  const emptyNote = () => `<div class="empty">${esc(t().empty)}</div>`;

  function coverStyle(d) {
    // If a personal photo exists at img/dayN.jpg the CSS background shows it;
    // the gradient is always painted underneath as a graceful fallback.
    return `background-image:url('img/day${d.num}.jpg'),linear-gradient(120deg,${d.grad[0]},${d.grad[1]})`;
  }

  function setActiveNav(route) {
    document.querySelectorAll(".bottomnav a").forEach((a) => {
      a.classList.toggle("on", a.dataset.route === route);
    });
  }

  function langSwitcherHTML() {
    return LANGS.map(
      (l) => `<button data-lang="${l}" class="${l === lang ? "on" : ""}">${l === "it" ? "IT" : l === "en" ? "EN" : "中文"}</button>`
    ).join("");
  }

  function chrome() {
    $("#brandTitle").textContent = t().appTitle;
    $("#langs").innerHTML = langSwitcherHTML();
    $("#nav-days .lbl").textContent = t().days;
    $("#nav-packing .lbl").textContent = t().packing;
    $("#nav-bookings .lbl").textContent = t().bookings;
    $("#nav-info .lbl").textContent = t().info;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    applyTheme();
  }

  // Ticks are stored per item id ("jp_<prefix>_<id>"), never per position:
  // items can be reordered, inserted or removed without shifting the saved ticks.
  // `seen` collects the ids of one whole list so duplicates fail loudly.
  function checklistHTML(items, prefix, seen) {
    return `<div class="checklist">
      ${items.map((it) => {
        if (!it.id || !/^[a-z0-9-]+$/.test(it.id)) throw new Error("Checklist '" + prefix + "': item without a valid id (" + L(it) + ")");
        if (seen.has(it.id)) throw new Error("Checklist '" + prefix + "': duplicate id '" + it.id + "'");
        seen.add(it.id);
        const key = `${NS}${prefix}_${it.id}`;
        const done = localStorage.getItem(key) === "1";
        return `<label class="${done ? "done" : ""}">
          <input type="checkbox" data-key="${key}" ${done ? "checked" : ""}>
          <span>${esc(L(it))}</span>
        </label>`;
      }).join("")}
    </div>`;
  }

  const placesHTML = (places) => (places || []).length
    ? `<div class="maplinks">${places.map((p) => `<a class="maplink" href="${p[1]}" target="_blank" rel="noopener" title="${esc(p[0])}">📍 <span class="mn">${esc(p[0])}</span></a>`).join("")}</div>`
    : "";

  // ---------- pages ----------
  function homePage() {
    const ch = CHAPTERS;
    const flex = FLEX;
    return `
    <div class="wrap">
      <div class="hero">
        <span class="hanko" aria-hidden="true">旅</span>
        <h1>${esc(TRIP.name[lang])} <span class="accent">${esc(TRIP.year)}</span></h1>
        <div class="meta">
          <span class="chip">${esc(TRIP.dates)}</span>
          <span class="chip">${DAYS.length} ${esc(t().days).toLowerCase()}</span>
        </div>
      </div>

      ${ch.length ? `
      <div class="section">
        <h2>${esc(t().chapters)}</h2>
        <div class="card chapters">
          ${ch.map((c) => `
            <div class="chapter">
              <div class="n">${esc(c.n)}</div>
              <div>
                <div class="t">${esc(L(c.where))} <span class="nights">· ${esc(L(c.nights))}</span></div>
                <div class="s">${esc(L(c.vibe))}</div>
              </div>
            </div>`).join("")}
        </div>
      </div>` : ""}

      ${TRIP.mapId ? `
      <div class="section">
        <h2>${esc(t().mapTitle)}</h2>
        <div class="mapembed">
          <iframe src="https://www.google.com/maps/d/embed?mid=${encodeURIComponent(TRIP.mapId)}&ehbc=2E312F&noprof=1" loading="lazy" allowfullscreen title="${esc(t().mapTitle)}"></iframe>
        </div>
        <a class="maplink" href="https://www.google.com/maps/d/viewer?mid=${encodeURIComponent(TRIP.mapId)}" target="_blank" rel="noopener">📍 ${esc(t().mapOpen)}</a>
      </div>` : ""}

      <div class="section">
        <h2>${esc(t().days)}</h2>
        <div class="daylist">
          ${DAYS.map((d) => {
            const st = stayOf(d);
            const sub = [d.area[lang], st ? L(st.what) : ""].filter(Boolean).map(esc).join(" · ");
            return `
            <a class="daycard" href="#/day/${d.num}" aria-label="${esc(dayLabel(d.num))}: ${esc(d.title[lang])}">
              <span class="band" style="background:linear-gradient(180deg,${d.grad[0]},${d.grad[1]})"></span>
              <div class="num"><b>${d.num}</b><i lang="ja">${kanjiNum(d.num)}日目</i></div>
              <div class="body">
                <div class="d">${esc(d.date[lang])}</div>
                <div class="t">${esc(d.title[lang])}</div>
                ${sub ? `<div class="s">${sub}</div>` : ""}
              </div>
              <div class="thumb"><span class="em">${d.emoji}</span><span class="ph" style="background-image:url('img/day${d.num}.jpg')"></span></div>
            </a>`;
          }).join("")}
        </div>
      </div>

      ${flex.length ? `
      <div class="section">
        <h2>${esc(t().flex)}</h2>
        <div class="card">
          ${flex.map((r) => `
            <div class="flexrow">
              <div class="fw">${esc(L(r.what))} <span class="fg">${esc(L(r.day))}</span></div>
              <div class="fr2">${esc(t().recovery)}: ${esc(L(r.recovery))}</div>
            </div>`).join("")}
          <div class="smallnote">${esc(t().flexNote)}</div>
        </div>
      </div>` : ""}

      ${TRIP.download ? `
      <div class="section" style="text-align:center">
        <a class="btn" href="${esc(TRIP.download)}" download>⬇️ ${esc(t().download)}</a>
      </div>` : ""}
    </div>`;
  }

  function dayPage(n) {
    const d = DAYS.find((x) => x.num === n);
    if (!d) return homePage();
    const prev = DAYS.find((x) => x.num === n - 1);
    const next = DAYS.find((x) => x.num === n + 1);

    // Check-out: leaving the previous hotel today (it differs from where we sleep tonight).
    const stay = stayOf(d);
    const prevStay = stayOf(prev);
    const checkout = prevStay && prevStay !== stay ? L(prevStay.what) : null;
    const kicker = [d.date[lang], d.area[lang]].filter(Boolean).map(esc).join(" · ");

    return `
    <div class="wrap">
      <div class="dayhero" style="${coverStyle(d)}">
        <div class="tate" lang="ja" aria-hidden="true"><span>${jpDate(d.num).date}</span><b>${jpDate(d.num).wd}</b></div>
        <div class="inner">
          <div class="kicker">${kicker}</div>
          <h1>${d.emoji} ${dayLabel(d.num)} — ${esc(d.title[lang])}</h1>
          <div class="stays">
            ${checkout ? `<span class="stay checkout">🧳 ${esc(t().checkout)}: ${esc(checkout)}</span>` : ""}
            ${stay ? `<a class="stay" href="${stay.map || "#/bookings"}"${stay.map ? ' target="_blank" rel="noopener"' : ""}>🛏️ ${esc(t().stay)}: ${esc(L(stay.what))}</a>` : ""}
          </div>
        </div>
      </div>

      ${d.intro[lang] ? `<p class="intro">${esc(d.intro[lang])}</p>` : ""}

      <div class="section">
        <h2>${esc(t().timeline)}</h2>
        <div class="timeline">
          ${(() => {
            const stopHtml = (s) => `
            <div class="tstop">
              <div class="time">${esc(s.t)}</div>
              <div class="knot"></div>
              <div class="tt"><span class="ic">${s.icon}</span> ${esc(s.title[lang])}</div>
              ${s.desc[lang] ? `<div class="td">${esc(s.desc[lang])}</div>` : ""}
              ${placesHTML(s.places)}
              ${s.menu ? `<a class="maplink" href="${s.menu}" target="_blank" rel="noopener">🔗 ${esc(t().menu)}</a>` : ""}
              ${s.flightStatus ? `<a class="maplink" href="${s.flightStatus}" target="_blank" rel="noopener">🔴 ${esc(t().flightStatus)}</a>` : ""}
            </div>`;
            // chunk consecutive stops sharing the same grp into a grouped card
            const chunks = [];
            d.timeline.forEach((s) => {
              const last = chunks[chunks.length - 1];
              if (s.grp && last && last.grp === s.grp) last.steps.push(s);
              else chunks.push({ grp: s.grp || null, steps: [s] });
            });
            return chunks.map((c) => c.grp && d.groups && d.groups[c.grp]
              ? `<div class="tgroup"><div class="tgh">${esc(d.groups[c.grp][lang])}</div>${c.steps.map(stopHtml).join("")}</div>`
              : c.steps.map(stopHtml).join("")).join("");
          })()}
        </div>
      </div>

      ${d.planB && d.planB[lang] ? `
      <div class="callout planb">
        <h3>🔁 ${esc(t().planB)}</h3>
        <div>${esc(d.planB[lang])}</div>
      </div>` : ""}

      ${d.notes && d.notes[lang].length ? `
      <div class="callout notes">
        <h3>📌 ${esc(t().notes)}</h3>
        <ul>${d.notes[lang].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${placesHTML(d.notesPlaces)}
      </div>` : ""}

      ${d.transport && d.transport[lang] ? `
      <div class="callout transport">
        <h3>🚆 ${esc(t().transport)}</h3>
        <div>${esc(d.transport[lang])}</div>
      </div>` : ""}

      <div class="pager">
        <a href="${prev ? "#/day/" + prev.num : "#"}" class="${prev ? "" : "disabled"}">← ${esc(t().prevDay)}</a>
        <a href="#/home">${esc(t().backHome)}</a>
        <a href="${next ? "#/day/" + next.num : "#"}" class="${next ? "" : "disabled"}">${esc(t().nextDay)} →</a>
      </div>
    </div>`;
  }

  function packingPage() {
    const groups = PACKING;
    const seen = new Set();
    return `
    <div class="wrap">
      <div class="hero"><h1>${esc(t().packingTitle)}</h1></div>
      ${groups.length ? groups.map((g) => `
        <div class="packgroup">
          <h3>${esc(L(g.h))}</h3>
          ${checklistHTML(g.items, "pk", seen)}
        </div>`).join("") + `<footer><span lang="ja">済</span> = ${esc(t().saved)}</footer>` : emptyNote()}
    </div>`;
  }

  function bookingsPage() {
    const all = BOOKINGS;
    const card = (b) => { const what = L(b.what); return `
      <div class="card bookcard">
        ${b.img ? `<img class="bphoto" src="${esc(b.img)}" alt="${esc(what)}" loading="lazy">` : ""}
        <div class="bw"><span>${b.s}</span> <span>${b.map ? `<a href="${b.map}" target="_blank" rel="noopener">${esc(what)}</a>` : esc(what)}</span></div>
        ${b.sub ? `<div class="bsub">${esc(L(b.sub))}</div>` : ""}
        <dl class="brows">${b.rows.map(([l, v]) => `<dt class="lbl">${esc(L(l))}</dt><dd class="bv">${esc(L(v))}</dd>`).join("")}</dl>
        ${b.map || b.tel || b.url ? `<div class="maplinks">
          ${b.map ? `<a class="maplink" href="${b.map}" target="_blank" rel="noopener">📍 <span class="mn">${esc(what)}</span></a>` : ""}
          ${b.tel ? `<a class="maplink" href="tel:${esc(b.tel)}">📞 ${esc(b.tel)}</a>` : ""}
          ${b.url ? `<a class="maplink" href="${esc(b.url)}" target="_blank" rel="noopener">🔗 ${esc(t().bookingPage)}</a>` : ""}
        </div>` : ""}
        ${b.flightStatus ? `<a class="maplink" href="${b.flightStatus}" target="_blank" rel="noopener">🔴 ${esc(t().flightStatus)}</a>` : ""}
      </div>`; };
    return `
    <div class="wrap">
      <div class="hero"><h1>${esc(t().bookings)}</h1></div>
      ${all.length ? BOOKING_CATS.map((c) => {
        const items = all.filter((b) => b.cat === c.id);
        if (!items.length) return "";
        return `
        <div class="section">
          <h2>${c.icon} ${esc(L(c.label))}</h2>
          <div class="daylist">${items.map(card).join("")}</div>
        </div>`;
      }).join("") : emptyNote()}
    </div>`;
  }

  function infoPage() {
    const inf = INFO;
    const block = (title, icon, arr) => arr.length ? `
      <div class="infogroup">
        <h3>${icon} ${esc(title)}</h3>
        <ul class="plainlist">${arr.map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul>
      </div>` : "";
    const checkBlock = (title, icon, arr, prefix) => arr.length ? `
      <div class="infogroup">
        <h3>${icon} ${esc(title)}</h3>
        ${checklistHTML(arr, prefix, new Set())}
      </div>` : "";
    const body =
      checkBlock(t().bureaucracy, "🛂", inf.bureaucracy, "bur") +
      block(t().health, "🏥", inf.health) +
      block(t().transit, "🚆", inf.transit) +
      block(t().practical, "📌", inf.practical);
    return `
    <div class="wrap">
      <div class="hero"><h1>${esc(t().info)}</h1></div>
      ${body || emptyNote()}
      ${TRIP.download ? `
      <div class="section" style="text-align:center;margin-top:26px">
        <a class="btn ghost" href="${esc(TRIP.download)}" download>⬇️ ${esc(t().download)}</a>
      </div>` : ""}
    </div>`;
  }

  // ---------- router ----------
  function render() {
    const hash = location.hash || "#/home";
    const parts = hash.replace(/^#\//, "").split("/");
    let route = parts[0] || "home";

    chrome();

    if (route === "day") {
      const n = parseInt(parts[1], 10);
      app.innerHTML = dayPage(isNaN(n) ? 1 : n);
      setActiveNav("days");
    } else if (route === "packing") {
      app.innerHTML = packingPage();
      setActiveNav("packing");
    } else if (route === "bookings") {
      app.innerHTML = bookingsPage();
      setActiveNav("bookings");
    } else if (route === "info") {
      app.innerHTML = infoPage();
      setActiveNav("info");
    } else {
      app.innerHTML = homePage();
      setActiveNav("days");
    }
    window.scrollTo(0, 0);
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    if (e.target.closest("#themeBtn")) { toggleTheme(); return; }
    const lb = e.target.closest("[data-lang]");
    if (lb) {
      lang = lb.dataset.lang;
      localStorage.setItem(NS + "lang", lang);
      render();
    }
  });

  document.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-key]");
    if (cb) {
      localStorage.setItem(cb.dataset.key, cb.checked ? "1" : "0");
      cb.closest("label").classList.toggle("done", cb.checked);
    }
  });

  window.addEventListener("hashchange", render);

  // service worker for offline use (works on GitHub Pages / HTTPS)
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  render();
})();
