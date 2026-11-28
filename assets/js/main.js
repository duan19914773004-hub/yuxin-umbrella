document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll shadow
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Mobile menu toggle
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-links');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    // Close mobile menu on any nav link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Mobile dropdown toggle
  document.querySelectorAll('.nav-dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.parentElement.classList.toggle('open');
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Back to top
  const btt = document.querySelector('.btt');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Smooth scroll for anchor links (skip bare "#")
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const hash = a.getAttribute('href');
      if (hash.length <= 1) return; // skip bare "#"
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Product category filter (products.html only)
  const catList = document.querySelector('.products-sidebar .cat-list');
  if (catList) {
    catList.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href === '#') {
          e.preventDefault();
          // "All Products" — show all cards
          document.querySelectorAll('.product-card').forEach(card => {
            card.style.display = '';
          });
          catList.querySelectorAll('li').forEach(li => li.classList.remove('active'));
          link.closest('li').classList.add('active');
        } else if (href.startsWith('#cat-')) {
          e.preventDefault();
          const cat = href.replace('#cat-', '');
          document.querySelectorAll('.product-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            const matches = text.includes(cat) || text.includes(cat.replace('-', ' '));
            card.style.display = matches ? '' : 'none';
          });
          catList.querySelectorAll('li').forEach(li => li.classList.remove('active'));
          link.closest('li').classList.add('active');
        }
      });
    });
  }

  // Fade-in animation on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.product-card, .feat-card, .blog-card, .download-card, .data-card, .process-step, .cert-item, .testi-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    io.observe(el);
  });
  const style = document.createElement('style');
  style.textContent = '.animate-in{opacity:1!important;transform:translateY(0)!important;}';
  document.head.appendChild(style);

  // Floating WhatsApp button (B-style pill): append the "Chat with us" label.
  // Labels live here (not in i18n.js) because the label span is injected by JS.
  var WA_LABELS = {en:'Chat with us', zh:'联系我们', de:'Chatten Sie mit uns', es:'Chatea con nosotros', fr:'Discutez avec nous'};
  function updateWaLabel(){
    var lang = 'en';
    try { if (typeof window.getSiteLang === 'function') lang = window.getSiteLang() || 'en'; } catch(e) {}
    document.querySelectorAll('.wa-float .wa-label').forEach(function(sp){
      sp.textContent = WA_LABELS[lang] || WA_LABELS.en;
    });
  }
  document.querySelectorAll('.wa-float').forEach(function(btn){
    if (btn.querySelector('.wa-label')) return;
    var span = document.createElement('span');
    span.className = 'wa-label';
    span.textContent = WA_LABELS.en;
    btn.appendChild(span);
  });
  updateWaLabel();
  document.addEventListener('yuxin:i18n-change', updateWaLabel);

});

/* Certificates coverflow (About page) */
(function(){var f=document.getElementById('certFlow');if(!f)return;
var slides=[].slice.call(f.querySelectorAll('.cert-slide')),dots=f.querySelector('.cert-dots'),cap=f.querySelector('.cert-cap'),N=slides.length,act=0;
slides.forEach(function(_,i){var s=document.createElement('span');s.addEventListener('click',function(){go(i)});dots.appendChild(s)});
function render(){slides.forEach(function(sl,i){var p=((i-act)%N+N)%N;if(p>Math.floor(N/2))p-=N;sl.setAttribute('data-pos',Math.abs(p)>2?'hide':String(p));if(p===0){var c=sl.querySelector('.certs-cap-txt');cap.textContent=c?c.textContent:''}});[].forEach.call(dots.children,function(dt,i){dt.className=i===act?'on':''})}
function go(i){act=((i%N)+N)%N;render()}
f.querySelector('.cert-arrow.prev').addEventListener('click',function(){go(act-1)});
f.querySelector('.cert-arrow.next').addEventListener('click',function(){go(act+1)});
document.addEventListener('yuxin:i18n-change',function(){render()});
slides.forEach(function(sl,i){sl.addEventListener('click',function(){go(i)})});
var sx=null;f.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
f.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(act+(dx<0?1:-1));sx=null},{passive:true});
var cT=setInterval(function(){go(act+1)},4000);function cRe(){clearInterval(cT);cT=setInterval(function(){go(act+1)},4000)}f.addEventListener('mouseenter',function(){clearInterval(cT)});f.addEventListener('mouseleave',cRe);f.addEventListener('click',cRe);f.addEventListener('touchstart',function(){clearInterval(cT)},{passive:true});f.addEventListener('touchend',function(){setTimeout(cRe,3000)});render()})();

