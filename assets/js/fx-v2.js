/* YuXin FX v2 — 动效层（详见 fx-v2.css 头注释） */
(function () {
  'use strict';
  var REDUCED = false;
  try { REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var FINE = false;
  try { FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) {}

  /* ================= A. Hero：电影感光束（方案4） ================= */
  function initHeroCine() {
    var hero = document.getElementById('heroCarousel');
    if (!hero || REDUCED) return;
    if (!hero.querySelector('.fx-vig')) {
      var vig = document.createElement('div');
      vig.className = 'fx-vig';
      hero.appendChild(vig);
    }
    if (!hero.querySelector('.fx-beam')) {
      var beam = document.createElement('div');
      beam.className = 'fx-beam';
      hero.appendChild(beam);
    }
  }

  function init() {
  [initHeroCine, initStatsCounter, initCards, initSectionTitles, initCtaFx].forEach(function (f) {
    try { f(); } catch (e) { (window.__fxErrors = window.__fxErrors || []).push(f.name + ': ' + e.message); }
  });
}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

/* ================= B. Stats 霓虹计数 ================= */
function initStatsCounter() {
  var stats = document.querySelector('.stats');
  if (!stats || REDUCED) return;
  var nums = stats.querySelectorAll('.sn');
  nums.forEach(function (el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^([\d,]+)(\+?)$/);
    if (m) {
      el.dataset.to = m[1].replace(/,/g, '');
      el.dataset.suf = m[2];
      el.dataset.mode = 'num';
    } else if (/^1M$/.test(raw)) {
      el.dataset.to = '1000000'; el.dataset.mode = 'abbr';
    } else {
      el.dataset.mode = 'static';   // 未知格式则不动画
    }
  });
  function run(el) {
    var to = +el.dataset.to, suf = el.dataset.suf || '', mode = el.dataset.mode;
    if (mode === 'static' || !to) return;
    var t0 = null, dur = 1500;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1); p = 1 - Math.pow(1 - p, 3);
      var v = Math.round(to * p);
      if (mode === 'abbr') {
        el.textContent = p < 1 ? Math.round(v / 1000) + 'K' : '1M';
      } else {
        el.textContent = v.toLocaleString('en-US') + (p === 1 ? suf : '');
      }
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: .5 });
  nums.forEach(function (el) { obs.observe(el); });
}

/* ================= C. 产品卡 3D 倾斜 + 高光 + 交错入场 ================= */
function initCards() {
  var cards = document.querySelectorAll('.prod-card,.cat-prod-card');
  if (!cards.length) return;
  if (!REDUCED && FINE) {
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = 'translateY(-8px) rotateY(' + ((x - .5) * 14) + 'deg) rotateX(' + ((.5 - y) * 10) + 'deg)';
        card.style.setProperty('--fxmx', (x * 100) + '%');
        card.style.setProperty('--fxmy', (y * 100) + '%');
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }
  if (!REDUCED) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var i = Array.prototype.indexOf.call(cards, e.target);
          e.target.classList.add('fx-pre');
          setTimeout(function () { e.target.classList.add('fx-in'); }, (i % 4) * 110);
          io.unobserve(e.target);
        }
      });
    }, { threshold: .18 });
    cards.forEach(function (c) { io.observe(c); });
  }
}

/* ================= E. 板块标题 v3 ================= */
function initSectionTitles() {
  var titles = document.querySelectorAll('.sec-title');
  if (!titles.length) return;
  titles.forEach(function (t) {
    if (t.dataset.fxDone) return;
    t.dataset.fxDone = '1';
    /* 幽灵字放父级（.sec-center），不进 data-i18n 元素内部，避免被 i18n observer 改写 */
    var center = t.closest('.sec-center');
    if (center) {
      center.style.position = 'relative';
      var ghost = document.createElement('span');
      ghost.className = 'fx-ghost';
      ghost.textContent = t.textContent.toUpperCase();
      center.appendChild(ghost);
    }
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var host = e.target.closest('.section') || e.target.parentElement;
        host.classList.add('fx-arm');
        host.classList.toggle('fx-go', e.isIntersecting);
      });
    }, { threshold: .5 });
    obs.observe(t);
  });
}

/* ================= F. CTA 粒子 + 磁吸按钮 ================= */
function initCtaFx() {
  if (REDUCED) return;
  var zones = document.querySelectorAll('.cta-section,.cat-cta');
  zones.forEach(function (z) {
    var n = Math.min(14, Math.floor(z.offsetWidth / 90)) || 8;
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      d.className = 'fx-dot';
      d.style.left = (Math.random() * 100) + '%';
      d.style.animation = 'fx-cta-rise ' + (4 + Math.random() * 5) + 's linear infinite';
      d.style.animationDelay = (Math.random() * 6) + 's';
      d.style.opacity = .2 + Math.random() * .5;
      z.appendChild(d);
    }
    if (FINE) {
      var btns = z.querySelectorAll('.btn');
      btns.forEach(function (b) {
        z.addEventListener('mousemove', function (e) {
          var r = b.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          var dist = Math.hypot(dx, dy);
          b.style.transform = dist < 170 ? 'translate(' + dx * .25 + 'px,' + dy * .25 + 'px)' : '';
        });
      });
      z.addEventListener('mouseleave', function () {
        btns.forEach(function (b) { b.style.transform = ''; });
      });
    }
  });
}
})();