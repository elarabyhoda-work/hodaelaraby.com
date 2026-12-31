/* ŪSET — My Account: bookings & payment status, programs, course access, payments, orders. */
(function () {
  "use strict";
  var U = window.USET, $ = U.$, esc = U.esc;

  var STATUS = {
    requested: { cls: "requested", label: "Request received" },
    verifying: { cls: "verifying", label: "Payment awaiting verification" },
    confirmed: { cls: "confirmed", label: "Confirmed" },
    change: { cls: "awaiting", label: "Change requested" },
    cancelled: { cls: "cancel", label: "Cancelled" }
  };

  function when(b) {
    if (b.dateLabel) return b.dateLabel;
    if (!b.date) return "Date to be confirmed";
    return U.fmtDate(U.parseISO(b.date)) + (b.time ? " · " + b.time + (/Cairo/.test(b.time) ? "" : " Cairo time") : "");
  }

  function bookingCard(b, highlight) {
    var s = STATUS[b.status] || STATUS.requested;
    var h = '<article class="panel" id="b-' + esc(b.ref) + '"' + (highlight ? ' style="box-shadow:0 0 0 2px var(--clay)"' : "") + ">" +
      '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><span class="status ' + s.cls + '">' + s.label + '</span><span class="muted" style="font-size:.85rem">Ref. ' + esc(b.ref) + "</span></div>" +
      '<h3 style="margin-top:1rem">' + esc(b.offering) + "</h3>" +
      '<p class="muted">' + esc(when(b)) + (b.format ? " · " + esc(b.format) : "") + "</p>";

    if (b.status === "confirmed") {
      h += "<p>Your place is confirmed for <strong>" + esc(b.offering) + "</strong> on <strong>" + esc(when(b)) + "</strong>. We’ll send your venue directions or joining link and what to bring.</p>";
    } else if (b.status === "verifying") {
      h += "<p>Your receipt has been received. Your payment is awaiting verification.</p>" +
        '<div class="summary"><div><span class="k">Receipt</span><span class="v">' + esc(b.receipt || "Uploaded") + '</span></div><div><span class="k">Uploaded</span><span class="v">' + esc(new Date(b.receiptAt).toLocaleString("en-GB")) + "</span></div></div>";
    } else if (b.status === "requested") {
      h += "<p>We’ve received your request. You’ll receive an update when the time and venue have been checked.</p>";
      if (b.fee && U.CONFIG.paymentDetails) {
        h += '<details class="acc" style="border-top:1px solid var(--line)"><summary style="font-size:1.25rem">Payment instructions</summary><div class="acc-body">' +
          "<p>Your amount due is <strong>" + esc(U.money(b.fee)) + "</strong>. Follow the payment instructions below and include <strong>" + esc(b.ref) + "</strong> so we can match your payment to your booking.</p>" +
          '<div class="notice">' + esc(U.CONFIG.paymentDetails) + "</div>" +
          '<form class="form" data-receipt="' + esc(b.ref) + '" novalidate><div class="field"><label for="r-' + esc(b.ref) + '">Transfer receipt (image or PDF)</label><input id="r-' + esc(b.ref) + '" type="file" name="receipt" accept="image/*,.pdf" required><span class="error">Please choose your receipt file.</span></div>' +
          '<button class="btn btn-primary" type="submit">Upload Transfer Receipt</button></form></div></details>';
      }
    }

    if (b.changeRequest) h += '<div class="notice"><strong>Change requested:</strong> ' + esc(b.changeRequest) + "</div>";

    h += '<details class="acc"><summary style="font-size:1.25rem">Manage this booking</summary><div class="acc-body">' +
      '<p>Review your booking, check the applicable <a href="policies.html#booking">policy</a> or request a change.</p>' +
      '<form class="form" data-change="' + esc(b.ref) + '" novalidate><div class="field"><label for="c-' + esc(b.ref) + '">What would you like to change?</label><textarea id="c-' + esc(b.ref) + '" name="change" rows="3" required></textarea><span class="error">Please describe the change you need.</span></div>' +
      '<button class="btn btn-secondary" type="submit">Request a Change</button></form></div></details>';
    return h + "</article>";
  }

  function render() {
    var bookings = U.store.get("bookings", []), orders = U.store.get("orders", []), profile = U.store.get("profile", {});
    var first = profile.name ? profile.name.split(" ")[0] : null;
    var focus = new URLSearchParams(location.search).get("ref");

    $("#welcome").innerHTML = first ? "Welcome back, " + esc(first) + "." : "Welcome.";
    $("#welcome-sub").textContent = bookings.length || orders.length
      ? "Here’s your next booking, followed by your active programs, course access, payments and orders."
      : "Your bookings, programs, course access, payments and orders will appear here once you make a booking or place an order on this device.";

    // next booking
    var today = U.iso(new Date());
    var upcoming = bookings.filter(function (b) { return b.status !== "cancelled" && (!b.date || b.date >= today); })
      .sort(function (a, b) { return (a.date || "9999").localeCompare(b.date || "9999"); });
    var next = upcoming[0];
    $("#next-booking").innerHTML = next
      ? '<div class="card clay"><span class="eyebrow">Your next booking</span><h3>' + esc(next.offering) + '</h3><p class="mb-0">' + esc(when(next)) + '</p><div class="card-foot"><a class="btn btn-primary" href="#b-' + esc(next.ref) + '">View My Next Booking</a></div></div>'
      : '<div class="card"><h3>No bookings yet</h3><p>Choose a private session, group class, women’s gathering or retreat.</p><div class="card-foot"><a class="btn btn-primary" href="book.html">Book Now</a></div></div>';

    $("#bookings-list").innerHTML = bookings.length
      ? bookings.map(function (b) { return bookingCard(b, b.ref === focus); }).join("")
      : '<p class="muted">You haven’t made any booking requests on this device yet.</p>';

    var programs = bookings.filter(function (b) { return (b.cat === "women" || b.cat === "class") && b.status !== "cancelled"; });
    $("#programs-list").innerHTML = programs.length
      ? '<ul class="details">' + programs.map(function (b) { return "<li><strong>" + esc(b.offering) + "</strong><span>" + esc(when(b)) + "</span></li>"; }).join("") + "</ul>"
      : '<p class="muted">No active programs. <a href="programs.html">Explore Programs</a>.</p>';

    var pays = bookings.filter(function (b) { return b.receipt; });
    $("#payments-list").innerHTML = pays.length
      ? '<ul class="details">' + pays.map(function (b) { return "<li><strong>" + esc(b.ref) + "</strong><span>" + esc(b.offering) + " · " + (b.status === "confirmed" ? "Verified" : "Awaiting verification") + "</span></li>"; }).join("") + "</ul>"
      : '<p class="muted">No payments yet.</p>';

    $("#orders-list").innerHTML = orders.length
      ? orders.map(function (o) {
          return '<div class="panel"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><span class="status awaiting">' + esc(o.paymentStatus) + '</span><span class="muted" style="font-size:.85rem">' + esc(new Date(o.at).toLocaleDateString("en-GB")) + "</span></div>" +
            '<h3 style="margin-top:1rem">Order ' + esc(o.number) + "</h3>" +
            '<ul class="details">' + o.items.map(function (i) { return "<li><strong>" + (i.name === "[Blend name]" ? "ŪSET Essence blend" : esc(i.name)) + "</strong><span>× " + i.qty + "</span></li>"; }).join("") +
            "<li><strong>Delivery</strong><span>" + esc(o.customer.city + ", " + o.customer.country) + "</span></li></ul></div>";
        }).join("")
      : '<p class="muted">No orders yet.<span data-todo> <a href="essence.html">Explore ŪSET Essence</a>.</span></p>';

    if (focus) { var el = document.getElementById("b-" + focus); if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200); }
  }

  function update(ref, patch) {
    var list = U.store.get("bookings", []);
    list.forEach(function (b) { if (b.ref === ref) Object.assign(b, patch); });
    U.store.set("bookings", list);
  }

  window.USET_PAGE = function () {
    render();
    document.addEventListener("submit", function (e) {
      var f = e.target;
      if (f.dataset.receipt) {
        e.preventDefault(); if (!U.validate(f)) return;
        var file = f.querySelector("input[type=file]").files[0];
        var btn = f.querySelector('[type="submit"]'), label = btn.textContent; btn.disabled = true; btn.textContent = "Sending…";
        U.send("payment-receipt", { ref: f.dataset.receipt, name: U.store.get("profile", {}).name, email: U.store.get("profile", {}).email, file: file.name }, [file]).then(function () {
          update(f.dataset.receipt, { status: "verifying", receipt: file.name, receiptAt: new Date().toISOString() });
          render(); U.toast("Receipt received — awaiting verification.");
        }, function (err) { U.sendFailed(btn, label, err); });
      } else if (f.dataset.change) {
        e.preventDefault(); if (!U.validate(f)) return;
        var text = f.querySelector("textarea").value.trim();
        var btn = f.querySelector('[type="submit"]'), label = btn.textContent; btn.disabled = true; btn.textContent = "Sending…";
        U.send("change-request", { ref: f.dataset.change, name: U.store.get("profile", {}).name, email: U.store.get("profile", {}).email, change: text }).then(function () {
          update(f.dataset.change, { changeRequest: text });
          render(); U.toast("Your change request has been sent.");
        }, function (err) { U.sendFailed(btn, label, err); });
      }
    });
  };
})();
