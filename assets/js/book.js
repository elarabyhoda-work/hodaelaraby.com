/* ŪSET — Book Now flow: choose → time → review → request received (or waitlist / interest). */
(function () {
  "use strict";
  var U = window.USET, $ = U.$, $$ = U.$$, esc = U.esc, LATER = "We’ll confirm this with you";
  var state = { cat: null, offering: null, date: null, time: null, format: null };
  var TIMES = ["10:00 am", "12:00 pm", "2:00 pm", "4:00 pm", "6:00 pm"];

  function off(id) { return U.OFFERINGS.filter(function (o) { return o.id === id; })[0]; }
  function feeText(o) { return o.fee == null ? LATER : esc(U.money(o.fee)); }
  function formats(o) {
    if (o.id === "somaset") return ["In person", "Online"];
    if (o.format) return [o.format];
    return ["In person", "Online"];
  }

  function setStep(n, noScroll) {
    $$(".steps li").forEach(function (li, i) { li.className = i < n - 1 ? "done" : (i === n - 1 ? "now" : ""); });
    $$("[data-step]").forEach(function (p) { p.classList.toggle("hidden", Number(p.dataset.step) !== n); });
    var top = $(".steps"); if (top && !noScroll)window.scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + window.scrollY - 110), behavior: "smooth" });
  }

  /* -------- step 1 -------- */
  function renderCats() {
    $("#cats").innerHTML = U.CATEGORIES.map(function (c) {
      return '<div class="option"><input type="radio" name="cat" id="cat-' + c.id + '" value="' + c.id + '"' + (state.cat === c.id ? " checked" : "") + '><label for="cat-' + c.id + '"><strong>' + esc(c.name) + "</strong><span>" + esc(c.desc) + "</span></label></div>";
    }).join("");
  }
  function renderOfferings() {
    var box = $("#offerings-wrap");
    if (!state.cat) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    $("#offerings").innerHTML = U.OFFERINGS.filter(function (o) { return o.cat === state.cat; }).map(function (o) {
      var meta = [o.duration, o.dateLabel, o.mode === "interest" ? "Register interest" : null].filter(Boolean).join(" · ");
      return '<div class="option"><input type="radio" name="offering" id="off-' + o.id + '" value="' + o.id + '"' + (state.offering === o.id ? " checked" : "") + '><label for="off-' + o.id + '"><strong>' + esc(o.name) + "</strong><span>" + esc(o.desc) + (meta ? "<br><em>" + esc(meta) + "</em>" : "") + "</span></label></div>";
    }).join("");
  }

  /* -------- step 2 -------- */
  function renderTime() {
    var o = off(state.offering), el = $("#time-body");
    $("#time-title").textContent = o.name;
    var isFull = U.FULL.indexOf(o.id) !== -1;
    var wa = o.wa && U.waLink(o.wa);
    $("#to-review").classList.toggle("hidden", isFull || o.mode === "interest" || !!o.bookingUrl || !!wa);

    if (isFull) { el.innerHTML = waitlistHTML(o); U.initForms(); return; }
    if (o.bookingUrl) {
      el.innerHTML = '<p>See the available times and book directly in Hoda’s calendar. It opens in a new tab.</p><a class="btn btn-primary" href="' + esc(o.bookingUrl) + '" target="_blank" rel="noopener">Choose a Time</a>';
      return;
    }
    if (wa) {
      var when = [o.dateLabel, o.time ? o.time + " Cairo time" : null, o.cat === "class" ? o.format : null, o.cat === "class" ? U.money(o.fee) + " drop-in" : null].filter(Boolean).join(" · ");
      el.innerHTML = (when ? "<p><strong>" + esc(when) + "</strong></p>" : "") + '<p>Send us a message on WhatsApp and we’ll reply with the details and confirm your place.</p><a class="btn btn-primary" href="' + esc(wa) + '" target="_blank" rel="noopener">Message ŪSET on WhatsApp</a>';
      return;
    }
    if (o.mode === "interest") { el.innerHTML = interestHTML(o); U.initForms(); return; }

    var html = "";
    var fmts = formats(o);
    if (o.cat === "private") {
      if (!state.format) state.format = fmts[0];
      html += '<h3 style="font-size:1.3rem">Format</h3><div class="options" style="margin-bottom:28px">' + fmts.map(function (f, i) {
        return '<div class="option"><input type="radio" name="format" id="fmt-' + i + '" value="' + esc(f) + '"' + (state.format === f ? " checked" : "") + '><label for="fmt-' + i + '"><strong>' + esc(f) + "</strong><span>" + (f === "Online" ? "Times shown in Cairo time (" + esc(Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone") + " is your local zone)" : "Venue confirmed with you") + "</span></label></div>";
      }).join("") + "</div>";
    }

    var dates;
    if (o.mode === "request") {
      dates = []; var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 2);
      while (dates.length < 18) { if (d.getDay() !== 5) dates.push(new Date(d)); d.setDate(d.getDate() + 1); }
    } else dates = U.upcoming(o, 6);

    if (!dates.length) { $("#to-review").classList.add("hidden"); el.innerHTML = html + '<p class="muted">There are no upcoming dates listed right now.</p>' + interestHTML(o); U.initForms(); return; }

    html += '<h3 style="font-size:1.3rem">' + (o.mode === "request" ? "Preferred date" : "Choose a date") + '</h3><div class="slots" style="margin-bottom:28px">' + dates.map(function (dt) {
      var v = U.iso(dt);
      var label = o.mode === "fixed" ? o.dateLabel : dt.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
      return '<div class="option"><input type="radio" name="date" id="d-' + v + '" value="' + v + '"' + (state.date === v ? " checked" : "") + '><label for="d-' + v + '"><strong>' + esc(label) + "</strong></label></div>";
    }).join("") + "</div>";

    if (o.mode === "request") {
      html += '<h3 style="font-size:1.3rem">Preferred time <span class="muted" style="font-family:var(--sans);font-size:.85rem">(Cairo time)</span></h3><div class="slots">' + TIMES.map(function (t, i) {
        return '<div class="option"><input type="radio" name="time" id="t-' + i + '" value="' + t + '"' + (state.time === t ? " checked" : "") + '><label for="t-' + i + '"><strong>' + t + "</strong></label></div>";
      }).join("") + '</div><p class="muted" style="font-size:.9rem;margin-top:14px">This is a request. You’ll receive an update when the time and venue have been checked.</p>';
    } else {
      state.time = o.time ? o.time + " Cairo time" : null;
      html += '<ul class="details"><li><strong>Time</strong><span>' + (o.time ? esc(o.time) + " Cairo time" : esc(o.duration || "")) + "</span></li><li><strong>Where</strong><span>" + (o.format ? esc(o.format) : LATER) + "</span></li></ul>";
    }
    el.innerHTML = html;
    if (o.mode === "fixed" && dates.length === 1 && !state.date) { state.date = U.iso(dates[0]); $("#d-" + state.date).checked = true; }
  }

  function interestHTML(o) {
    return '<p>' + (o.id === "sacred-lounge"
      ? "Each Sacred Lounge gathering has its own invitation. Leave your details and we’ll save you a place and send the theme, date and venue for the next evening."
      : "Dates for this offering haven’t been confirmed yet. Leave your details and we’ll contact you when registration opens.") + "</p>" +
      '<form class="form" data-form="interest-' + o.id + '" data-success-title="' + (o.id === "sacred-lounge" ? "Your place is noted." : "We’ll be in touch.") + '" data-success="We’ll write to you with the details for ' + esc(o.name) + '.">' +
      '<input type="hidden" name="offering" value="' + esc(o.name) + '"><label class="hp">Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>' +
      '<div class="form-row"><div class="field"><label for="i-name">Name</label><input id="i-name" name="name" type="text" required autocomplete="name"><span class="error">Please enter your name.</span></div>' +
      '<div class="field"><label for="i-email">Email</label><input id="i-email" name="email" type="email" required autocomplete="email"><span class="error">Please enter a valid email.</span></div></div>' +
      '<div class="field"><label for="i-wa">WhatsApp number (optional)</label><input id="i-wa" name="whatsapp" type="tel" autocomplete="tel"></div>' +
      '<div class="field"><label for="i-msg">Message (optional)</label><textarea id="i-msg" name="message" rows="3"></textarea></div>' +
      '<button class="btn btn-primary" type="submit">' + (o.id === "sacred-lounge" ? "Reserve My Place" : "Tell Me When Registration Opens") + "</button></form>";
  }

  function waitlistHTML(o) {
    return '<span class="status waitlist">Full</span><h3 style="margin-top:1rem">Waitlist</h3><p>This gathering is currently full. Leave your details and we’ll contact you if a place becomes available.</p>' +
      '<form class="form" data-form="waitlist" data-success-title="You’re on the waitlist." data-success="We’ll contact you if a place becomes available for ' + esc(o.name) + '.">' +
      '<input type="hidden" name="offering" value="' + esc(o.name) + '"><label class="hp">Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>' +
      '<div class="form-row"><div class="field"><label for="w-name">Name</label><input id="w-name" name="name" type="text" required autocomplete="name"><span class="error">Please enter your name.</span></div>' +
      '<div class="field"><label for="w-email">Email</label><input id="w-email" name="email" type="email" required autocomplete="email"><span class="error">Please enter a valid email.</span></div></div>' +
      '<div class="field"><label for="w-wa">WhatsApp number (optional)</label><input id="w-wa" name="whatsapp" type="tel" autocomplete="tel"></div>' +
      '<div class="field"><label for="w-msg">Message (optional)</label><textarea id="w-msg" name="message" rows="3"></textarea></div>' +
      '<button class="btn btn-primary" type="submit">Join the Waitlist</button></form>';
  }

  /* -------- step 3 -------- */
  function renderReview() {
    var o = off(state.offering), d = state.date ? U.parseISO(state.date) : null;
    var dateText = o.mode === "fixed" ? o.dateLabel : (d ? U.fmtDate(d) : "");
    var timeText = state.time ? (o.mode === "request" ? state.time + " Cairo time" : state.time) : "";
    var where = state.format === "Online" ? "Online — joining link sent on confirmation" : (o.format && o.format !== "In person" ? esc(o.format) : LATER);
    $("#review-intro").innerHTML = "You’re requesting <strong>" + esc(o.name) + "</strong> on <strong>" + esc(dateText) + "</strong>" + (timeText ? " at <strong>" + esc(timeText) + "</strong>" : "") + ". Review the location, fee and cancellation terms before continuing.";
    $("#review-summary").innerHTML =
      "<div><dt>Offering</dt><dd>" + esc(o.name) + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + esc(dateText) + "</dd></div>" +
      (timeText ? "<div><dt>Time</dt><dd>" + esc(timeText) + "</dd></div>" : "") +
      (state.format ? "<div><dt>Format</dt><dd>" + esc(state.format) + "</dd></div>" : "") +
      "<div><dt>Location</dt><dd>" + where + "</dd></div>" +
      "<div><dt>Fee</dt><dd>" + feeText(o) + "</dd></div>" +
      '<div><dt>Cancellation</dt><dd><a href="policies.html#booking" target="_blank">Booking &amp; Cancellation terms</a></dd></div>';
    var p = U.store.get("profile", {});
    var f = $("#review-form");
    ["name", "email", "whatsapp"].forEach(function (k) { var i = $('[name="' + k + '"]', f); if (p[k] && !i.value) i.value = p[k]; });
  }

  /* -------- submit -------- */
  function submit(e) {
    e.preventDefault();
    var f = e.target;
    if (!U.validate(f)) return;
    var data = U.formData(f), o = off(state.offering);
    var booking = {
      ref: U.ref(), offeringId: o.id, offering: o.name, cat: o.cat, date: state.date, dateLabel: o.mode === "fixed" ? o.dateLabel : null,
      time: state.time, format: state.format, fee: o.fee, status: "requested", createdAt: new Date().toISOString(),
      name: data.name, email: data.email, whatsapp: data.whatsapp, notes: data.notes
    };
    var btn = $('[type="submit"]', f); btn.disabled = true; btn.textContent = "Submitting…";
    U.send("booking-request", booking).then(function () {
      var list = U.store.get("bookings", []); list.unshift(booking); U.store.set("bookings", list);
      U.store.set("profile", { name: data.name, email: data.email, whatsapp: data.whatsapp });
      $("#received-text").innerHTML = "We’ve received your request for <strong>" + esc(o.name) + "</strong>. You’ll receive an update when the time and venue have been checked.";
      $("#received-ref").textContent = booking.ref;
      $("#view-request").href = "account.html?ref=" + encodeURIComponent(booking.ref) + "#bookings";
      setStep(4);
      btn.disabled = false; btn.textContent = "Submit Booking Request";
    }, function (err) { U.sendFailed(btn, "Submit Booking Request", err); });
  }

  window.USET_PAGE = function () {
    var q = new URLSearchParams(location.search);
    var preset = q.get("offering") && off(q.get("offering"));
    if (preset) { state.cat = preset.cat; state.offering = preset.id; }
    else if (q.get("cat")) state.cat = q.get("cat");
    renderCats(); renderOfferings();

    $("#cats").addEventListener("change", function (e) { state.cat = e.target.value; state.offering = null; renderOfferings(); });
    $("#offerings").addEventListener("change", function (e) { state.offering = e.target.value; state.date = null; state.time = null; state.format = null; });
    $("#to-time").addEventListener("click", function () {
      var err = $("#step1-error");
      if (!state.offering) { err.classList.remove("hidden"); return; }
      err.classList.add("hidden"); renderTime(); setStep(2);
    });
    $("#time-body").addEventListener("change", function (e) {
      if (e.target.name === "date") state.date = e.target.value;
      if (e.target.name === "time") state.time = e.target.value;
      if (e.target.name === "format") state.format = e.target.value;
    });
    $("#to-review").addEventListener("click", function () {
      var o = off(state.offering), err = $("#step2-error");
      var ok = state.date && (o.mode !== "request" || state.time);
      if (!ok) { err.classList.remove("hidden"); return; }
      err.classList.add("hidden"); renderReview(); setStep(3);
    });
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function () { setStep(Number(b.dataset.back)); }); });
    $("#review-form").addEventListener("submit", submit);

    if (preset) { renderTime(); setStep(2, true); } else setStep(1, true);
  };
})();
