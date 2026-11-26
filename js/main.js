/* =========================================================
   Restaurant / Café demo — designed by Raymelz
   Shared layout, animations and interactions
   ========================================================= */

const ICON = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 11h18a9 9 0 01-18 0z"/><path d="M12 2v3M8 4l1 2.5M16 4l-1 2.5M2 20h20"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M10 17h10"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12l5 5L20 7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.8 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.8 15.1V8.9L15.5 12z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 01-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zm8.4-18.2A11.8 11.8 0 001.7 17.8L0 24l6.3-1.7a11.8 11.8 0 005.7 1.4A11.8 11.8 0 0020.4 3.6z"/></svg>',
  chilli: '<svg viewBox="0 0 24 24"><path d="M19 4c-1 0-2 1-2 2-4 0-9 4-12 13 6-2 13-7 14-12 1 0 2-1 2-2l-2-1z" fill="#d9552b"/><path d="M17 6c0-1 1-2 2-2" stroke="#2f5d3a" stroke-width="2" fill="none"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z" fill="#3f7a4c"/><path d="M5 19L14 10" stroke="#9fd0a8" stroke-width="1.2"/></svg>',
  seed: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="4" ry="8" fill="#f0a43a"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" fill="#ffc46b"/></svg>'
};

function header(page) {
  const a = p => (p === page ? ' class="active"' : '');
  return `
  <header class="header" id="header"><div class="wrap">
    <a href="index.html" class="logo"><span class="logo-mark">${ICON.logo}</span><span><b>Your Restaurant</b><small>Kitchen &amp; Café</small></span></a>
    <ul class="nav" id="nav">
      <li><a href="index.html"${a('home')}>Home</a></li>
      <li><a href="menu.html"${a('menu')}>Menu</a></li>
      <li><a href="about.html"${a('about')}>Our Story</a></li>
      <li><a href="gallery.html"${a('gallery')}>Gallery</a></li>
      <li><a href="reservation.html"${a('reservation')}>Contact</a></li>
    </ul>
    <a href="reservation.html" class="btn btn-gold">Book a Table</a>
    <button class="menu-toggle" id="menuToggle" aria-label="Open menu">${ICON.menu}</button>
  </div></header>`;
}

function footer() {
  return `
  <footer class="footer">
    <div class="wrap">
      <div class="f-grid">
        <div class="f-about">
          <a href="index.html" class="logo"><span class="logo-mark">${ICON.logo}</span><span><b>Your Restaurant</b><small>Kitchen &amp; Café</small></span></a>
          <p>A short line about your restaurant goes here: your cuisine, your vibe and why guests keep coming back.</p>
          <div class="socials">
            <a href="#" aria-label="Instagram">${ICON.ig}</a><a href="#" aria-label="Facebook">${ICON.fb}</a><a href="#" aria-label="YouTube">${ICON.yt}</a>
          </div>
        </div>
        <div class="f-col"><h4>Explore</h4><ul>
          <li><a href="menu.html">Our Menu</a></li><li><a href="about.html">Our Story</a></li>
          <li><a href="gallery.html">Gallery</a></li><li><a href="reservation.html">Book a Table</a></li><li><a href="reservation.html">Private Events</a></li></ul></div>
        <div class="f-col"><h4>Opening Hours</h4><ul>
          <li>Mon – Thu: 11 AM – 11 PM</li><li>Fri – Sat: 11 AM – 12 AM</li><li>Sunday: 9 AM – 11 PM</li><li style="color:var(--saffron)">Sunday brunch from 9 AM</li></ul></div>
        <div class="f-col"><h4>Stay in Touch</h4><ul>
          <li>+91 98765 43210</li><li>hello@yourrestaurant.com</li><li>Your Street, Your City</li></ul>
          <form class="newsletter" onsubmit="event.preventDefault();toast('Subscribed! Watch your inbox for offers.');this.reset()">
            <input type="email" required placeholder="Email for offers"><button aria-label="Subscribe">${ICON.arrow}</button></form>
        </div>
      </div>
    </div>
    <div class="f-big">Your Restaurant</div>
    <div class="f-bottom"><div class="wrap" style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;width:100%">
      <span>© ${new Date().getFullYear()} Your Restaurant Name. All rights reserved.</span>
      <span>Demo website designed &amp; developed by <a href="https://raymelz.com/" target="_blank" rel="noopener">Raymelz</a></span>
    </div></div>
  </footer>`;
}

