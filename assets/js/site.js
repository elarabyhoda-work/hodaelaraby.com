/* ŪSET — shared site script: configuration, layout, forms, storage, data. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     SITE CONFIGURATION — edit these values before launch.
     ------------------------------------------------------------------ */
  var CONFIG = {
    // International format, digits only, e.g. "201001234567". Leave "" to hide WhatsApp links.
    whatsapp: "201097295600",
    // The Web app URL of tools/forms-to-gmail.gs (ends in /exec).
    // When set, every form, booking, receipt and order is emailed to that Google account.
    formEndpoint: "https://script.google.com/macros/s/AKfycbziTQB8F1IcT4y7WE0gGJpbf25aUho10xY9S2ebB2CZ0S9vYZ--g1AJfLEWXRb0yN1K/exec",
    email: "", // public contact email, shown in the footer when set
    // Shown as icons in the footer and on the Contact page. Leave one empty to hide it.
    social: {
      instagram: "https://www.instagram.com/uset_hodaelaraby",
      facebook: "https://www.facebook.com/share/1ALgbV1RSD/",
      tiktok: "https://www.tiktok.com/@hodaelaraby_",
      youtube: "https://www.youtube.com/@hodaelaraby-p9t"
    },
    // Bank transfer / InstaPay details. Payment instructions stay hidden until this is set and the offering has a fee.
    paymentDetails: "",
    currency: "EGP"
  };

  /* ------------------------------------------------------------------
     DATA — offerings, events, products, articles.
     Fees and details marked null are left off the page, or shown as "We’ll confirm this with you" in the booking flow.
     ------------------------------------------------------------------ */
  // Hoda’s Google appointment page, used for all private sessions.
  var SCHEDULER = "https://calendar.app.google/z6FgsQ9U5CGVSR8o6";

  var OFFERINGS = [
    { id: "somaset", cat: "private", name: "SomaSet™ Session", desc: "A guided exploration of a personal question, recurring tension or response", duration: "60 minutes", format: "In person or online", fee: 3500, mode: "request", bookingUrl: SCHEDULER, page: "sessions.html#somaset" },
    { id: "reset", cat: "private", name: "RESET Session", desc: "A quiet, hands-on session with gentle support at the head", duration: "40 minutes", format: "In person", fee: 2400, mode: "request", bookingUrl: SCHEDULER, page: "sessions.html#reset" },
    { id: "private-flow", cat: "private", name: "Go With the Flow — One-to-One", desc: "A private movement class shaped around your interests and pace", duration: null, format: "In person or online", fee: 800, mode: "request", bookingUrl: SCHEDULER, page: "sessions.html#private-flow" },
    { id: "sculpt-core", cat: "class", name: "Sunday · Sculpt & Core", desc: "Feet, breath and core support as you balance, shift weight and build strength.", weekday: 0, time: "9:00–9:45 am", duration: "45 minutes", format: "Live online on Zoom", fee: 400, mode: "weekly", wa: "Hello ŪSET, I’d like to book Go With the Flow: Sculpt & Core (Sunday).", page: "go-with-the-flow.html" },
    { id: "flow", cat: "class", name: "Monday · Flow", desc: "Connect one movement to the next at a pace where you can stay present.", weekday: 1, time: "9:00–9:45 am", duration: "45 minutes", format: "Live online on Zoom", fee: 400, mode: "weekly", wa: "Hello ŪSET, I’d like to book Go With the Flow: Flow (Monday).", page: "go-with-the-flow.html" },
    { id: "strength-expand", cat: "class", name: "Wednesday · Strength & Expand", desc: "Effort, reach and stability — where you feel supported and where you brace.", weekday: 3, time: "9:00–9:45 am", duration: "45 minutes", format: "Live online on Zoom", fee: 400, mode: "weekly", wa: "Hello ŪSET, I’d like to book Go With the Flow: Strength & Expand (Wednesday).", page: "go-with-the-flow.html" },
    { id: "fascia", cat: "class", name: "Thursday · Deep Fascia Release", desc: "Slow movement, gentle engagement and gradually easing off.", weekday: 4, time: "9:00–9:45 am", duration: "45 minutes", format: "Live online on Zoom", fee: 400, mode: "weekly", wa: "Hello ŪSET, I’d like to book Go With the Flow: Deep Fascia Release (Thursday).", page: "go-with-the-flow.html" },
    { id: "thread", cat: "women", name: "The Thread · Unclenched from Jaw to Pelvis", desc: "A four-week somatic journey for women.", dates: ["2027-01-17"], dateLabel: "17 January – 7 February 2027", time: "Sundays, 6:00–9:00 pm", duration: "4 weeks", format: "Hudour, New Cairo", fee: 6000, mode: "fixed", wa: "Hello ŪSET, I’d like to reserve a place in The Thread, 17 January – 7 February 2027.", page: "the-thread.html" },
    { id: "womans-quest", cat: "women", name: "The Woman’s Quest", desc: "A women’s circle for conversation, reflection and guided somatic practice. The next theme and dates will be announced.", fee: null, mode: "interest", page: "womans-quest.html" },
    { id: "sacred-lounge", cat: "women", name: "Sacred Lounge", desc: "A free community circle for women. Each gathering has its own invitation.", fee: 0, mode: "interest", page: "sacred-lounge.html" },
    { id: "mirror-mirror", cat: "women", name: "Mirror Mirror Journey", desc: "A guided exploration of feminine archetypes. Dates to be announced.", fee: null, mode: "interest", page: "mirror-mirror.html" },
    { id: "nubia", cat: "retreat", name: "Nubia Retreat — بيت جدتي", desc: "Five days at Ayu Jidda Nubian House, Aswan.", dates: ["2027-01-09"], dateLabel: "9–13 January 2027", duration: "5 days · 4 nights", format: "Ayu Jidda Nubian House · Aswan, Egypt", fee: null, mode: "fixed", wa: "BET GEDDETI. Hello ŪSET, I’d like to request a place on the Nubia Retreat, 9–13 January 2027.", page: "retreats.html#nubia" },
    { id: "sahel", cat: "retreat", name: "Sahel Annual Retreat 2027", desc: "Our fifth edition on Egypt’s North Coast. Dates and venue to be confirmed.", fee: null, mode: "interest", page: "retreats.html#sahel" }
  ];
  // Dated events for the homepage. The next one is featured under the opening and the following three
  // appear in "Coming up". Each event leaves the page by itself the day after its date.
  var EVENTS = [
    { date: "2027-01-03", name: "Go With the Flow begins", when: "Sunday 3 January 2027 · 9:00–9:45 am Cairo time", where: "Live online on Zoom", text: "Movement classes every Sunday, Monday, Wednesday and Thursday morning. Join for one class or take a class pass.", img: "session-flow-breath.jpg", pos: "50% 8%", page: "go-with-the-flow.html", cta: "See the Classes", wa: "Hello ŪSET, I’d like to join Go With the Flow." },
    { date: "2027-01-09", name: "Nubia Retreat · Bet Geddeti", when: "9–13 January 2027", where: "Ayu Jidda Nubian House, Aswan", text: "Four nights in Nubia with somatic practice, shared meals and time on the Nile.", img: "nubia-palms.jpg", page: "retreats.html#nubia", cta: "See the Retreat", wa: "BET GEDDETI. Hello ŪSET, I’d like to request a place on the Nubia Retreat, 9–13 January 2027." },
    { date: "2027-01-17", name: "The Thread · Unclenched from Jaw to Pelvis", when: "17 January – 7 February 2027 · Sundays, 6–9 pm Cairo time", where: "Hudour, New Cairo", text: "A four-week somatic journey for twelve women, to feel more at ease in your body and understand your tension.", img: "thread-anatomy.jpg", pos: "50% 6%", page: "the-thread.html", cta: "See The Thread", wa: "Hello ŪSET, I’d like to reserve a place in The Thread, 17 January – 7 February 2027." },
    { date: "2027-03-18", name: "The Embodied Human · Foundation", when: "March to July 2027 · Three days a month", where: "In person, New Cairo", text: "Foundational training in somatics, with 12 places in the Founding Cohort.", img: "session-somaset-hands.jpg", page: "embodied-human.html", cta: "See the Training", wa: "Hello ŪSET, I’d like to ask about The Embodied Human Foundation." }
  ];
  // Mark an offering as full (shows the waitlist) by adding its id here.
  var FULL = [];

  var CATEGORIES = [
    { id: "private", name: "Private session", desc: "SomaSet™, RESET or one-to-one FLOW" },
    { id: "class", name: "Group class", desc: "Go With the Flow — weekly movement" },
    { id: "women", name: "Women’s gathering", desc: "The Thread, The Woman’s Quest, Sacred Lounge, Mirror Mirror" },
    { id: "retreat", name: "Retreat", desc: "Nubia and Sahel" }
  ];

  var PRODUCTS = [
    // Replace with the real blends. price: number in CONFIG.currency, or null while unconfirmed.
    // A blend only appears in the shop once it has both a name and a price.
    { id: "blend-1", name: null, notes: null, size: null, price: null }
  ];

  var ARTICLES = [
    { id: "shoulders", title: "The Meeting Is Over. Why Are My Shoulders Still Up?", tag: "Body awareness", summary: "You’ve closed the laptop and started making dinner, but your jaw is still set. An everyday starting point for noticing effort and experimenting with a pause between work and home." },
    { id: "same-calendar", title: "Same Calendar, Different Body: What Do You Notice Across Your Cycle?", tag: "Womb wisdom", summary: "An invitation to observe your own experience of sleep, movement and energy across the menstrual cycle, including the days that surprise you." }
  ];

  /* ------------------------------------------------------------------ helpers */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return n == null ? null : (n === 0 ? "Free" : CONFIG.currency + " " + Number(n).toLocaleString("en-US")); }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("uset_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("uset_" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve({ name: file.name, type: file.type, content: String(r.result).split(",")[1] || "" }); };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  // Resolves only when the submission was accepted; rejects so the page can ask the visitor to try again.
  function send(type, data, files) {
    var record = { type: type, data: data, at: new Date().toISOString() };
    function keep() {
      var log = store.get("submissions", []);
      log.push(record);
      store.set("submissions", log);
      return record;
    }
    if (!CONFIG.formEndpoint) return Promise.resolve(keep());
    files = files || [];
    if (files.some(function (f) { return f.size > 10 * 1024 * 1024; })) return Promise.reject(new Error("too-large"));
    return Promise.all(files.map(readFile)).then(function (list) {
      // Sent as plain text because Google Apps Script can't answer the browser's check for JSON requests.
      return fetch(CONFIG.formEndpoint, { method: "POST", body: JSON.stringify({ type: type, data: data, files: list }) });
    }).then(function (res) { return res.json(); }).then(function (out) {
      if (!out || !out.ok) throw new Error("not-sent");
      return keep();
    });
  }

  function sendFailed(btn, label, err) {
    if (btn) { btn.disabled = false; btn.textContent = label; }
    toast(err && err.message === "too-large" ? "That file is over 10 MB. Please choose a smaller one." : "That didn’t send. Please check your connection and try again.");
  }

  function ref(prefix) {
    var c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
    for (var i = 0; i < 5; i++) s += c[Math.floor(Math.random() * c.length)];
    return (prefix || "USET") + "-" + s;
  }

  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  function waLink(text) {
    if (!CONFIG.whatsapp) return null;
    return "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  var fmtDate = function (d, opts) { return d.toLocaleDateString("en-GB", opts || { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }

  /* ------------------------------------------------------------------ layout */
  var ICONS = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  /* Pages kept online but left out of the menu, footer and header. Remove a name to show its links again. */
  var HIDDEN_PAGES = ["essence.html", "resources.html"];
  function shown(page) { return HIDDEN_PAGES.indexOf(page) === -1; }

  var NAV = [
    { label: "Home", href: "index.html" },
    { label: "About", children: [
      { label: "Meet Hoda El Araby", href: "about.html" },
      { label: "The Story of ŪSET", href: "story.html" },
      { label: "The SomaSet™ Method", href: "method.html" }
    ] },
    { label: "Sessions", children: [
      { label: "All Sessions", href: "sessions.html" },
      { label: "SomaSet™ Session", href: "sessions.html#somaset" },
      { label: "RESET Session", href: "sessions.html#reset" },
      { label: "Go With the Flow — One-to-One", href: "sessions.html#private-flow" }
    ] },
    { label: "Programs", children: [
      { label: "All Programs", href: "programs.html" },
      { label: "The Thread", href: "the-thread.html" },
      { label: "Go With the Flow", href: "go-with-the-flow.html" },
      { label: "Mirror Mirror", href: "mirror-mirror.html" },
      { label: "The Woman’s Quest", href: "womans-quest.html" },
      { label: "Sacred Lounge", href: "sacred-lounge.html" },
      { label: "Seasonal Journeys", href: "seasonal-journeys.html" }
    ] },
    { label: "Retreats", children: [
      { label: "All Retreats", href: "retreats.html" },
      { label: "Nubia", href: "retreats.html#nubia" },
      { label: "Sahel Annual Retreat", href: "retreats.html#sahel" },
      { label: "Past Retreats", href: "retreats.html#past" }
    ] },
    { label: "Academy", children: [
      { label: "ŪSET Academy", href: "academy.html" },
      { label: "The Embodied Human", href: "embodied-human.html" },
      { label: "Womb Wisdom", href: "womb-wisdom.html" },
      { label: "Self-Paced Learning", href: "self-paced.html" }
    ] },
    { label: "Essence", href: "essence.html" },
    { label: "Resources", href: "resources.html" },
    { label: "Contact", href: "contact.html" }
  ].filter(function (n) { return !n.href || shown(n.href); });

  function currentPage() {
    var p = location.pathname.split("/").pop() || "index.html";
    return p.indexOf(".") === -1 ? p + ".html" : p;
  }

  // Social icons (shapes from Simple Icons, CC0).
  function socialLinks() {
    var names = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" };
    return '<ul class="social">' + Object.keys(names).filter(function (k) { return CONFIG.social[k]; }).map(function (k) {
      return '<li><a href="' + esc(CONFIG.social[k]) + '" target="_blank" rel="noopener" aria-label="ŪSET on ' + names[k] + '" title="' + names[k] + '">' + ICONS[k] + "</a></li>";
    }).join("") + "</ul>";
  }

  function buildHeader() {
    var el = $("#site-header");
    if (!el) return;
    var page = currentPage();
    var items = NAV.map(function (n) {
      if (n.children) {
        var active = n.children.some(function (c) { return c.href.split("#")[0] === page; });
        return '<li class="has-sub' + (active ? " active" : "") + '"><button class="nav-link" type="button" aria-expanded="false">' + n.label + '</button><ul class="sub-menu">' +
          n.children.map(function (c) { return '<li><a href="' + c.href + '">' + c.label + "</a></li>"; }).join("") + "</ul></li>";
      }
      return '<li class="' + (n.href === page ? "active" : "") + '"><a class="nav-link" href="' + n.href + '"' + (n.href === page ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");
    el.className = "site-header";
    el.innerHTML =
      '<div class="wrap header-inner">' +
        '<a class="logo" href="index.html" aria-label="ŪSET by Hoda El Araby — home"><img class="logo-img" src="assets/img/logo-horizontal.png" alt="ŪSET — Hoda Elaraby" width="135" height="54"></a>' +
        '<nav class="main-nav" id="main-nav" aria-label="Main"><ul>' + items + '</ul><a class="btn btn-primary mobile-book" href="book.html">Book Now</a></nav>' +
        '<div class="header-actions">' +
          (shown("essence.html") ? '<a class="icon-btn" href="bag.html" aria-label="Your bag">' + ICONS.bag + '<span class="bag-count" data-count="0">0</span></a>' : "") +
          '<a class="icon-btn account-link" href="account.html" aria-label="My account">' + ICONS.user + "</a>" +
          '<a class="btn btn-primary btn-book" href="book.html">Book Now</a>' +
          '<button class="icon-btn menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Open menu">' + ICONS.menu + "</button>" +
        "</div>" +
      "</div>";

    var toggle = $(".menu-toggle", el);
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = open ? ICONS.close : ICONS.menu;
    });
    $$(".has-sub > button", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var li = b.parentNode, open = li.classList.toggle("open");
        b.setAttribute("aria-expanded", open);
      });
    });
    $$(".sub-menu a", el).forEach(function (a) {
      a.addEventListener("click", function () {
        $$(".has-sub.open", el).forEach(function (li) { li.classList.remove("open"); $("button", li).setAttribute("aria-expanded", "false"); });
        if (document.body.classList.contains("nav-open")) toggle.click();
      });
    });
    document.addEventListener("click", function (e) {
      $$(".has-sub.open", el).forEach(function (li) { if (!li.contains(e.target)) { li.classList.remove("open"); $("button", li).setAttribute("aria-expanded", "false"); } });
    });
    var onScroll = function () { el.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function buildFooter() {
    var el = $("#site-footer");
    if (!el) return;
    $$("[data-social]").forEach(function (x) { x.innerHTML = socialLinks(); });
    var year = new Date().getFullYear();
    var contactBits = [];
    if (CONFIG.email) contactBits.push('<li><a href="mailto:' + esc(CONFIG.email) + '">' + esc(CONFIG.email) + "</a></li>");
    if (CONFIG.whatsapp) contactBits.push('<li><a href="' + waLink() + '" target="_blank" rel="noopener">WhatsApp</a></li>');
    el.className = "site-footer";
    el.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
        '<div class="footer-brand"><img class="footer-logo" src="assets/img/logo-horizontal-light.png" alt="ŪSET — Hoda Elaraby" width="180" height="72" loading="lazy">' +
          "<p>ŪSET by Hoda El Araby · Somatic Integration &amp; Womb Healing Specialist · Creator of the SomaSet™ Method</p>" +
          '<form class="inline-form footer-news" data-form="newsletter" data-success-title="You’re on the list." data-success="We’ll send the next class schedule, circle invitations and retreat announcements." novalidate>' +
            '<div class="field"><label class="hp">Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label><input type="email" name="email" placeholder="Email address" aria-label="Email address" required><span class="error">Please enter a valid email.</span></div>' +
            '<button class="btn btn-primary" type="submit">Sign Me Up</button></form>' +
          socialLinks() +
        "</div>" +
        '<div><h4>Work with Hoda</h4><ul><li><a href="sessions.html">Private Sessions</a></li><li><a href="programs.html">Programs</a></li><li><a href="go-with-the-flow.html">Class Schedule</a></li><li><a href="retreats.html">Retreats</a></li><li><a href="academy.html">ŪSET Academy</a></li><li><a href="book.html">Book Now</a></li></ul></div>' +
        '<div><h4>Explore</h4><ul><li><a href="about.html">Meet Hoda</a></li><li><a href="story.html">The Story of ŪSET</a></li><li><a href="method.html">The SomaSet™ Method</a></li>' + (shown("essence.html") ? '<li><a href="essence.html">ŪSET Essence</a></li>' : "") + (shown("resources.html") ? '<li><a href="resources.html">Resources</a></li>' : "") + '<li><a href="contact.html">Contact</a></li>' + contactBits.join("") + "</ul></div>" +
        '<div><h4>Policies</h4><ul><li><a href="policies.html#booking">Booking &amp; Cancellation</a></li><li><a href="policies.html#payments">Payments &amp; Refunds</a></li><li><a href="policies.html#shipping">Shipping &amp; Returns</a></li><li><a href="policies.html#privacy">Privacy</a></li><li><a href="policies.html#terms">Terms of Use</a></li><li><a href="policies.html#scope">About the scope of the work</a></li></ul></div>' +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + year + " ŪSET by Hoda El Araby. All rights reserved.</span><span>SomaSet™ is a trademark of ŪSET.</span></div></div>";

    if (CONFIG.whatsapp && !$(".wa-float")) {
      var a = document.createElement("a");
      a.className = "wa-float"; a.href = waLink("Hello ŪSET,"); a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", "Message ŪSET on WhatsApp"); a.innerHTML = ICONS.wa;
      document.body.appendChild(a);
    }
  }

  /* ------------------------------------------------------------------ bag */
  var bag = {
    items: function () { return store.get("bag", []); },
    save: function (items) { store.set("bag", items); bag.badge(); },
    count: function () { return bag.items().reduce(function (s, i) { return s + i.qty; }, 0); },
    add: function (id, qty) {
      var items = bag.items(), f = items.filter(function (i) { return i.id === id; })[0];
      if (f) f.qty += qty || 1; else items.push({ id: id, qty: qty || 1 });
      bag.save(items);
    },
    setQty: function (id, qty) {
      var items = bag.items().map(function (i) { if (i.id === id) i.qty = qty; return i; }).filter(function (i) { return i.qty > 0; });
      bag.save(items);
    },
    clear: function () { bag.save([]); },
    badge: function () { $$(".bag-count").forEach(function (b) { var c = bag.count(); b.textContent = c; b.setAttribute("data-count", c); }); }
  };

  /* ------------------------------------------------------------------ forms */
  function validateField(f) {
    var input = $("input:not([name=_gotcha]):not([type=hidden]), select, textarea", f);
    if (!input) return true;
    var ok = input.checkValidity();
    if (ok && input.dataset.match) ok = input.value === ($('[name="' + input.dataset.match + '"]', f.form) || {}).value;
    f.classList.toggle("invalid", !ok);
    return ok;
  }

  function validate(form) {
    var ok = true, first = null;
    $$(".field", form).forEach(function (f) {
      if (f.closest(".hidden")) return;
      if (!validateField(f)) { ok = false; first = first || f; }
    });
    if (first) { var i = $("input:not([name=_gotcha]):not([type=hidden]), select, textarea", first); i && i.focus(); }
    return ok;
  }

  function formData(form) {
    var data = {};
    $$("input, select, textarea", form).forEach(function (i) {
      if (!i.name || i.name === "_gotcha") return;
      if ((i.type === "checkbox" || i.type === "radio") && !i.checked) return;
      if (i.type === "file") { data[i.name] = i.files[0] ? i.files[0].name : ""; return; }
      data[i.name] = i.value.trim();
    });
    return data;
  }

  function successBox(title, msg) {
    var d = document.createElement("div");
    d.className = "form-success"; d.setAttribute("role", "status"); d.tabIndex = -1;
    d.innerHTML = "<h4>" + esc(title) + "</h4><p>" + esc(msg) + "</p>";
    return d;
  }

  function initForms() {
    $$("form[data-form]").forEach(function (form) {
      if (form.dataset.bound) return;
      form.dataset.bound = "1";
      form.setAttribute("novalidate", "");
      $$(".field input, .field select, .field textarea", form).forEach(function (i) {
        i.addEventListener("blur", function () { if (i.value) validateField(i.closest(".field")); });
        i.addEventListener("input", function () { var f = i.closest(".field"); if (f.classList.contains("invalid")) validateField(f); });
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var gotcha = $('[name="_gotcha"]', form);
        if (gotcha && gotcha.value) return;
        if (!validate(form)) return;
        var btn = $('[type="submit"]', form), data = formData(form);
        data.page = document.title;
        if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }
        var files = $$('input[type="file"]', form).reduce(function (all, i) { return all.concat(Array.prototype.slice.call(i.files)); }, []);
        send(form.dataset.form, data, files).then(function () {
          var box = successBox(form.dataset.successTitle || "Thank you.", form.dataset.success || "We’ve received your message and will be in touch soon.");
          form.parentNode.replaceChild(box, form);
          box.focus({ preventScroll: true });
        }, function (err) { sendFailed(btn, btn && btn.dataset.label, err); });
      });
    });
  }

  /* ------------------------------------------------------------------ dynamic bits */
  function upcoming(offering, n) {
    var out = [], today = new Date(); today.setHours(0, 0, 0, 0);
    if (offering.mode === "fixed") return offering.dates.map(parseISO).filter(function (d) { return d >= today; });
    if (offering.mode !== "weekly") return out;
    var limit = offering.until ? parseISO(offering.until) : null;
    var d = new Date(today); d.setDate(d.getDate() + 1);
    while (out.length < (n || 6)) {
      if (limit && d > limit) break;
      if (d.getDay() === offering.weekday) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  // Events still ahead (Cairo dates), then the next weekly classes once every dated event has passed.
  function nextEvents() {
    var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    var list = EVENTS.filter(function (e) { return e.date >= today; }).sort(function (x, y) { return x.date < y.date ? -1 : 1; });
    var classes = OFFERINGS.filter(function (o) { return o.cat === "class"; }).map(function (o) {
      var d = upcoming(o, 1)[0];
      return { date: iso(d), name: o.name, when: fmtDate(d, { weekday: "long", day: "numeric", month: "long" }) + " · " + o.time + " Cairo time", where: o.format, text: o.desc, img: "session-flow-breath.jpg", pos: "50% 8%", page: o.page, cta: "See the Classes", wa: o.wa };
    }).sort(function (x, y) { return x.date < y.date ? -1 : 1; });
    return { today: today, list: list.concat(list.length < 4 ? classes : []) };
  }

  function renderUpcoming() {
    var next = $("[data-next-event]"), el = $("[data-upcoming]");
    if (!next && !el) return;
    var n = nextEvents(), list = n.list;
    if (next && list[0]) {
      var e = list[0], days = Math.round((Date.parse(e.date) - Date.parse(n.today)) / 864e5);
      var left = days === 0 ? "Today" : days === 1 ? "Tomorrow" : "In " + days + " days";
      next.innerHTML = '<div class="wrap"><div class="next-event"><a class="next-event-photo" href="' + e.page + '" tabindex="-1" aria-hidden="true"><img src="assets/img/' + e.img + '" alt=""' + (e.pos ? ' style="object-position:' + e.pos + '"' : "") + '></a>' +
        '<div class="next-event-body"><span class="eyebrow">Next at ŪSET · ' + left + "</span><h2>" + esc(e.name) + '</h2><p class="next-event-when"><strong>' + esc(e.when) + "</strong><br>" + esc(e.where) + "</p><p>" + esc(e.text) + "</p>" +
        '<div class="btn-row"><a class="btn btn-primary" href="' + e.page + '">' + e.cta + '</a><a class="btn btn-secondary" href="' + waLink(e.wa) + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></div></div>';
      next.hidden = false;
      list = list.slice(1);
    }
    if (!el) return;
    el.innerHTML = list.slice(0, 3).map(function (x) {
      var d = parseISO(x.date);
      return '<article class="card event-card reveal"><div class="event-date"><div class="m">' + d.toLocaleDateString("en-GB", { month: "short" }) + '</div><div class="d">' + d.getDate() + '</div><div class="y">' + d.getFullYear() + "</div></div>" +
        '<div><h3>' + esc(x.name) + '</h3><div class="event-meta">' + esc(x.when) + " · " + esc(x.where) + "</div><p>" + esc(x.text) + '</p><a class="btn-link arrow" href="' + x.page + '">View Details </a></div></article>';
    }).join("");
  }

  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function initSubnav() {
    var nav = $(".subnav");
    if (!nav || !("IntersectionObserver" in window)) return;
    var links = $$("a", nav);
    var map = {};
    links.forEach(function (a) { var id = a.getAttribute("href").split("#")[1]; var s = document.getElementById(id); if (s) map[id] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("current"); });
          var a = map[en.target.id]; if (a) { a.classList.add("current"); var ul = a.closest("ul"), r = a.getBoundingClientRect(), u = ul.getBoundingClientRect(); if (r.left < u.left) ul.scrollLeft -= u.left - r.left; else if (r.right > u.right) ul.scrollLeft += r.right - u.right; }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  function initWhatsAppLinks() {
    $$("[data-wa]").forEach(function (a) {
      var link = waLink(a.dataset.wa);
      if (link) { a.href = link; a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = "contact.html"; }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildFooter();
    bag.badge();
    renderUpcoming();
    initForms();
    initWhatsAppLinks();
    initSubnav();
    initReveal();
    if (document.body.dataset.page && window.USET_PAGE) window.USET_PAGE();
  });

  window.USET = {
    CONFIG: CONFIG, OFFERINGS: OFFERINGS, FULL: FULL, CATEGORIES: CATEGORIES, PRODUCTS: PRODUCTS, ARTICLES: ARTICLES,
    $: $, $$: $$, esc: esc, money: money, store: store, send: send, sendFailed: sendFailed, ref: ref, toast: toast,
    waLink: waLink, fmtDate: fmtDate, iso: iso, parseISO: parseISO, upcoming: upcoming, bag: bag,
    validate: validate, formData: formData, initForms: initForms, successBox: successBox
  };
})();
