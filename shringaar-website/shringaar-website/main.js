(function () {
  var S = window.SITE || {};
  var P = (window.PRODUCTS || []).filter(function (p) { return !p.hidden && p.image; });
  var IG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>';
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg>';

  function digits(n) { return String(n || '').replace(/\D/g, ''); }
  function waLink(message) {
    var num = digits(S.whatsapp);
    var base = num.length >= 10 ? 'https://wa.me/' + num : 'https://wa.me/';
    return base + '?text=' + encodeURIComponent(message);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function price(p) { return p.price ? esc(p.price) : 'Price on request'; }
  function pageUrl(p) { return 'product.html?id=' + encodeURIComponent(p.id); }
  function orderMsg(p) {
    var url = location.href.split('?')[0].replace(/[^/]*$/, '') + pageUrl(p);
    return 'Hi Shringaar! I would like to order the ' + p.name + ' (' + p.colour + ').\n' + url;
  }

  // Fill in contact details everywhere on the page
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa') || 'Hi Shringaar! I have a question about your jewellery.');
    a.target = '_blank'; a.rel = 'noopener';
  });
  document.querySelectorAll('[data-email]').forEach(function (a) {
    a.href = 'mailto:' + S.email; a.textContent = S.email;
  });
  document.querySelectorAll('[data-insta]').forEach(function (a) {
    a.href = 'https://www.instagram.com/' + S.instagram + '/';
    a.target = '_blank'; a.rel = 'noopener';
    if (a.hasAttribute('data-insta-text')) a.textContent = '@' + S.instagram;
  });
  document.querySelectorAll('[data-shipping]').forEach(function (el) {
    if (S.shipping) el.textContent = S.shipping; else el.hidden = true;
  });
  ['facebook', 'youtube'].forEach(function (k) {
    document.querySelectorAll('[data-' + k + ']').forEach(function (a) {
      if (S[k]) { a.href = S[k]; a.hidden = false; a.target = '_blank'; a.rel = 'noopener'; }
    });
  });
  document.querySelectorAll('[data-biz]').forEach(function (el) {
    var v = S[el.getAttribute('data-biz')];
    if (v) el.textContent = v; else { var row = el.closest('[data-biz-row]'); (row || el).hidden = true; }
  });
  document.querySelectorAll('[data-tel]').forEach(function (a) {
    if (!S.phone) { a.hidden = true; return; }
    a.href = 'tel:' + S.phone.replace(/\s/g, ''); a.textContent = S.phone;
  });
  document.querySelectorAll('[data-wa-number]').forEach(function (el) {
    var n = digits(S.whatsapp); el.textContent = n.length >= 10 ? (S.phone && digits(S.phone) === n ? S.phone : '+' + n) : 'Add your number in js/config.js';
  });
  // Discourage saving photos (right-click / long-press / drag). Watermarks are the real protection.
  document.addEventListener('contextmenu', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();

  // Home page: product grid + filters
  var grid = document.getElementById('product-grid');
  if (grid) {
    var filters = document.querySelectorAll('.filter');
    var labels = { ad: 'AD Jewels', colour: 'Coloured Stones', traditional: 'Traditional Jewellery', kundan: 'Kundan & Pearl', earrings: 'Earrings', kashmiri: 'Kashmiri', watches: 'Kashmiri Watches', bracelets: 'Bracelets', rings: 'Rings', hand: 'Bracelets & Rings' };

    function card(p) {
      return '<article class="card">' +
        '<a class="card-img" href="' + pageUrl(p) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="500"></a>' +
        '<a class="card-name" href="' + pageUrl(p) + '">' + esc(p.name) + '</a>' +
        '<span class="card-price">' + price(p) + '</span>' +
        '<a class="btn btn-line" target="_blank" rel="noopener" href="' + waLink(orderMsg(p)) + '">' + WA_ICON + 'Order on WhatsApp</a>' +
        '</article>';
    }
    function render(key) {
      var list = key === 'all' ? P : P.filter(function (p) { return (p.collection || []).indexOf(key) > -1; });
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === key ? 'true' : 'false'); });
      if (!list.length) {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><p>New ' + esc(labels[key] || '') + ' pieces are coming soon. Message us to see what’s available now.</p>' +
          '<a class="btn btn-dark" target="_blank" rel="noopener" href="' + waLink('Hi Shringaar! Can you show me your ' + (labels[key] || '') + ' collection?') + '">' + WA_ICON + 'Ask on WhatsApp</a></div>';
        return;
      }
      grid.innerHTML = list.map(card).join('');
    }
    filters.forEach(function (b) {
      var k = b.dataset.filter;
      if (k !== 'all' && !P.some(function (p) { return (p.collection || []).indexOf(k) > -1; })) b.hidden = true;
    });
    filters.forEach(function (b) { b.addEventListener('click', function () { render(b.dataset.filter); }); });
    document.querySelectorAll('[data-collection]').forEach(function (a) {
      a.addEventListener('click', function () { render(a.getAttribute('data-collection')); });
    });
    var start = new URLSearchParams(location.search).get('collection');
    render(labels[start] ? start : 'all');
  }

  // Home page: new launches
  var feat = document.getElementById('featured-grid');
  if (feat) {
    var picks = P.filter(function (p) { return p.featured; });
    if (!picks.length) picks = P.slice(0, 4);
    feat.innerHTML = picks.slice(0, 8).map(function (p) {
      return '<article class="card">' +
        '<a class="card-img" href="' + pageUrl(p) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="533"></a>' +
        '<a class="card-name" href="' + pageUrl(p) + '">' + esc(p.name) + '</a>' +
        '<span class="card-price">' + price(p) + '</span>' +
        '<a class="btn btn-line" target="_blank" rel="noopener" href="' + waLink(orderMsg(p)) + '">' + WA_ICON + 'Order on WhatsApp</a>' +
        '</article>';
    }).join('');
  }

  // Product page
  var holder = document.getElementById('product');
  if (holder) {
    var id = new URLSearchParams(location.search).get('id');
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      holder.innerHTML = '<div class="empty" style="width:100%;padding:80px 0"><h1>This piece isn’t here anymore</h1><p>It may have sold out. Browse the latest pieces instead.</p><a class="btn btn-dark" href="shop.html">See all jewellery</a></div>';
    } else {
      document.title = p.name + ' – Shringaar';
      var cr = document.getElementById('crumb-name'); if (cr) cr.textContent = p.name;
      holder.innerHTML =
        '<div class="product-img"><div class="gallery-main"><img id="main-photo" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="600" height="800"></div>' +
          ((p.images && p.images.length > 1) ? '<div class="thumbs" role="group" aria-label="More photos">' + p.images.map(function (src, i) {
            return '<button type="button" class="thumb" data-src="' + esc(src) + '" aria-pressed="' + (i === 0) + '" aria-label="Photo ' + (i + 1) + '"><img src="' + esc(src) + '" alt=""></button>';
          }).join('') + '</div>' : '') +
          '<p class="photo-note">Photo note: we use AI to enhance the background and picture quality. The jewellery designs are real, and you receive exactly the piece shown.</p></div>' +
        '<div class="product-info">' +
          '<span class="kicker">' + esc(p.colour) + '</span>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<span class="product-price">' + price(p) + '</span>' +
          '<p class="product-desc">' + esc(p.description) + '</p>' +
          '<a class="btn btn-dark" target="_blank" rel="noopener" href="' + waLink(orderMsg(p)) + '">' + WA_ICON + 'Order on WhatsApp</a>' +
          '<a class="btn btn-line" target="_blank" rel="noopener" href="https://ig.me/m/' + encodeURIComponent(S.instagram) + '">' + IG_ICON + 'Ask on Instagram</a>' +
          '<p class="note">WhatsApp opens with this piece already in your message. Send it and we’ll confirm availability, price and delivery. Pay easily with Google Pay. Mumbai orders arrive within 24 hours.</p>' +
          '<dl class="facts">' +
            '<div><dt>Type</dt><dd>' + esc(p.type || 'Jewellery set') + '</dd></div>' +
            '<div><dt>Stone colour</dt><dd>' + esc(p.colour) + '</dd></div>' +
          '</dl>' +
          '<div class="care"><h2>Caring for your jewels</h2><p>Keep away from water, perfume and lotions. Wipe gently with a soft cloth after wearing and store each piece in its own airtight pouch.</p></div>' +
        '</div>';
      holder.querySelectorAll('.thumb').forEach(function (b) {
        b.addEventListener('click', function () {
          document.getElementById('main-photo').src = b.dataset.src;
          holder.querySelectorAll('.thumb').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        });
      });
      var more = document.getElementById('more-grid');
      if (more) {
        more.innerHTML = P.filter(function (x) { return x.id !== p.id; }).slice(0, 4).map(function (x) {
          return '<article class="card"><a class="card-img" href="' + pageUrl(x) + '"><img src="' + esc(x.image) + '" alt="' + esc(x.name) + '" loading="lazy" width="400" height="500"></a>' +
            '<a class="card-name" href="' + pageUrl(x) + '">' + esc(x.name) + '</a><span class="card-price">' + price(x) + '</span></article>';
        }).join('');
      }
    }
  }
})();
