/* 商品详情弹窗 · 规格 / 选配 / 图片 / 单价
 * 点击卡片后按需加载 data/details/{id}.json。
 * 规则：无视频；只显示单件价格（1-10 档），无阶梯价、无数量选择、无购物车。
 * 依赖 window.CatalogData（由 app.js 暴露）。
 */
(function () {
  "use strict";

  var overlay = document.getElementById("detailOverlay");
  var body = document.getElementById("detailBody");
  var closeBtn = document.getElementById("detailClose");
  var currentId = null;
  var detail = null;      // 当前商品详情
  var selection = [];     // 每个规格维度选中的 val_id
  var selectedAcc = {};   // 选中的配件 {accId: {...}}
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
     价格即 1-10 档单价，不做任何阶梯/数量计算。 */
  function findSkuPrice() {
    if (!detail || !detail.skus || !detail.skus.length) return null;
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

  /* 规格值在当前已选条件下是否可选 */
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

  /* 规格值对应的最低单价（用于选项角标） */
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

  /* 选配加价：带 price 字段（分），没有则视为 0 */
  function accPrice(acc) {
    var p = acc && acc.price;
    if (p == null) return 0;
    var n = Number(p);
    return isNaN(n) ? 0 : n;
  }

  function unitPrice() {
    var base = findSkuPrice();
    if (base == null) {
      var p = window.CatalogData && window.CatalogData.byId && window.CatalogData.byId[currentId];
      base = (p && p.price_first != null) ? Math.round(Number(p.price_first) * 100) : null;
    }
    if (base == null) return null;
    var extra = 0;
    Object.keys(selectedAcc).forEach(function (k) { extra += accPrice(selectedAcc[k]); });
    return base + extra;
  }

  function renderPrice() {
    var box = body.querySelector(".dv-price-box");
    if (!box) return;
    var per = unitPrice();
    var perY = yuan(per);
    if (perY == null) {
      var base = window.CatalogData && window.CatalogData.byId && window.CatalogData.byId[currentId];
      var note = base && base.price_note;
      box.innerHTML = '<div class="dv-price-label">价格</div>' +
        '<div class="dv-price">' + esc(note || "询价") + '</div>';
      return;
    }
    box.innerHTML = '<div class="dv-price-label">单价（1-10 件）</div>' +
      '<div class="dv-price"><span class="yen">¥</span>' + perY +
      '<span class="dv-price-unit">元 / ' + esc(detail.unit || "件") + '</span></div>' +
      '<div class="dv-price-note">价格随规格与选配变化，以实际下单为准</div>';
  }

  function renderMainImage() {
    var wrap = body.querySelector(".dv-main-wrap");
    if (!wrap || !detail.banners || !detail.banners.length) return;
    var b = detail.banners[mainImgIndex] || detail.banners[0];
    var url = b.url || b.cover || "";
    wrap.innerHTML = '<img class="dv-main-img" src="' + esc(url) + '" alt="' + esc(b.name || detail.title) + '">';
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
      return '<button type="button" class="dv-thumb' + (i === 0 ? " active" : "") +
        '" data-idx="' + i + '" title="' + esc(b.name || "") + '">' +
        '<img src="' + esc(img) + '" alt=""></button>';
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
        var img = (v.thumb && (v.thumb.url || v.thumb)) || "";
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
    accs.forEach(function (cat) {
      html += '<div class="dv-acc-cat"><div class="dv-acc-cat-name">' + esc(cat.cat) + '</div><div class="dv-acc-items">';
      (cat.items || []).forEach(function (it) {
        var sel = !!selectedAcc[it.id];
        var thumb = it.thumb && (it.thumb.url || it.thumb) || "";
        html += '<button type="button" class="dv-acc' + (sel ? " selected" : "") +
          '" data-aid="' + it.id + '" title="' + esc(it.name) + '">' +
          '<span class="dv-acc-check">✓</span>' +
          (thumb ? '<img src="' + esc(thumb) + '" alt="">' : '') +
          '<span class="dv-acc-name">' + esc(it.name) + '</span></button>';
      });
      html += '</div></div>';
    });
    html += '</div>';
    host.innerHTML = html;
    Array.prototype.forEach.call(host.querySelectorAll(".dv-acc"), function (btn) {
      btn.addEventListener("click", function () {
        var aid = btn.getAttribute("data-aid");
        var found = null;
        (detail.accessories || []).some(function (cat) {
          return (cat.items || []).some(function (it) {
            if (String(it.id) === String(aid)) { found = it; return true; }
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
        '</div>' +
      '</div>';
    renderGallery();
    renderAttrs();
    renderAccessories();
    renderPrice();
  }

  function open(id) {
    currentId = id;
    selection = [];
    selectedAcc = {};
    mainImgIndex = 0;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    body.innerHTML = '<div class="detail-loading"><span class="boot-spin" aria-hidden="true"></span> 正在加载详情…</div>';

    fetch("data/details/" + id + ".json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("详情加载失败"); return r.json(); })
      .then(function (d) {
        detail = d;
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

  window.openProductDetail = open;
})();
