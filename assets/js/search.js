/* Yuxin site-wide nav search: matches the current UI language, dropdown + Enter to jump */
(function(){
  'use strict';
  var INDEX = window.YUXIN_SEARCH_INDEX || [];
  if (!INDEX.length) return;
  var input = document.getElementById('navSearchInput');
  var box = document.getElementById('navSearchResults');
  var wrap = document.getElementById('navSearch');
  if (!input || !box || !wrap) return;

  function collapseBox(){ close(); }

  /* Synonym groups: all entries in a group are interchangeable */
  var SYNONYMS = [
    ['儿童伞','童伞','kids umbrella','children umbrella','children\'s umbrella','kinder','kinderzuschirm','kinderschirm','paraplu enfant','paraplu enfant pour enfants','umbrella infantil','sombrilla infantil'],
    ['胶囊伞','口袋伞','capsule umbrella','pocket umbrella','taschenschirm','reiseschirm','mini parapluie','paraquitas','mini sombrero'],
    ['高尔夫伞','高尔夫','golf umbrella','golf','golfschirm','golf parapluie','paraguas de golf','sombrilla golf'],
    ['折叠伞','折叠','folding umbrella','folding','falten','taschenschirm','paras pli','parapluie pliable','paraplegio','parasol plegable','sombrilla plegable'],
    ['直柄伞','直柄','straight umbrella','straight','gerader schirm','gerade','paras droit','parapluie droit','palillo','paraguas de palo','bastón'],
    ['雨衣','raincoat','regenmantel','manteau de pluie','impermeable','chamarra de lluvia','lluviaso'],
    ['帐篷','tent','zelt','buvette','tienda','carpa'],
    ['礼品套装','礼品','gift set','gift','geschenkset','cadeau','set regalo','juego de regalo'],
    ['畅销','热销','bestseller','best','hit','top','topseller','bestseller','meilleur','best seller']
  ];
  /* Build reverse lookup: term -> canonical group id */
  var SYN_MAP = {};
  SYNONYMS.forEach(function(group, gi) {
    group.forEach(function(term) { SYN_MAP[term.toLowerCase()] = gi; });
  });

  function groupOf(term) {
    var tl = String(term).toLowerCase();
    if (SYN_MAP[tl] !== undefined) return SYN_MAP[tl];
    /* partial: check if any known synonym is a substring of term or vice-versa */
    for (var k in SYN_MAP) {
      if (tl.indexOf(k) !== -1 || k.indexOf(tl) !== -1) return SYN_MAP[k];
    }
    return -1;
  }

  var TYPE_KEYS = {
    cat: 'meta.search_type_cat',
    prod: 'meta.search_type_prod',
    faq: 'meta.search_type_faq',
    page: 'meta.search_type_page'
  };
  var MAX_RESULTS = 12;
  var isOpen = false;

  function T(key, fb) { return window.yuxinT ? window.yuxinT(key) : (fb !== undefined ? fb : key); }
  function langParam() { return window.getSiteLang ? window.getSiteLang() : 'en'; }
  function stripTags(s) {
    var d = document.createElement('div');
    d.innerHTML = s;
    return d.textContent || s;
  }
  function labelOf(e) { return stripTags(String(T(e.key, e.en))); }
  function buildHref(base) {
    var sep = base.indexOf('?') !== -1 ? '&' : '?';
    return base + sep + 'lang=' + langParam();
  }

  function render(term) {
    box.innerHTML = '';
    var q = String(term).trim();
    if (!q) { isOpen = false; box.classList.remove('open'); return; }
    var ql = q.toLowerCase();
    var isCjk = /[\u4e00-\u9fff]/.test(q);
    var qGroup = groupOf(q);
    var scored = [];
    for (var i = 0; i < INDEX.length; i++) {
      var e = INDEX[i];
      var label = labelOf(e);
      var hay = label.toLowerCase() + ' ' + (e.en ? e.en.toLowerCase() : '');
      var score = 0;
      /* exact / substring match on label or en */
      if (hay.indexOf(ql) !== -1) {
        score = ql.length >= 2 || isCjk ? 3 : 0;
      }
      /* synonym group match */
      if (score < 3 && qGroup >= 0) {
        var eGroup = groupOf(label);
        if (eGroup === qGroup) score = Math.max(score, 2);
      }
      /* partial / fuzzy: each word of query appears in hay */
      if (score === 0 && ql.length >= 2) {
        var words = ql.split(/\s+/);
        var allHit = words.every(function(w) { return hay.indexOf(w) !== -1; });
        if (allHit) score = 1;
      }
      if (score > 0) scored.push({ e: e, score: score });
    }
    /* Sort by relevance: exact > synonym > fuzzy */
    scored.sort(function(a, b) { return b.score - a.score; });
    var matches = scored.slice(0, MAX_RESULTS).map(function(x) { return x.e; });

    if (!matches.length) {
      var empty = document.createElement('div');
      empty.className = 'nav-search-empty';
      empty.textContent = T('meta.search_empty', 'No results found for') + ' \u201C' + q + '\u201D';
      box.appendChild(empty);
    } else {
      matches.forEach(function(e) {
        var a = document.createElement('a');
        a.className = 'nav-search-result';
        a.href = buildHref(e.href);
        a.addEventListener('click', function(){ close(); });
        var b = document.createElement('span');
        b.className = 'r-type';
        b.textContent = T(TYPE_KEYS[e.type] || 'meta.search_type_page', e.type);
        var s = document.createElement('span');
        s.className = 'r-label';
        s.textContent = labelOf(e);
        a.appendChild(b);
        a.appendChild(s);
        box.appendChild(a);
      });
    }
    isOpen = true;
    box.classList.add('open');
  }

  function close() { isOpen = false; box.classList.remove('open'); }

  input.addEventListener('input', function(){ render(input.value); });
  input.addEventListener('focus', function(){ if (input.value.trim()) render(input.value); });
  input.addEventListener('keydown', function(ev) {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      var first = box.querySelector('.nav-search-result');
      if (first) { window.location.href = first.getAttribute('href'); return; }
      window.location.href = 'products.html?lang=' + langParam() + '&q=' + encodeURIComponent(q);
    } else if (ev.key === 'Escape') {
      collapseBox();
      input.blur();
    }
  });
  input.addEventListener('blur', function(){
    setTimeout(function(){ if (!wrap.contains(document.activeElement)) collapseBox(); }, 150);
  });
  document.addEventListener('click', function(e) {
    if (wrap && !wrap.contains(e.target)) collapseBox();
  });
  document.addEventListener('yuxin:i18n-change', function() {
    if (isOpen) render(input.value);
  });
})();
