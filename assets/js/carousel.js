'use strict';
(function() {
  var LANGS = ['en','zh','de','es','fr'];
  var slides = [
    { badge: 'NEW ARRIVAL',
      title_en: 'One-Touch Freedom', title_zh: '一键开合，随心所欲',
      title_de: 'Freiheit mit einem Handgriff', title_es: 'Libertad con un toque', title_fr: 'Libert\u00e9 en un geste',
      sub_en: 'Automatic open & close umbrellas engineered for convenience and durability.',
      sub_zh: '自动开合雨伞，为便捷与耐用而生。',
      sub_de: 'Automatikschirme, konstruiert f\u00fcr Komfort und Langlebigkeit.',
      sub_es: 'Paraguas de apertura y cierre autom\u00e1tico, dise\u00f1ados para comodidad y durabilidad.',
      sub_fr: 'Parapluies \u00e0 ouverture/fermeture automatique, con\u00e7us pour le confort et la durabilit\u00e9.',
      btn_en: 'Explore Auto Umbrellas', btn_zh: '探索自动伞系列',
      btn_de: 'Automatikschirme entdecken', btn_es: 'Explorar paraguas autom\u00e1ticos', btn_fr: 'D\u00e9couvrir les parapluies auto',
      btn_url: 'folding-umbrella.html', file: 'carousel-auto-umbrella.jpg', desc: '自动伞开合场景图' },
    { badge: 'PREMIUM',
      title_en: 'Built for the Course', title_zh: '为球场而生',
      title_de: 'Gebaut f\u00fcr den Golfplatz', title_es: 'Dise\u00f1ado para el campo', title_fr: 'Con\u00e7u pour le parcours',
      sub_en: 'Oversized golf umbrellas with double-vented canopies and windproof steel frames.',
      sub_zh: '超大高尔夫伞，双通风伞面配抗风钢骨架。',
      sub_de: 'Extra-gro\u00dfe Golfschirme mit doppelt bel\u00fcfteten Schirmd\u00e4chern und windfesten Stahlrahmen.',
      sub_es: 'Paraguas de golf extra grandes con techos de doble ventilaci\u00f3n y armazones de acero resistentes al viento.',
      sub_fr: 'Parapluies de golf surdimensionn\u00e9s \u00e0 vo\u00fbtes \u00e0 double a\u00e9ration et cadres en acier r\u00e9sistants au vent.',
      btn_en: 'View Golf Collection', btn_zh: '查看高尔夫系列',
      btn_de: 'Golfsammlung ansehen', btn_es: 'Ver colecci\u00f3n de golf', btn_fr: 'Voir la collection golf',
      btn_url: 'golf-umbrella.html', file: 'carousel-golf-umbrella.jpg', desc: '高尔夫伞球场场景图' },
    { badge: 'ULTRA COMPACT',
      title_en: 'Pocket-Sized Protection', title_zh: '口袋大小的防护',
      title_de: 'Schutz in Taschenformat', title_es: 'Protecci\u00f3n del tamaño de un bolsillo', title_fr: 'Protection en format poche',
      sub_en: 'Ultra-compact 5-fold designs that fit anywhere — your bag, your pocket, your life.',
      sub_zh: '超紧凑五折设计，随手可放——包里、口袋里、生活中。',
      sub_de: 'Ultrakompakte 5-Falt-Designs, die \u00fcberall hineinpassen \u2013 in Ihre Tasche, in Ihre Hosentasche, in Ihr Leben.',
      sub_es: 'Dise\u00f1os plegables de 5 pliegues ultracompactos que caben en cualquier parte: su bolso, su bolsillo, su vida.',
      sub_fr: 'Designs pliants 5 plis ultracompacts qui tiennent partout \u2013 dans votre sac, votre poche, votre vie.',
      btn_en: 'See Pocket Range', btn_zh: '查看口袋系列',
      btn_de: 'Taschenkollektion ansehen', btn_es: 'Ver la l\u00ednea de bolsillo', btn_fr: 'D\u00e9couvrir la gamme poche',
      btn_url: 'capsule-umbrella.html', file: 'carousel-capsule-umbrella.jpg', desc: '胶囊伞便携特写图' },
    { badge: 'SAFE & FUN',
      title_en: 'Safe & Fun for Kids', title_zh: '安全有趣的儿童伞',
      title_de: 'Sicher und lustig f\u00fcr Kinder', title_es: 'Seguro y divertido para ni\u00f1os', title_fr: 'S\u00fbre et amusant pour les enfants',
      sub_en: 'Round-tip safety design, vibrant prints, and lightweight frames for young adventurers.',
      sub_zh: '圆头安全设计、鲜艳印花及轻量化骨架，为小探险家而生。',
      sub_de: 'Sichere Stumpfspitzen-Optik, lebendige Aufdrucke und leichte Rahmen f\u00fcr kleine Abenteurer.',
      sub_es: 'Dise\u00f1o de punta redondeada, estampados vibrantes y armazones ligeros para peque\u00f1os aventureros.',
      sub_fr: 'Boutons arrondis s\u00fbres, imprim\u00e9s color\u00e9s et cadres l\u00e9gers pour les jeunes aventuriers.',
      btn_en: 'Discover Kids Line', btn_zh: '发现儿童系列',
      btn_de: 'Kinderlinie entdecken', btn_es: 'Descubrir la l\u00ednea infantil', btn_fr: 'D\u00e9couvrir la ligne enfant',
      btn_url: 'kids-umbrella.html', file: 'carousel-kids-umbrella.jpg', desc: '儿童伞使用场景图' },
    { badge: 'Sun & Rain',
      title_en: 'Shield From the Sun', title_zh: '守护阳光',
      title_de: 'Schutz vor der Sonne', title_es: 'Escudo contra el sol', title_fr: 'Bouclier contre le soleil',
      sub_en: 'Sun & rain umbrellas for all-day comfort.',
      sub_zh: '晴雨两用伞，全天舒适。',
      sub_de: 'Sonnenschirme und Regenschirme f\u00fcr Komfort den ganzen Tag.',
      sub_es: 'Paraguas para sol y lluvia, comodidad durante todo el d\u00eda.',
      sub_fr: 'Parapluies soleil et pluie pour un confort toute la journ\u00e9e.',
      btn_en: 'Explore Sun Protection', btn_zh: '探索防晒系列',
      btn_de: 'Sonnenschutz entdecken', btn_es: 'Explorar la protecci\u00f3n solar', btn_fr: 'D\u00e9couvrir la protection solaire',
      btn_url: 'straight-umbrella.html', file: 'carousel-sun-umbrella.jpg', desc: '晴雨伞防晒场景图' },
    { badge: 'OEM/ODM',
      title_en: 'Your Brand, Our Expertise', title_zh: '您的品牌，我们的专业',
      title_de: 'Ihre Marke, unsere Expertise', title_es: 'Su marca, nuestra experiencia', title_fr: 'Votre marque, notre expertise',
      sub_en: 'OEM/ODM custom manufacturing — from concept to production.',
      sub_zh: 'OEM/ODM定制生产——从概念到量产。',
      sub_de: 'Individuelle Fertigung nach OEM/ODM \u2013 vom Konzept bis zur Produktion.',
      sub_es: 'Fabricaci\u00f3n personalizada OEM/ODM: del concepto a la producci\u00f3n.',
      sub_fr: 'Fabrication sur mesure OEM/ODM \u2013 du concept \u00e0 la production.',
      btn_en: 'Start Your Project', btn_zh: '开启您的项目',
      btn_de: 'Starten Sie Ihr Projekt', btn_es: 'Inicie su proyecto', btn_fr: 'Lancez votre projet',
      btn_url: 'contact.html', file: 'carousel-oem-service.jpg', desc: '工厂定制生产实拍图' }
  ];

  var track = document.querySelector('.hero-carousel-track');
  var dots = document.querySelector('.carousel-dots');
  var prevBtn = document.querySelector('.carousel-btn.prev');
  var nextBtn = document.querySelector('.carousel-btn.next');
  var carouselEl = document.querySelector('.hero-carousel');
  if (!track || !dots) return;

  function getLang() {
    var p = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(p) !== -1) return p;
    try { var s = localStorage.getItem('siteLang'); if (LANGS.indexOf(s) !== -1) return s; } catch (e) {}
    return 'en';
  }
  function pick(sl, field, lang) {
    var v = sl[field + '_' + lang];
    if (v !== undefined) return v;
    if (lang !== 'en') v = sl[field + '_en'];
    if (v !== undefined) return v;
    return sl[field + '_zh'];
  }
  function fillSlide(slideEl, sl, lang) {
    slideEl.querySelector('h2').textContent = pick(sl, 'title', lang);
    slideEl.querySelector('p').textContent = pick(sl, 'sub', lang);
    var btn = slideEl.querySelector('.slide-btn');
    btn.textContent = pick(sl, 'btn', lang) + ' \u2192';
    btn.href = sl.btn_url;
  }

  slides.forEach(function(s, i) {
    var slide = document.createElement('div');
    slide.className = 'hero-carousel-slide';
    var eager = (i === 0) ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    var phHtml = '<img src="assets/images/' + s.file + '" alt="' + s.desc + '"' + eager + ' style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">';
    slide.innerHTML = phHtml +
      '<div class="slide-overlay"></div>' +
      '<div class="slide-content">' +
      '<div class="slide-badge">' + s.badge + '</div>' +
      '<h2></h2>' +
      '<p></p>' +
      '<a href="' + s.btn_url + '" class="slide-btn"></a>' +
      '</div>';
    track.appendChild(slide);
    fillSlide(slide, s, getLang());
    var dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', function() { goTo(i); });
    dots.appendChild(dot);
  });

  var current = 0;
  var timer = null;
  var isPaused = false;
  var INTERVAL = 4000;

  function goTo(index) {
    current = ((index % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.querySelectorAll('.carousel-dot').forEach(function(d, i) {
      d.classList.toggle('active', i === current);
    });
  }

  function startTimer() { stopTimer(); timer = setInterval(function() { if (!isPaused) goTo(current + 1); }, INTERVAL); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  if (prevBtn) prevBtn.addEventListener('click', function() { goTo(current - 1); startTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', function() { goTo(current + 1); startTimer(); });

  if (carouselEl) {
    carouselEl.addEventListener('mouseenter', function() { isPaused = true; carouselEl.classList.add('carousel-paused'); stopTimer(); });
    carouselEl.addEventListener('mouseleave', function() { isPaused = false; carouselEl.classList.remove('carousel-paused'); startTimer(); });
  }

  var tsx = 0;
  carouselEl.addEventListener('touchstart', function(e) { tsx = e.changedTouches[0].screenX; }, { passive: true });
  carouselEl.addEventListener('touchend', function(e) {
    var te = e.changedTouches[0].screenX;
    if (Math.abs(tsx - te) > 50) { goTo(tsx > te ? current - 1 : current + 1); startTimer(); }
  }, { passive: true });

  startTimer();

  /* Repaint carousel text on language switch */
  document.addEventListener('yuxin:i18n-change', function() {
    var lang = (typeof window.getSiteLang === 'function') ? window.getSiteLang() : getLang();
    track.querySelectorAll('.hero-carousel-slide').forEach(function(slide, i) {
      fillSlide(slide, slides[i], lang);
    });
  });
})();
