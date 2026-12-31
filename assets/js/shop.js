/* ŪSET Essence — product list, product page, bag, checkout, order confirmation. */
(function () {
  "use strict";
  var U = window.USET, $ = U.$, esc = U.esc, tbc = U.tbc;
  var BOTTLE = '<svg viewBox="0 0 60 110" fill="none" stroke="#5a3e26" stroke-width="1.6" aria-hidden="true"><rect x="22" y="4" width="16" height="16" rx="3"/><path d="M24 20v8c-8 4-14 10-14 20v48a10 10 0 0 0 10 10h20a10 10 0 0 0 10-10V48c0-10-6-16-14-20v-8"/><path d="M10 62h40M10 86h40" opacity=".5"/></svg>';

  function product(id) { return U.PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function pname(p) { return p.name ? esc(p.name) : tbc("Blend name"); }
  function pprice(p) { return p.price == null ? tbc("Price") : esc(U.money(p.price)); }

  function renderList(el) {
    el.innerHTML = U.PRODUCTS.map(function (p) {
      return '<article class="card product-card lift">' +
        '<a href="essence.html?blend=' + encodeURIComponent(p.id) + '#blend" class="product-visual" aria-label="View blend">' + BOTTLE + "</a>" +
        '<div class="product-body"><h3>' + pname(p) + '</h3><p class="muted">' + (p.notes ? esc(p.notes) : tbc("Verified notes")) + '</p>' +
        '<div class="card-foot" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="price">' + pprice(p) + '</span>' +
        '<button class="btn btn-secondary" data-add="' + esc(p.id) + '">Add to Bag</button></div></div></article>';
    }).join("");
  }

  function renderDetail(el, p) {
    el.innerHTML =
      '<div class="split top">' +
        '<div class="product-visual" style="border-radius:18px">' + BOTTLE + "</div>" +
        "<div>" +
          '<span class="eyebrow">ŪSET Essence</span><h2>' + pname(p) + "</h2>" +
          '<p class="lead">' + (p.description ? esc(p.description) : tbc("Describe what someone will smell first and how the scent develops. Use the actual blend and ingredients.")) + "</p>" +
          '<ul class="details">' +
            "<li><strong>Scent notes</strong><span>" + (p.notes ? esc(p.notes) : tbc("Verified notes")) + "</span></li>" +
            "<li><strong>Ingredients &amp; size</strong><span>" + (p.ingredients ? esc(p.ingredients) : tbc("Full ingredient list")) + " · " + (p.size ? esc(p.size) : tbc("Volume")) + "</span></li>" +
            "<li><strong>How to use</strong><span>" + (p.howTo ? esc(p.howTo) : tbc("Product-specific directions and precautions")) + "</span></li>" +
            "<li><strong>Price &amp; delivery</strong><span>" + pprice(p) + " · " + tbc("Available destinations and delivery estimate") + "</span></li>" +
          "</ul>" +
          '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">' +
            '<div class="qty" data-qty><button type="button" aria-label="Decrease quantity" data-step="-1">−</button><span aria-live="polite">1</span><button type="button" aria-label="Increase quantity" data-step="1">+</button></div>' +
            '<button class="btn btn-primary" data-add="' + esc(p.id) + '" data-use-qty>Add to Bag</button>' +
          "</div>" +
        "</div>" +
      "</div>";
    var q = $("[data-qty]", el), n = 1;
    q.addEventListener("click", function (e) {
      var s = e.target.dataset.step; if (!s) return;
      n = Math.max(1, Math.min(20, n + Number(s))); $("span", q).textContent = n;
    });
    $("[data-use-qty]", el).dataset.qtyFrom = "detail";
    el._qty = function () { return n; };
  }

  function bindAdd(root) {
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-add]"); if (!b) return;
      var detail = b.dataset.qtyFrom ? b.closest("#blend .wrap") : null;
      U.bag.add(b.dataset.add, detail && detail._qty ? detail._qty() : 1);
      U.toast("Added to your bag.");
    });
  }

  /* ---------------- bag page ---------------- */
  function totals(items) {
    var unknown = false, sum = 0;
    items.forEach(function (i) { var p = product(i.id); if (!p || p.price == null) unknown = true; else sum += p.price * i.qty; });
    return { unknown: unknown, sum: sum };
  }

  function renderBag() {
    var wrap = $("#bag-view"), items = U.bag.items();
    if (!items.length) {
      wrap.innerHTML = '<div class="panel center"><h3>Your bag is empty</h3><p class="muted">Explore each blend through its ingredients, scent notes and intended use.</p><a class="btn btn-primary" href="essence.html">Explore the Blends</a></div>';
      $("#checkout-view").classList.add("hidden");
      return;
    }
    var t = totals(items);
    wrap.innerHTML = '<div class="panel"><h2 style="font-size:2rem">Your Bag</h2><p class="muted">Review your blends, quantities and delivery details.</p>' +
      items.map(function (i) {
        var p = product(i.id) || { id: i.id };
        return '<div class="bag-line"><div class="thumb"></div><div><strong style="font-family:var(--serif);font-size:1.3rem;font-weight:500">' + pname(p) + '</strong><div class="muted" style="font-size:.9rem">' + pprice(p) + ' each</div><button class="remove" data-remove="' + esc(i.id) + '">Remove</button></div>' +
          '<div class="qty"><button type="button" aria-label="Decrease quantity" data-dec="' + esc(i.id) + '">−</button><span>' + i.qty + '</span><button type="button" aria-label="Increase quantity" data-inc="' + esc(i.id) + '">+</button></div></div>';
      }).join("") +
      '<div class="summary"><div><span class="k">Subtotal</span><span class="v">' + (t.unknown ? tbc("Price") : esc(U.money(t.sum))) + '</span></div><div><span class="k">Delivery</span><span class="v">Calculated at checkout</span></div></div>' +
      '<button class="btn btn-primary" id="to-checkout">Continue to Checkout</button></div>';
  }

  function initBagPage() {
    var wrap = $("#bag-view");
    renderBag();
    wrap.addEventListener("click", function (e) {
      var t = e.target, items = U.bag.items();
      var find = function (id) { return items.filter(function (i) { return i.id === id; })[0]; };
      if (t.dataset.remove) U.bag.setQty(t.dataset.remove, 0);
      else if (t.dataset.inc) U.bag.setQty(t.dataset.inc, find(t.dataset.inc).qty + 1);
      else if (t.dataset.dec) U.bag.setQty(t.dataset.dec, find(t.dataset.dec).qty - 1);
      else if (t.id === "to-checkout") {
        $("#checkout-view").classList.remove("hidden");
        $("#checkout-view").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      } else return;
      renderBag();
    });

    var form = $("#checkout-form");
    var country = $('[name="country"]', form);
    var ship = $("#shipping-options");
    function showShipping() {
      ship.innerHTML = country.value
        ? '<p class="muted" style="margin:0">Shipping to <strong>' + esc(country.value) + "</strong>: " + tbc("Available shipping options, delivery charge and estimate") + "</p>"
        : '<p class="muted" style="margin:0">Enter your delivery address to see available shipping options and your full order total.</p>';
    }
    country.addEventListener("change", showShipping); showShipping();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!U.validate(form)) return;
      var items = U.bag.items(); if (!items.length) return;
      var data = U.formData(form), t = totals(items);
      var order = {
        number: U.ref("ESS"), at: new Date().toISOString(), customer: data,
        items: items.map(function (i) { var p = product(i.id) || {}; return { id: i.id, name: p.name || "[Blend name]", qty: i.qty, price: p.price == null ? null : p.price }; }),
        subtotal: t.unknown ? null : t.sum, paymentStatus: "Awaiting payment", delivery: null
      };
      var btn = $('[type="submit"]', form); btn.disabled = true; btn.textContent = "Placing order…";
      U.send("order", order).then(function () {
        var orders = U.store.get("orders", []); orders.unshift(order); U.store.set("orders", orders);
        var profile = U.store.get("profile", {}); profile.name = profile.name || data.name; profile.email = data.email; U.store.set("profile", profile);
        U.bag.clear();
        $("#bag-view").classList.add("hidden");
        $("#checkout-view").classList.add("hidden");
        var c = $("#order-confirmation");
        c.innerHTML = '<div class="panel"><span class="status awaiting">' + esc(order.paymentStatus) + '</span><h2 style="margin-top:1rem">Order received</h2>' +
          "<p class=\"lead\">Your order number is <strong>" + esc(order.number) + "</strong>. We’ve sent your order details to <strong>" + esc(data.email) + "</strong>.</p>" +
          '<div class="summary"><div><span class="k">Payment status</span><span class="v">' + esc(order.paymentStatus) + '</span></div><div><span class="k">Delivery estimate</span><span class="v">' + tbc("Delivery estimate") + '</span></div><div><span class="k">Total</span><span class="v">' + (order.subtotal == null ? tbc("Order total") : esc(U.money(order.subtotal))) + "</span></div></div>" +
          '<a class="btn btn-primary" href="account.html#orders">View My Order</a></div>';
        c.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  window.USET_PAGE = function () {
    var page = document.body.dataset.page;
    if (page === "essence") {
      var list = $("#blend-list"); renderList(list); bindAdd(document.body);
      var id = new URLSearchParams(location.search).get("blend");
      var p = id && product(id);
      if (p) { var d = $("#blend"); d.classList.remove("hidden"); renderDetail($(".wrap", d), p); }
    }
    if (page === "bag") initBagPage();
  };
})();