/* About team zoom gallery */
(function(){var g=document.getElementById('teamGallery');if(!g)return;
var slides=[].slice.call(g.querySelectorAll('.team-slide')),thumbs=[].slice.call(g.querySelectorAll('.team-thumb')),cap=g.querySelector('.team-cap-t'),num=g.querySelector('.team-cap-n');
function go(i){cur=i;slides.forEach(function(s,j){s.classList.toggle('on',j===i)});thumbs.forEach(function(t,j){t.classList.toggle('on',j===i)});cap.textContent=(typeof window.yuxinT==='function')?window.yuxinT(slides[i].getAttribute('data-cap')):slides[i].getAttribute('data-cap');num.textContent=(i+1)+' / '+slides.length}
var cur=0;function auto(){return setInterval(function(){go((cur+1)%slides.length)},4000)}var tT=auto();g.addEventListener('mouseenter',function(){clearInterval(tT)});g.addEventListener('mouseleave',function(){clearInterval(tT);tT=auto()});thumbs.forEach(function(t,i){t.addEventListener('click',function(){go(i);clearInterval(tT);tT=auto()})});document.addEventListener('yuxin:i18n-change',function(){cap.textContent=(typeof window.yuxinT==='function')?window.yuxinT(slides[cur].getAttribute('data-cap')):slides[cur].getAttribute('data-cap')})})();
/* About clients horizontal slider */
(function(){var s=document.getElementById('clientSlider');if(!s)return;
var track=s.querySelector('.client-track'),cards=[].slice.call(track.children),dots=s.querySelector('.client-dots'),idx=0;
function visible(){return window.innerWidth>=1024?3:(window.innerWidth>=640?2:1)}
function maxIdx(){return Math.max(0,cards.length-visible())}
function starts(){var v=visible(),out=[];for(var p=0;p*v<cards.length;p++){var st=Math.min(p*v,maxIdx());if(out.indexOf(st)<0)out.push(st)}return out}
function render(){var step=cards[0].offsetWidth+18;track.style.transform='translateX('+(-idx*step)+'px)';var st=starts();[].forEach.call(dots.children,function(dt,i){dt.className=st[i]===idx?'on':''});[].forEach.call(cards,function(c,i){c.classList.toggle('is-live',i===idx)})}
function buildDots(){dots.innerHTML='';starts().forEach(function(st){var sp=document.createElement('span');sp.addEventListener('click',function(){idx=st;render()});dots.appendChild(sp)});render()}
function next(){var st=starts(),n=st.filter(function(x){return x>idx});idx=n.length?n[0]:0;render()}
function prev(){var st=starts(),p=st.filter(function(x){return x<idx});idx=p.length?p[p.length-1]:st[st.length-1];render()}
s.querySelector('.client-arrow.next').addEventListener('click',next);
s.querySelector('.client-arrow.prev').addEventListener('click',prev);
var sx=null;s.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){dx<0?next():prev()}sx=null},{passive:true});
window.addEventListener('resize',function(){var st=starts().filter(function(x){return x<=idx});idx=st.length?st[st.length-1]:0;buildDots()});
var sT=setInterval(next,4000);function sRe(){clearInterval(sT);sT=setInterval(next,4000)}s.addEventListener('mouseenter',function(){clearInterval(sT)});s.addEventListener('mouseleave',sRe);s.addEventListener('click',sRe);s.addEventListener('touchstart',function(){clearInterval(sT)},{passive:true});s.addEventListener('touchend',function(){setTimeout(sRe,3000)});buildDots()})();
/* About clients section: scroll-in reveal for title/subtitle/slider (Ken Burns active card handled in render above) */
(function(){
  var sec=document.getElementById('clients');if(!sec)return;
  var h2=sec.querySelector('h2.sec-title'),sub=sec.querySelector('.about-sec-p'),sl=sec.querySelector('.client-slider');
  var items=[h2,sub,sl].filter(function(el){return el});if(!items.length)return;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('fx-in')});return}
  items.forEach(function(el,i){el.classList.add('fx-ready');el.style.transitionDelay=(i*90)+'ms'});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('fx-in');io.unobserve(en.target)}});
  },{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  items.forEach(function(el){io.observe(el)});
})();

