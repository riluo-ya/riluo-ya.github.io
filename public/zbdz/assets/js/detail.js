/* 商品详情弹窗 · 规格 / 选配 / 图片 / 价格
 * 点击列表卡片后按需加载 data/details/{id}.json，渲染接近柔造官网的选择体验。
 * 依赖页面里 window.CatalogData（由 app.js 暴露商品基础数据）。
 */
(function () {
  "use strict";

  var overlay = document.getElementById("detailOverlay");
  var body = document.getElementById("detailBody");
  var closeBtn = document.getElementById("detailClose");
  var currentId = null;
  var detail = null;      // 当前商品详情
  var selection = [];     // 每个规格维度选中的 val_id
  var selectedAcc = {};   // 选中的配件 {accId: {name, price?}}
  var qty = 1;
  var mainImgIndex = 0;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function yuan(v) {
    if (v == null || v === "") return null;
    var n = Number(v);
    return isNaN(n) ? null : (n / 100).toFixed(2);
  }

  /* 由选中的规格组合找到对应 SKU 的价格（分）。
     匹配规则：SKU.attributes 的 val_id 集合与 selection 完全一致。 */
  function findSkuPrice() {
    if (!detail || !detail.skus || !detail.skus.length) return null;
    // 若所有维度都已选（或没有维度），精确匹配
    var need = selection.filter(function (x) { return x != null; });
    for (var i = 0; i < detail.skus.length; i++) {
      var v = detail.skus[i].v || [];
      if (v.length !== need.length) continue;
      var ok = true;
      for (var j = 0; j < v.length; j++) {
        if (need.indexOf(v[j]) === -1) { ok = false; break; }
      }
      if (ok) return detail.skus[i].p;
    }
    return null;
  }

  /* 判断某个规格值在当前已选条件下是否可选（存在包含该值的 SKU）。*/
  function isValueAvailable(attrIdx, valId) {
    if (!detail || !detail.skus || !detail.skus.length) return true;
    var others = [];
    for (var a = 0; a < selection.length; a++) {
      if (a !== attrIdx && selection[a] != null) others.push(selection[a]);
    }
    for (var i = 0; i < detail.skus.length; i++) {
      var v = detail.skus[i].v || [];
      if (v.indexOf(valId) === -1) continue;
      var ok = true;
      for (var k = 0; k < others.length; k++) {
        if (v.indexOf(others[k]) === -1) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  /* 当前维度可选的最低价（用于选项角标） */
  function valueMinPrice(attrIdx, valId) {
    if (!detail || !detail.skus || !detail.skus.length) return null;
    var others = [];
    for (var a = 0; a < selection.length; a++) {
      if (a !== attrIdx && selection[a] != null) others.push(selection[a]);
    }
    var best = null;
    for (var i = 0; i < detail.skus.length; i++) {
      var s = detail.skus[i], v = s.v || [];
      if (v.indexOf(valId) === -1) continue;
      var ok = true;
      for (var k = 0; k < others.length; k++) {
        if (v.indexOf(others[k]) === -1) { ok = false; break; }
      }
      if (ok && (best == null || s.p < best)) best = s.p;
    }
    return best;
  }

  /* 选配加价：柔造配件图里部分带 price 字段（分），没有则视为 0 */
  function accPrice(acc) {
    var p = acc.price;
    if (p == null) return 0;
    var n = Number(p);
    return isNaN(n) ? 0 : n;
  }

  function totalPerUnit() {
    var base = findSkuPrice();
    if (base == null) {
      // 没有 SKU 或还没选全，退回到商品起价
      var p = window.CatalogData && window.CatalogData.byId && window.CatalogData.byId[currentId];
      base = (p && p.price_first != null) ? Math.round(Number(p.price_first) * 100) : 0;
    }
    var extra = 0;
    Object.keys(selectedAcc).forEach(function (k) { extra += accPrice(selectedAcc[k]); });
    return base + extra;
  }

  function renderPrice() {
    var box = body.querySelector(".dv-price-box");
    var total = body.querySelector(".dv-total-price");
    var per = totalPerUnit();
    var perY = yuan(per);
    if (box) {
      box.innerHTML = '<div class="dv-price-label">单价</div>' +
        '<div class="dv-price"><span class="yen">¥</span>' + (perY || "--") +
        '<span class="dv-price-unit">元 / ' + esc(detail.unit || "件") + '</span></div>' +
        '<div class="dv-price-note">价格随规格与选配变化，以下单页为准</div>';
    }
    if (total) {
      var sum = yuan(per * qty);
      total.innerHTML = '<span class="yen">¥</span>' + (sum || "--");
    }
  }

  function renderMainImage() {
    var wrap = body.querySelector(".dv-main-wrap");
    if (!wrap || !detail.banners || !detail.banners.length) return;
    var b = detail.banners[mainImgIndex] || detail.banners[0];
    var url = b.url || b.cover || "";
    var isVideo = b.type === "video" || (!b.url && b.cover);
    wrap.innerHTML = '<img class="dv-main-img" src="' + esc(url) + '" alt="' + esc(b.name || detail.title) + '">' +
      (isVideo ? '<span class="dv-video-tag">视频展示 · 封面</span>' : '');
    Array.prototype.forEach.call(body.querySelectorAll(".dv-thumb"), function (t, i) {
      t.classList.toggle("active", i === mainImgIndex);
    });
  }

  function renderGallery() {
    var left = body.querySelector(".detail-left");
    if (!left) return;
    var banners = detail.banners || [];
    if (!banners.length) {
      left.innerHTML = '<div class="dv-empty-tip">暂无展示图片</div>';
      return;
    }
    var thumbs = banners.map(function (b, i) {
      var img = b.url || b.cover || "";
      var isVideo = b.type === "video" || (!b.url && b.cover);
      return '<button type="button" class="dv-thumb' + (i === 0 ? " active" : "") +
        '" data-idx="' + i + '" title="' + esc(b.name || "") + '">' +
        '<img src="' + esc(img) + '" alt="">' +
        (isVideo ? '<span class="dv-play">▶</span>' : '') + '</button>';
    }).join("");
    left.innerHTML = '<div class="dv-main-wrap"></div><div class="dv-thumbs">' + thumbs + '</div>';
    renderMainImage();
    Array.prototype.forEach.call(left.querySelectorAll(".dv-thumb"), function (t) {
      t.addEventListener("click", function () {
        mainImgIndex = parseInt(t.getAttribute("data-idx"), 10) || 0;
        renderMainImage();
      });
    });
  }

  function renderAttrs() {
    var host = body.querySelector(".dv-attrs-area");
    if (!host) return;
    var attrs = detail.attrs || [];
    if (!attrs.length) {
      host.innerHTML = '<div class="dv-section"><div class="dv-empty-tip">该商品无需选择规格</div></div>';
      return;
    }
    var html = '<div class="dv-section"><div class="dv-section-title"><span class="dv-idx">1</span>选择规格</div>';
    attrs.forEach(function (a, ai) {
      html += '<div class="dv-attr-row"><div class="dv-attr-name">' + esc(a.name) + '</div><div class="dv-options">';
      (a.values || []).forEach(function (v) {
        var sel = selection[ai] === v.id;
        var avail = isValueAvailable(ai, v.id);
        var mp = valueMinPrice(ai, v.id);
        var img = (v.thumb && v.thumb.url) || v.video_cover && v.video_cover.url || "";
        var cls = "dv-opt" + (sel ? " selected" : "") + (avail ? "" : " disabled");
        html += '<button type="button" class="' + cls + '" data-ai="' + ai + '" data-vid="' + v.id + '"' + (avail ? "" : " disabled") + '>' +
          (img ? '<img src="' + esc(img) + '" alt="">' : '') +
          '<span>' + esc(v.name) + '</span>' +
          (mp != null ? '<span class="dv-opt-price">¥' + (mp / 100).toFixed(2) + '</span>' : '') +
          '</button>';
      });
      html += '</div></div>';
    });
    html += '</div>';
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll(".dv-opt:not(.disabled)"), function (btn) {
      btn.addEventListener("click", function () {
        var ai = parseInt(btn.getAttribute("data-ai"), 10);
        var vid = parseInt(btn.getAttribute("data-vid"), 10);
        selection[ai] = (selection[ai] === vid) ? null : vid;
        renderAttrs();
        renderPrice();
      });
    });
  }

  function renderAccessories() {
    var host = body.querySelector(".dv-acc-area");
    if (!host) return;
    var accs = detail.accessories || [];
    if (!accs.length) {
      host.innerHTML = "";
      return;
    }
    var html = '<div class="dv-section"><div class="dv-section-title"><span class="dv-idx">2</span>选配配件（可多选）</div>';
    accs.forEach(function (cat, ci) {
      html += '<div class="dv-acc-cat"><div class="dv-acc-cat-name">' + esc(cat.cat) + '</div><div class="dv-acc-items">';
      (cat.items || []).forEach(function (it) {
        var sel = !!selectedAcc[it.id];
        html += '<button type="button" class="dv-acc' + (sel ? " selected" : "") +
          '" data-aid="' + it.id + '" title="' + esc(it.name) + '">' +
          '<span class="dv-acc-check">✓</span>' +
          (it.thumb ? '<img src="' + esc(it.thumb) + '" alt="">' : '') +
          '<span class="dv-acc-name">' + esc(it.name) + '</span></button>';
      });
      html += '</div></div>';
    });
    html += '</div>';
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll(".dv-acc"), function (btn) {
      btn.addEventListener("click", function () {
        var aid = parseInt(btn.getAttribute("data-aid"), 10);
        // 从数据里找回配件对象
        var found = null;
        (detail.accessories || []).some(function (cat) {
          return (cat.items || []).some(function (it) {
            if (it.id === aid) { found = it; return true; }
            return false;
          });
        });
        if (selectedAcc[aid]) delete selectedAcc[aid];
        else if (found) selectedAcc[aid] = found;
        renderAccessories();
        renderPrice();
      });
    });
  }

  function renderFooter() {
    var host = body.querySelector(".dv-footer-area");
    if (!host) return;
    host.innerHTML =
      '<div class="dv-footer">' +
        '<div class="dv-total"><div class="dv-total-label">合计（' + qty + ' ' + esc(detail.unit || "件") + '）</div>' +
        '<div class="dv-total-price"></div></div>' +
        '<div class="dv-qty"><button type="button" data-act="minus">−</button>' +
        '<input type="number" min="1" value="' + qty + '" id="dvQtyInput">' +
        '<button type="button" data-act="plus">+</button></div>' +
        '<button type="button" class="dv-cart-btn" data-act="cart">加入购物车</button>' +
      '</div>';
    host.querySelector('[data-act="minus"]').addEventListener("click", function () {
      qty = Math.max(1, qty - 1); renderFooter(); renderPrice();
    });
    host.querySelector('[data-act="plus"]').addEventListener("click", function () {
      qty = Math.min(999, qty + 1); renderFooter(); renderPrice();
    });
    var input = host.querySelector("#dvQtyInput");
    input.addEventListener("change", function () {
      qty = Math.max(1, parseInt(input.value, 10) || 1); renderFooter(); renderPrice();
    });
    host.querySelector('[data-act="cart"]').addEventListener("click", function () {
      var btn = this;
      var old = btn.textContent;
      btn.textContent = "已加入 ✓";
      setTimeout(function () { btn.textContent = old; }, 1200);
    });
  }

  function renderAll() {
    var base = window.CatalogData && window.CatalogData.byId && window.CatalogData.byId[currentId];
    body.innerHTML =
      '<div class="detail-grid">' +
        '<div class="detail-left"></div>' +
        '<div class="detail-right">' +
          '<div class="dv-title">' + esc(detail.title || (base && base.title) || "商品详情") + '</div>' +
          '<div class="dv-subtitle">' + esc(base ? (base.category.lv1 + " / " + base.category.lv2) : "") + '</div>' +
          '<div class="dv-price-box"></div>' +
          '<div class="dv-attrs-area"></div>' +
          '<div class="dv-acc-area"></div>' +
          '<div class="dv-footer-area"></div>' +
        '</div>' +
      '</div>';
    renderGallery();
    renderAttrs();
    renderAccessories();
    renderFooter();
    renderPrice();
  }

  function open(id) {
    currentId = id;
    selection = [];
    selectedAcc = {};
    qty = 1;
    mainImgIndex = 0;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    body.innerHTML = '<div class="detail-loading"><span class="boot-spin" aria-hidden="true"></span> 正在加载详情…</div>';

    fetch("data/details/" + id + ".json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("详情加载失败"); return r.json(); })
      .then(function (d) {
        detail = d;
        // 默认选中每个维度的第一个值
        (detail.attrs || []).forEach(function (a, i) {
          if (a.values && a.values.length) selection[i] = a.values[0].id;
        });
        renderAll();
      })
      .catch(function (e) {
        body.innerHTML = '<div class="detail-loading">详情加载失败：' + esc(e.message) + '</div>';
      });
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    currentId = null;
    detail = null;
  }

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) close();
  });

  // 暴露给 app.js 调用
  window.openProductDetail = open;
})();
