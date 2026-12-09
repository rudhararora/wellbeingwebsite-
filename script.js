/* ==========================================================
   Community Wellbeing Hub: script.js
   Sections:
   1. Sample data (replace with real content / an API later)
   2. Navigation: hash-based views + hamburger menu
   3. Accessibility tools: text size and high contrast
   4. Service directory (accordion)
   5. Events (filters)
   6. Booking wizard (multi-step form with validation)
   7. News cards
   8. Contact form
   ========================================================== */
(function () {
  "use strict";

  /* ---------- 1. Sample data ---------- */
  const services = [
    { category: "Mental health", items: [
      { name: "Talking Therapies drop-in", desc: "Free confidential chats with a trained wellbeing practitioner.", when: "Tuesdays and Thursdays, 10am–2pm" },
      { name: "Peer support circle", desc: "A friendly group for people experiencing stress, anxiety or low mood.", when: "Weekly, Wednesdays 6pm" },
      { name: "Bereavement support", desc: "One-to-one and group support after the loss of a loved one.", when: "By appointment" }
    ]},
    { category: "Physical activity", items: [
      { name: "Gentle movement classes", desc: "Chair-based and low-impact exercise suitable for all abilities.", when: "Mondays and Fridays, 11am" },
      { name: "Walk and talk groups", desc: "Social walks around local parks, led by volunteers.", when: "Saturdays, 9:30am" },
      { name: "Swim for health", desc: "Subsidised pool sessions with a lifeguard-led welcome.", when: "Sundays, 8am" }
    ]},
    { category: "Family support", items: [
      { name: "Parent and baby group", desc: "Meet other parents, with advice from a health visitor.", when: "Thursdays, 1pm" },
      { name: "Family advice service", desc: "Practical help with housing, benefits and parenting questions.", when: "Mon–Fri, by phone or in person" }
    ]},
    { category: "Older people", items: [
      { name: "Lunch and company club", desc: "A hot meal and a chat. Transport can be arranged.", when: "Wednesdays, 12pm" },
      { name: "Digital skills help", desc: "Friendly one-to-one help with phones, tablets and online services.", when: "Fridays, 2pm" }
    ]},
    { category: "Advice and information", items: [
      { name: "Benefits and money advice", desc: "Free, impartial support with budgeting and claims.", when: "Tuesdays, 9am–1pm" },
      { name: "Social prescribing link worker", desc: "Talk through what matters to you and get connected to local activities.", when: "By referral or self-referral" }
    ]}
  ];

  // Dates are generated relative to today so the demo never goes out of date
  function daysFromNow(n) { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + n); return d; }
  const events = [
    { id: "e1", title: "Mindfulness for beginners", cat: "Mental health", date: daysFromNow(3),  time: "6:00pm–7:30pm", place: "Hub main room", spots: 12, desc: "A calm introduction to mindfulness and breathing techniques." },
    { id: "e2", title: "Walk and talk: riverside loop", cat: "Physical activity", date: daysFromNow(5),  time: "9:30am–11:00am", place: "Meet at Riverside car park", spots: 20, desc: "An easy 3 km walk with refreshments afterwards." },
    { id: "e3", title: "Healthy cooking on a budget", cat: "Family support", date: daysFromNow(8),  time: "5:00pm–6:30pm", place: "Hub kitchen", spots: 3, desc: "Cook and share a nutritious meal. Ingredients provided." },
    { id: "e4", title: "Coffee and conversation", cat: "Older people", date: daysFromNow(10), time: "10:30am–12:00pm", place: "Hub café", spots: 25, desc: "Drop in for a hot drink and friendly company." },
    { id: "e5", title: "Managing stress workshop", cat: "Mental health", date: daysFromNow(14), time: "2:00pm–4:00pm", place: "Hub main room", spots: 15, desc: "Practical tools for coping with everyday pressure." },
    { id: "e6", title: "Family fun and fitness morning", cat: "Physical activity", date: daysFromNow(17), time: "10:00am–12:00pm", place: "Community sports hall", spots: 30, desc: "Games and activities for children and carers." },
    { id: "e7", title: "Smartphone skills session", cat: "Older people", date: daysFromNow(21), time: "2:00pm–3:30pm", place: "Hub learning room", spots: 8, desc: "Learn video calls, messaging and staying safe online." }
  ];

  const news = [
    { tag: "Success story", title: "From isolation to leading the walking group", text: "After joining a Saturday walk, Margaret now volunteers as a walk leader and has welcomed more than 40 newcomers." },
    { tag: "News", title: "New evening drop-in opens", text: "Due to popular demand, wellbeing practitioners are now available on Wednesday evenings until 8pm." },
    { tag: "Success story", title: "Dads' group celebrates one year", text: "A group that began with four fathers meeting for a cuppa now supports over thirty local families." },
    { tag: "News", title: "Free transport for older residents", text: "A new volunteer driver scheme can now bring residents to the hub for lunch club and events." },
    { tag: "Success story", title: "Learning to swim at 62", text: "Ahmed took part in our Swim for health sessions and completed his first length last month." },
    { tag: "News", title: "Accessibility improvements", text: "The hub now has a hearing loop in the main room and quiet space for sensory breaks." }
  ];

  /* ---------- helpers ---------- */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const fmtLong = d => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const el = (tag, attrs, html) => { const n = document.createElement(tag); Object.assign(n, attrs || {}); if (html) n.innerHTML = html; return n; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

  /* ---------- 2. Navigation ---------- */
  const views = $$(".view");
  const navLinks = $$(".main-nav a");
  const toggle = $("#menu-toggle");
  const nav = $("#main-nav");

  function showView(id, focus) {
    if (!views.some(v => v.id === id)) id = "home";
    views.forEach(v => { v.hidden = v.id !== id; });
    navLinks.forEach(a => {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const section = document.getElementById(id);
    document.title = (section.querySelector("h1").textContent.split(",")[0]) + " | Community Wellbeing Hub";
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    // Move focus to the page heading so screen reader users know the view changed
    if (focus) section.querySelector("h1").focus();
  }
  window.addEventListener("hashchange", () => showView(location.hash.slice(1), true));

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  // Escape closes the mobile menu and returns focus to the button
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });

  /* ---------- 3. Accessibility tools ---------- */
  const root = document.documentElement;
  const sizeBtns = $$(".tools [data-size]");
  function setSize(size) {
    root.classList.remove("text-small", "text-large");
    if (size === "small") root.classList.add("text-small");
    if (size === "large") root.classList.add("text-large");
    sizeBtns.forEach(b => b.classList.toggle("active", b.dataset.size === size));
    try { localStorage.setItem("hub-size", size); } catch (e) {}
  }
  sizeBtns.forEach(b => b.addEventListener("click", () => setSize(b.dataset.size)));

  const contrastBtn = $("#contrast-toggle");
  function setContrast(on) {
    root.classList.toggle("high-contrast", on);
    contrastBtn.setAttribute("aria-pressed", String(on));
    try { localStorage.setItem("hub-contrast", on ? "1" : "0"); } catch (e) {}
  }
  contrastBtn.addEventListener("click", () => setContrast(!root.classList.contains("high-contrast")));

  // Restore saved preferences (try/catch because storage can be blocked)
  let savedSize = "normal", savedContrast = false;
  try { savedSize = localStorage.getItem("hub-size") || "normal"; savedContrast = localStorage.getItem("hub-contrast") === "1"; } catch (e) {}
  setSize(savedSize);
  setContrast(savedContrast);

  /* ---------- 4. Service directory (accordion) ---------- */
  const acc = $("#service-accordion");
  services.forEach((group, i) => {
    const item = el("div", { className: "acc-item" });
    const h = el("h2");
    const btn = el("button", { className: "acc-btn", type: "button", id: "acc-btn-" + i });
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "acc-panel-" + i);
    btn.innerHTML = `<span>${esc(group.category)} <span class="meta">(${group.items.length})</span></span><span class="chev" aria-hidden="true">▾</span>`;
    h.appendChild(btn);
    const panel = el("div", { className: "acc-panel", id: "acc-panel-" + i, hidden: true });
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", btn.id);
    panel.innerHTML = "<ul>" + group.items.map(s =>
      `<li><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><p class="meta"><strong>When:</strong> ${esc(s.when)}</p></li>`
    ).join("") + "</ul>";
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
    item.append(h, panel);
    acc.appendChild(item);
  });
  function setAll(open) {
    $$(".acc-btn", acc).forEach(b => {
      b.setAttribute("aria-expanded", String(open));
      document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
    });
  }
  $("#expand-all").addEventListener("click", () => setAll(true));
  $("#collapse-all").addEventListener("click", () => setAll(false));

  /* ---------- 5. Events ---------- */
  const catSelect = $("#filter-cat");
  const dateInput = $("#filter-date");
  const list = $("#event-list");
  const count = $("#event-count");
  [...new Set(events.map(e => e.cat))].forEach(c => catSelect.appendChild(el("option", { value: c, textContent: c })));
  dateInput.min = new Date().toISOString().slice(0, 10);

  function renderEvents() {
    const cat = catSelect.value;
    const from = dateInput.value ? new Date(dateInput.value + "T00:00:00") : null;
    const shown = events.filter(e => (cat === "all" || e.cat === cat) && (!from || e.date >= from));
    count.textContent = shown.length === 1 ? "Showing 1 event." : `Showing ${shown.length} events.`;
    list.innerHTML = "";
    if (!shown.length) {
      list.innerHTML = `<li class="card"><p>No events match your filters. Try clearing them to see everything that's on.</p></li>`;
      return;
    }
    shown.forEach(e => {
      const li = el("li", { className: "event" });
      const low = e.spots <= 5;
      li.innerHTML = `
        <div class="date-badge" aria-hidden="true"><span class="d">${e.date.getDate()}</span><span class="m">${e.date.toLocaleDateString("en-GB", { month: "short" })}</span></div>
        <div>
          <span class="tag">${esc(e.cat)}</span>
          <h3>${esc(e.title)}</h3>
          <p class="meta">${fmtLong(e.date)} · ${esc(e.time)} · ${esc(e.place)}</p>
          <p>${esc(e.desc)}</p>
          <p class="spots ${low ? "low" : ""}">${low ? "Only " : ""}${e.spots} places left</p>
          <a class="btn btn-primary" href="#book" data-event="${e.id}">Book<span class="sr-only"> ${esc(e.title)}</span></a>
        </div>`;
      list.appendChild(li);
    });
  }
  catSelect.addEventListener("change", renderEvents);
  dateInput.addEventListener("change", renderEvents);
  $("#event-filters").addEventListener("reset", () => setTimeout(renderEvents, 0));
  // Pre-select the event in the booking form when "Book" is clicked
  list.addEventListener("click", e => {
    const a = e.target.closest("a[data-event]");
    if (a) { resetWizard(); bEvent.value = a.dataset.event; }
  });
  renderEvents();

  /* ---------- 6. Booking wizard ---------- */
  const form = $("#booking-form");
  const stepsEls = $$("fieldset.step", form);
  const indicator = $$("#step-indicator li");
  const btnBack = $("#btn-back"), btnNext = $("#btn-next"), btnSubmit = $("#btn-submit");
  const summary = $("#form-errors");
  const bEvent = $("#b-event");
  let step = 1;

  events.forEach(e => bEvent.appendChild(el("option", { value: e.id, textContent: `${e.title}, ${e.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` })));

  function showStep(n, moveFocus) {
    step = n;
    stepsEls.forEach(s => { s.hidden = Number(s.dataset.step) !== n; });
    indicator.forEach(li => {
      const i = Number(li.dataset.step);
      li.classList.toggle("current", i === n);
      li.classList.toggle("done", i < n);
      if (i === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    btnBack.hidden = n === 1;
    btnNext.hidden = n === 3;
    btnSubmit.hidden = n !== 3;
    if (n === 3) buildReview();
    if (moveFocus) {
      const first = $("fieldset.step:not([hidden]) input, fieldset.step:not([hidden]) select, fieldset.step:not([hidden]) textarea", form);
      if (first) first.focus();
    }
  }

  // Validation rules per field: return error message or "" if valid
  const rules = {
    "b-event":   f => f.value ? "" : "Please choose an event.",
    "b-guests":  f => (f.value >= 1 && f.value <= 6 && Number.isInteger(Number(f.value))) ? "" : "Enter a number of places between 1 and 6.",
    "b-name":    f => f.value.trim().length >= 2 ? "" : "Please enter your full name.",
    "b-email":   f => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()) ? "" : "Enter an email address in the format name@example.com.",
    "b-phone":   f => (!f.value.trim() || /^[\d\s+()-]{9,16}$/.test(f.value.trim())) ? "" : "Enter a valid phone number, or leave this blank.",
    "b-consent": f => f.checked ? "" : "Please tick the box to confirm you agree.",
    "c-name":    f => f.value.trim().length >= 2 ? "" : "Please enter your name.",
    "c-email":   f => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()) ? "" : "Enter an email address in the format name@example.com.",
    "c-msg":     f => f.value.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."
  };
  const labelOf = f => {
    const l = document.querySelector(`label[for="${f.id}"]`);
    return l ? l.textContent.replace("*", "").trim() : f.id;
  };

  function validateFields(fields, summaryEl) {
    const errors = [];
    fields.forEach(f => {
      const msg = rules[f.id] ? rules[f.id](f) : "";
      const out = document.getElementById(f.id + "-err");
      if (out) out.textContent = msg;
      f.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) errors.push({ f, msg });
    });
    if (errors.length) {
      // Error summary at top with links to each problem field (WCAG 3.3.1, 3.3.3)
      summaryEl.hidden = false;
      summaryEl.innerHTML = `<strong>There ${errors.length === 1 ? "is 1 problem" : "are " + errors.length + " problems"} to fix:</strong><ul>` +
        errors.map(e => `<li><a href="#${e.f.id}" data-focus="${e.f.id}">${esc(labelOf(e.f))}: ${esc(e.msg)}</a></li>`).join("") + "</ul>";
      summaryEl.focus();
    } else {
      summaryEl.hidden = true;
      summaryEl.innerHTML = "";
    }
    return errors.length === 0;
  }
  // Clicking an error link focuses the field (instead of changing the page hash)
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-focus]");
    if (a) { e.preventDefault(); document.getElementById(a.dataset.focus).focus(); }
  });

  function currentFields() {
    return $$("input, select, textarea", $("fieldset.step:not([hidden])", form));
  }

  function buildReview() {
    const ev = events.find(e => e.id === bEvent.value);
    const rows = [
      ["Event", ev ? `${ev.title}, ${fmtLong(ev.date)}, ${ev.time}` : ""],
      ["Where", ev ? ev.place : ""],
      ["Places", $("#b-guests").value],
      ["Name", $("#b-name").value.trim()],
      ["Email", $("#b-email").value.trim()],
      ["Phone", $("#b-phone").value.trim() || "Not provided"],
      ["Access needs", $("#b-access").value.trim() || "None stated"]
    ];
    $("#review").innerHTML = rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join("");
  }

  btnNext.addEventListener("click", () => {
    if (validateFields(currentFields(), summary)) showStep(step + 1, true);
  });
  btnBack.addEventListener("click", () => { summary.hidden = true; showStep(step - 1, true); });

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateFields(currentFields(), summary)) return;
    const ev = events.find(x => x.id === bEvent.value);
    const places = Number($("#b-guests").value);
    ev.spots = Math.max(0, ev.spots - places);
    const ref = "WH-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("#confirm-text").textContent = `Thank you, ${$("#b-name").value.trim()}. You have booked ${places} ${places === 1 ? "place" : "places"} on "${ev.title}" on ${fmtLong(ev.date)}. Your reference is ${ref}.`;
    form.hidden = true;
    $("#step-indicator").hidden = true;
    const c = $("#confirmation");
    c.hidden = false;
    c.focus();
    renderEvents();
  });

  function resetWizard() {
    form.reset();
    $$(".error", form).forEach(x => x.textContent = "");
    $$("[aria-invalid]", form).forEach(x => x.removeAttribute("aria-invalid"));
    summary.hidden = true;
    form.hidden = false;
    $("#step-indicator").hidden = false;
    $("#confirmation").hidden = true;
    showStep(1, false);
  }
  // Re-entering the booking page via the menu starts a fresh form if the last one was completed
  window.addEventListener("hashchange", () => {
    if (location.hash === "#book" && form.hidden) resetWizard();
  });
  showStep(1, false);

  /* ---------- 7. News ---------- */
  $("#news-grid").innerHTML = news.map(n =>
    `<article class="card"><span class="tag">${esc(n.tag)}</span><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`
  ).join("");

  /* ---------- 8. Contact form ---------- */
  const cForm = $("#contact-form");
  cForm.addEventListener("submit", e => {
    e.preventDefault();
    const fields = ["c-name", "c-email", "c-msg"].map(id => document.getElementById(id));
    if (validateFields(fields, $("#contact-errors"))) {
      cForm.hidden = true;
      const s = $("#contact-success");
      s.hidden = false;
      s.focus();
    }
  });

  /* ---------- Start ---------- */
  showView(location.hash.slice(1) || "home", false);
})();