function extras() {
  return `
  <a class="wa" href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20book%20a%20table" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.wa}</a>
  <button class="to-top" id="toTop" aria-label="Back to top">${ICON.up}</button>
  <div class="toast" id="toast">${ICON.check}<span></span></div>
  <div class="ribbon" id="ribbon">
    <span class="r-text"><b>Demo website by Raymelz.</b> <span>Want a site like this for your restaurant?</span></span>
    <a class="r-go" href="https://wa.me/918681069650?text=Hi%20Raymelz%2C%20I%20saw%20your%20restaurant%20demo%20website.%20I'd%20like%20one%20for%20my%20restaurant." target="_blank" rel="noopener">WhatsApp us</a>
    <button aria-label="Hide" id="ribbonClose">${ICON.close.replace('<svg', '<svg width="14" height="14"')}</button>
  </div>
  <div class="lightbox" id="lightbox">
    <button class="lb-close" aria-label="Close">${ICON.close}</button>
    <button class="lb-prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
    <img alt="">
    <button class="lb-next" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>`;
}

/* ---------- Mount shared layout ---------- */
const page = document.body.dataset.page;
document.getElementById('site-header').outerHTML = header(page);
document.getElementById('site-footer').outerHTML = footer() + extras();

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Preloader ---------- */
addEventListener('load', () => setTimeout(() => $('.preloader')?.classList.add('done'), 350));
setTimeout(() => $('.preloader')?.classList.add('done'), 1500);

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
$$('[data-add]').forEach(b => b.addEventListener('click', () => toast(`${b.dataset.add} added to your order`)));

/* ---------- Header: scroll state + mobile menu ---------- */
const headerEl = $('#header'), nav = $('#nav'), toggle = $('#menuToggle'), toTop = $('#toTop');
const onScroll = () => {
  headerEl.classList.toggle('scrolled', scrollY > 40);
  toTop.classList.toggle('show', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  headerEl.classList.toggle('menu-open', open);
  toggle.innerHTML = open ? ICON.close : ICON.menu;
  document.body.style.overflow = open ? 'hidden' : '';
});
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Raymelz ribbon ---------- */
const ribbon = $('#ribbon');
try { if (sessionStorage.getItem('ribbonHidden')) ribbon.classList.add('hide'); } catch (e) {}
$('#ribbonClose').addEventListener('click', () => {
  ribbon.classList.add('hide');
  try { sessionStorage.setItem('ribbonHidden', '1'); } catch (e) {}
});

/* ---------- Hero slideshow ---------- */
const slides = $$('.hero-slides div'), dots = $$('.hero-dots button');
if (slides.length) {
  let cur = 0, timer;
  const go = n => {
    slides[cur].classList.remove('on'); dots[cur]?.classList.remove('on');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('on'); dots[cur]?.classList.add('on');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); auto(); }));
  auto();
}

