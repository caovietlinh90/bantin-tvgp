// Chế độ song ngữ + tra từ khi bấm vào chữ.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('biToggle');
  var hint = document.getElementById('biHint');
  var box = document.getElementById('lookup');
  var dictVi = null, dictEn = null, loading = null;

  function sync() {
    var on = root.classList.contains('bi');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (hint) hint.hidden = !on;
    if (!on) hide();
  }
  if (btn) btn.addEventListener('click', function () {
    root.classList.toggle('bi');
    try { localStorage.setItem('bi', root.classList.contains('bi') ? '1' : '0'); } catch (e) {}
    sync();
  });
  sync();

  function norm(s) { return s.toLowerCase().replace(/\s+/g, ' ').trim(); }

  function loadDict() {
    if (loading) return loading;
    loading = fetch('/dict.json').then(function (r) { return r.json(); }).catch(function () { return { vi: {} }; }).then(function (j) {
      dictVi = {}; dictEn = {};
      Object.keys(j.vi || {}).forEach(function (k) { dictVi[norm(k)] = j.vi[k]; dictEn[norm(j.vi[k])] = dictEn[norm(j.vi[k])] || k; });
      // Thuật ngữ của bài đang đọc (glossary)
      var g = document.getElementById('gloss');
      if (g) {
        try {
          JSON.parse(g.textContent).forEach(function (t) {
            var short = String(t.meaning).split(':')[0].trim();
            dictEn[norm(t.term)] = short;
            if (short.length < 40) dictVi[norm(short)] = dictVi[norm(short)] || t.term;
          });
        } catch (e) {}
      }
    });
    return loading;
  }

  function hide() { if (box) { box.hidden = true; box.innerHTML = ''; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function show(x, y, word, text, srcLabel, note) {
    box.innerHTML = '<button class="lx" aria-label="Đóng">×</button><div class="lw">' + esc(word) + '</div><div class="lt">' + esc(text) + '</div><div class="ls">' + esc(srcLabel) + (note ? ' · ' + esc(note) : '') + '</div>';
    box.hidden = false;
    var w = box.offsetWidth, maxX = window.scrollX + document.documentElement.clientWidth - w - 10;
    box.style.left = Math.max(window.scrollX + 10, Math.min(x - w / 2, maxX)) + 'px';
    box.style.top = (y + 18) + 'px';
    box.querySelector('.lx').onclick = hide;
  }

  function machine(q, from, to) {
    var url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + from + '|' + to;
    return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var t = j && j.responseData && j.responseData.translatedText;
      if (!t || /MYMEMORY WARNING|INVALID/i.test(t)) throw new Error('no');
      return t;
    });
  }

  function caretAt(x, y) {
    if (document.caretPositionFromPoint) {
      var p = document.caretPositionFromPoint(x, y);
      return p ? { node: p.offsetNode, offset: p.offset } : null;
    }
    if (document.caretRangeFromPoint) {
      var r = document.caretRangeFromPoint(x, y);
      return r ? { node: r.startContainer, offset: r.startOffset } : null;
    }
    return null;
  }

  var WORD = /[\p{L}\p{N}\-']/u;

  // Tách các "âm tiết/từ" quanh vị trí bấm trong cùng một nút văn bản
  function tokensAround(text, offset) {
    var toks = [], re = /[\p{L}\p{N}\-']+/gu, m, idx = -1;
    while ((m = re.exec(text))) {
      toks.push(m[0]);
      if (offset >= m.index && offset <= m.index + m[0].length && idx < 0) idx = toks.length - 1;
    }
    return { toks: toks, idx: idx };
  }

  function bestMatch(toks, idx, dict) {
    for (var len = Math.min(5, toks.length); len >= 1; len--) {
      for (var start = Math.max(0, idx - len + 1); start <= idx && start + len <= toks.length; start++) {
        var phrase = toks.slice(start, start + len).join(' ');
        var hit = dict[norm(phrase)];
        if (hit) return { phrase: phrase, text: hit };
      }
    }
    return null;
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });

  document.addEventListener('click', function (e) {
    if (!root.classList.contains('bi')) return;
    if (box && box.contains(e.target)) return;
    var main = e.target.closest && e.target.closest('main');
    if (!main || e.target.closest('a,button,input,textarea,select,summary')) { hide(); return; }
    var x = e.pageX, y = e.pageY;
    var sel = window.getSelection ? String(window.getSelection()).trim() : '';
    var inEn = !!(e.target.closest && e.target.closest('.l-en'));

    loadDict().then(function () {
      if (sel && sel.length > 1 && sel.length < 300) {
        var isEn = inEn || !/[^\x00-\x7F]/.test(sel);
        var dict = isEn ? dictEn : dictVi;
        if (dict[norm(sel)]) return show(x, y, sel, dict[norm(sel)], 'Từ điển chuyên ngành');
        show(x, y, sel, 'Đang dịch…', 'Dịch máy');
        return machine(sel, isEn ? 'en' : 'vi', isEn ? 'vi' : 'en').then(function (t) { show(x, y, sel, t, 'Dịch máy (MyMemory)'); }, function () { show(x, y, sel, 'Chưa dịch được, thử lại sau.', 'Dịch máy'); });
      }
      var c = caretAt(e.clientX, e.clientY);
      if (!c || !c.node || c.node.nodeType !== 3) { hide(); return; }
      var text = c.node.textContent, off = c.offset;
      if (!(WORD.test(text.charAt(off)) || WORD.test(text.charAt(off - 1)))) { hide(); return; }
      var t = tokensAround(text, off);
      if (t.idx < 0) { hide(); return; }
      var word = t.toks[t.idx];
      var ascii = !/[^\x00-\x7F]/.test(word);
      var hitVi = !inEn && bestMatch(t.toks, t.idx, dictVi);
      if (hitVi && (!ascii || hitVi.phrase.indexOf(' ') > 0 || !dictEn[norm(word)])) return show(x, y, hitVi.phrase, hitVi.text, 'Từ điển chuyên ngành · Việt → Anh');
      var hitEn = (inEn || ascii) && bestMatch(t.toks, t.idx, dictEn);
      if (hitEn) return show(x, y, hitEn.phrase, hitEn.text, 'Từ điển chuyên ngành · Anh → Việt');
      var isEn = inEn || ascii;
      show(x, y, word, 'Đang dịch…', 'Dịch máy');
      machine(word, isEn ? 'en' : 'vi', isEn ? 'vi' : 'en').then(function (tr) {
        show(x, y, word, tr, 'Dịch máy (MyMemory)', isEn ? '' : 'Bôi đen cả cụm từ để dịch chính xác hơn');
      }, function () { show(x, y, word, 'Chưa dịch được, thử lại sau.', 'Dịch máy'); });
    });
  });
  window.addEventListener('resize', hide);
})();