/* ── FX rail (products.html): arrow paging + edge disable ── */
(function(){
  var rail=document.getElementById('fxRail');if(!rail)return;
  var prev=document.querySelector('.fx-arrow.prev'),next=document.querySelector('.fx-arrow.next');if(!prev||!next)return;
  function step(){var c=rail.querySelector('.fx-card');return c?c.getBoundingClientRect().width+18:310}
  function sync(){
    var max=rail.scrollWidth-rail.clientWidth-2;
    prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=max;
  }
  prev.addEventListener('click',function(){rail.scrollBy({left:-step(),behavior:'smooth'})});
  next.addEventListener('click',function(){rail.scrollBy({left:step(),behavior:'smooth'})});
  rail.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('resize',sync);
  sync();
})();

/* ── Category grid entrance reveal (shared by all category pages) ── */
(function(){
  var grids=document.querySelectorAll('.cat-prod-grid');if(!grids.length)return;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(grids,function(grid){
    var cards=[].slice.call(grid.querySelectorAll('.cat-prod-card'));if(!cards.length)return;
    if(reduced||!('IntersectionObserver' in window))return;
    grid.classList.add('fx-ready');
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        var el=en.target,i=cards.indexOf(el);
        el.style.transitionDelay=Math.min(i*60,360)+'ms';
        el.classList.add('fx-in');
        setTimeout(function(){el.classList.add('fx-done');el.style.transitionDelay=''},850);
        io.unobserve(el);
      });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    cards.forEach(function(c){io.observe(c)});
  });
})();

/* ---------- Contact form → WhatsApp inquiry (global for onsubmit) ---------- */
window.handleContact = function (e) {
  e.preventDefault();
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  if (!form) return false;
  var T = window.yuxinT || function (k) { return k; };
  var data = new FormData(form);
  var get = function (k) { return (data.get(k) || '').toString().trim(); };
  var name = get('name'), email = get('email'), msg = get('message');
  if (!name || !email || !msg) {
    if (status) {
      status.textContent = T('contact.form_error_missing');
      status.className = 'form-status error';
    }
    return false;
  }
  var lines = [
    '=== Website Inquiry ===',
    'Name: ' + name,
    'Email: ' + email
  ];
  if (get('company')) lines.push('Company: ' + get('company'));
  if (get('phone')) lines.push('Phone: ' + get('phone'));
  if (get('product')) lines.push('Product Interest: ' + get('product'));
  lines.push('', 'Message:', msg);
  var text = lines.join('\n');

  /* Primary channel: WhatsApp with pre-filled inquiry */
  window.open('https://wa.me/8618720824953?text=' + encodeURIComponent(text), '_blank', 'noopener');

  /* Fallback channel: email link */
  var mailto = 'mailto:Luna@yuxin-umbrella.com?subject=' + encodeURIComponent('Umbrella Inquiry from ' + name) + '&body=' + encodeURIComponent(text);
  if (status) {
    status.innerHTML = T('contact.form_ok') +
      ' <a class="form-status-mailto" href="' + mailto + '">' + T('contact.form_ok_email') + '</a>';
    status.className = 'form-status success';
  }
  form.reset();
  return false;
};