/* ---------- Floating spices ---------- */
const spices = $('.spices');
if (spices && !reduceMotion) {
  const kinds = [ICON.leaf, ICON.chilli, ICON.seed, ICON.star, ICON.leaf, ICON.seed];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('i');
    s.innerHTML = kinds[i % kinds.length];
    const size = 12 + Math.random() * 16;
    s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${14 + Math.random() * 14}s;animation-delay:${-Math.random() * 20}s`;
    spices.appendChild(s);
  }
}

/* ---------- Scroll reveal (with auto-stagger inside [data-stagger]) ---------- */
$$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => {
  c.classList.add('reveal');
  c.style.setProperty('--d', `${i * 0.12}s`);
}));
const countUp = el => {
  const end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
  const tick = t => {
    const p = Math.min((t - t0) / dur, 1), v = end * (1 - Math.pow(1 - p, 3));
    el.textContent = (end % 1 ? v.toFixed(1) : Math.round(v).toLocaleString('en-IN')) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add('in');
  if (en.target.dataset.count) countUp(en.target);
  io.unobserve(en.target);
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal, [data-count]').forEach(el => io.observe(el));

/* ---------- 3D tilt on dish cards ---------- */
if (matchMedia('(hover: hover)').matches && !reduceMotion) {
  $$('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      card.style.transition = 'transform .15s ease-out, background .4s';
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1), background .4s';
      card.style.transform = '';
    });
  });
}

/* ---------- Parallax + scroll-rotating plate ---------- */
const parallax = $$('.parallax'), spinPlate = $('[data-scroll-spin]');
if ((parallax.length || spinPlate) && !reduceMotion) {
  let ticking = false;
  const update = () => {
    parallax.forEach(p => {
      const r = p.parentElement.getBoundingClientRect();
      p.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.25}px)`;
    });
    if (spinPlate) {
      const r = spinPlate.getBoundingClientRect();
      spinPlate.style.transform = `rotate(${(innerHeight - r.top) * 0.18}deg)`;
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

/* ---------- Today's special countdown (to midnight) ---------- */
const cd = $('#countdown');
if (cd) {
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
    const s = Math.floor((end - now) / 1000);
    cd.querySelector('[data-h]').textContent = pad(Math.floor(s / 3600));
    cd.querySelector('[data-m]').textContent = pad(Math.floor((s % 3600) / 60));
    cd.querySelector('[data-s]').textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Menu tabs + veg filter ---------- */
const tabs = $$('.menu-tabs button');
let diet = 'all';
const applyDiet = () => $$('.m-item').forEach(m => m.classList.toggle('hide', diet !== 'all' && m.dataset.diet !== diet));
tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(x => x.classList.remove('on'));
  t.classList.add('on');
  $$('.menu-panel').forEach(p => {
    const on = p.dataset.panel === t.dataset.tab;
    p.classList.toggle('on', on);
    if (on) [...p.children].forEach((c, i) => { c.style.animationDelay = `${i * 0.07}s`; });
  });
}));
$$('.diet-toggle button').forEach(b => b.addEventListener('click', () => {
  $$('.diet-toggle button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  diet = b.dataset.diet;
  applyDiet();
}));
$$('.menu-panel.on').forEach(p => [...p.children].forEach((c, i) => { c.style.animationDelay = `${i * 0.07}s`; }));

/* ---------- Testimonials slider ---------- */
const testis = $$('.testi'), tDots = $$('.testi-dots button');
if (testis.length) {
  let cur = 0, timer;
  const go = n => {
    testis[cur].classList.remove('on'); tDots[cur].classList.remove('on');
    cur = (n + testis.length) % testis.length;
    testis[cur].classList.add('on'); tDots[cur].classList.add('on');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5500); };
  tDots.forEach((d, i) => d.addEventListener('click', () => { go(i); auto(); }));
  auto();
}

/* ---------- Gallery filter + lightbox ---------- */
$$('.g-filters button').forEach(b => b.addEventListener('click', () => {
  $$('.g-filters button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  $$('.g-item').forEach(g => g.classList.toggle('hide', b.dataset.filter !== 'all' && g.dataset.cat !== b.dataset.filter));
}));
const lb = $('#lightbox'), lbImg = lb.querySelector('img');
let lbList = [], lbIdx = 0;
const lbShow = i => {
  lbIdx = (i + lbList.length) % lbList.length;
  lbImg.src = lbList[lbIdx].dataset.full || lbList[lbIdx].querySelector('img').src;
  lbImg.style.animation = 'none'; lbImg.offsetHeight; lbImg.style.animation = '';
};
$$('.g-item').forEach(g => g.addEventListener('click', () => {
  lbList = $$('.g-item:not(.hide)');
  lb.classList.add('show');
  lbShow(lbList.indexOf(g));
}));
lb.querySelector('.lb-close').addEventListener('click', () => lb.classList.remove('show'));
lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); lbShow(lbIdx - 1); });
lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); lbShow(lbIdx + 1); });
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('show'); });
addEventListener('keydown', e => {
  if (!lb.classList.contains('show')) return;
  if (e.key === 'Escape') lb.classList.remove('show');
  if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
  if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
});

/* ---------- Reservation form ---------- */
const dateInput = $('#bookDate');
if (dateInput) {
  const d = new Date(), iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = iso; dateInput.value = iso;
}
const todayRow = $(`.hours li[data-day="${new Date().getDay()}"]`);
todayRow?.classList.add('today');
// Demo forms: no backend. Connect Web3Forms / Formspree when going live.
$$('.js-form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const name = f.querySelector('[name=name]')?.value.split(' ')[0];
  const ok = f.nextElementSibling;
  if (name && ok) ok.querySelector('h3').textContent = `Table requested, ${name}!`;
  f.classList.add('sent');
  ok?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}));
