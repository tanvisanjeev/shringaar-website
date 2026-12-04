/* Shringaar AI outfit stylist (chat). Talks to /.netlify/functions/stylist */
(function () {
  var S = window.SITE || {};
  var P = (window.PRODUCTS || []).filter(function (p) { return !p.hidden && p.image; });
  var box = document.getElementById('stylist-chat');
  if (!box || S.stylistEnabled === false) return;
  box.hidden = false;

  var log = document.getElementById('chat-log');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var send = document.getElementById('chat-send');
  var file = document.getElementById('chat-file');
  var prev = document.getElementById('chat-preview');
  var prevImg = document.getElementById('chat-preview-img');
  var remove = document.getElementById('chat-remove');

  var history = [];      // [{role, text, image}]
  var pendingImage = null; // base64 jpeg (no prefix)

  function digits(n) { return String(n || '').replace(/\D/g, ''); }
  function waLink(msg) {
    var num = digits(S.whatsapp);
    return (num.length >= 10 ? 'https://wa.me/' + num : 'https://wa.me/') + '?text=' + encodeURIComponent(msg);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function scroll() { log.scrollTop = log.scrollHeight; }

  function addUser(text, img) {
    var m = el('div', 'msg user');
    if (img) { var i = el('img'); i.src = 'data:image/jpeg;base64,' + img; i.alt = 'Your outfit photo'; m.appendChild(i); }
    if (text) m.appendChild(el('p', null, text));
    log.appendChild(m); scroll();
  }
  function addBot(text, pickIds) {
    var m = el('div', 'msg bot');
    m.appendChild(el('p', null, text));
    var picks = (pickIds || []).map(function (id) { return P.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    if (picks.length) {
      var g = el('div', 'picks');
      picks.forEach(function (p) {
        var c = el('div', 'pick');
        var a = el('a'); a.href = 'product.html?id=' + encodeURIComponent(p.id);
        var im = el('img'); im.src = p.image; im.alt = p.name; im.loading = 'lazy'; a.appendChild(im);
        var n = el('a', 'pick-name', p.name); n.href = a.href;
        var w = el('a', 'pick-wa', 'Order on WhatsApp');
        w.href = waLink('Hi Shringaar! Your stylist suggested the ' + p.name + ' (' + p.colour + '). I would like to order it.');
        w.target = '_blank'; w.rel = 'noopener';
        c.appendChild(a); c.appendChild(n); c.appendChild(w); g.appendChild(c);
      });
      m.appendChild(g);
    }
    log.appendChild(m); scroll();
  }
  function addFallback() {
    var m = el('div', 'msg bot');
    m.appendChild(el('p', null, 'Our stylist is taking a short break. Send your outfit photo on WhatsApp and Deepika will match it for you.'));
    var a = el('a', 'btn btn-dark', 'Send outfit on WhatsApp');
    a.href = waLink('Hi Shringaar! Can you help me match jewellery to my outfit? I’ll send a photo.');
    a.target = '_blank'; a.rel = 'noopener'; a.style.alignSelf = 'flex-start';
    m.appendChild(a); log.appendChild(m); scroll();
  }

  // Shrink photos before sending (keeps it fast and cheap)
  function readImage(f) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 800, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
          var cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL('image/jpeg', 0.8).split(',')[1]);
        };
        img.onerror = reject; img.src = r.result;
      };
      r.onerror = reject; r.readAsDataURL(f);
    });
  }
  file.addEventListener('change', function () {
    var f = file.files && file.files[0]; if (!f) return;
    readImage(f).then(function (b64) {
      pendingImage = b64; prevImg.src = 'data:image/jpeg;base64,' + b64; prev.hidden = false; input.focus();
    }).catch(function () { alert('That photo could not be opened. Try a JPG or PNG.'); });
    file.value = '';
  });
  remove.addEventListener('click', function () { pendingImage = null; prev.hidden = true; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text && !pendingImage) { input.focus(); return; }
    if (!text) text = 'Here is my outfit. What jewellery would match?';
    addUser(text, pendingImage);
    history.push({ role: 'user', text: text, image: pendingImage });
    input.value = ''; pendingImage = null; prev.hidden = true;
    send.disabled = true;
    var typing = el('div', 'msg bot typing'); typing.appendChild(el('p', null, 'Finding matches…')); log.appendChild(typing); scroll();

    fetch('/.netlify/functions/stylist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        history: history.slice(-10),
        catalogue: P.map(function (p) { return { id: p.id, name: p.name, type: p.type, colour: p.colour, collection: p.collection, price: p.price, description: p.description }; })
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json();
    }).then(function (data) {
      typing.remove();
      addBot(data.reply || 'Here are some pieces that could work.', data.picks);
      history.push({ role: 'assistant', text: data.reply || '' });
    }).catch(function () {
      typing.remove(); history.pop(); addFallback();
    }).finally(function () { send.disabled = false; });
  });
})();
