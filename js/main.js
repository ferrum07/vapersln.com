// =========================================================
// VAPERS LN — JS compartido en todas las páginas
// =========================================================

// ---------- Animación de aparición al hacer scroll ----------
// Declarado antes del age gate porque unlockSite() puede ejecutarse
// inmediatamente al cargar si la edad ya se confirmó en esta sesión.
let revealStarted = false;
function initReveal() {
  if (revealStarted) return;
  revealStarted = true;
  let pending = Array.from(document.querySelectorAll('.reveal'));
  if (!pending.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pending.forEach(el => el.classList.add('is-visible'));
    return;
  }
  function check() {
    const vh = window.innerHeight;
    pending = pending.filter(el => {
      const r = el.getBoundingClientRect();
      if (r.top < vh - 30 && r.bottom > 0) {
        el.classList.add('is-visible');
        return false;
      }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    }
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check, { passive: true });
  check();
}

// ---------- Age gate ----------
const ageGate = document.getElementById('age-gate');
const ageBlocked = document.getElementById('age-blocked');
const site = document.getElementById('site');

function unlockSite() {
  if (ageGate) ageGate.classList.add('hidden');
  if (site) site.classList.remove('hidden');
  document.body.style.overflow = '';
  initReveal();
}

if (sessionStorage.getItem('vln_age_ok') === '1') {
  unlockSite();
} else if (ageGate) {
  document.body.style.overflow = 'hidden';
}

const ageYes = document.getElementById('age-yes');
const ageNo = document.getElementById('age-no');
if (ageYes) {
  ageYes.addEventListener('click', () => {
    sessionStorage.setItem('vln_age_ok', '1');
    unlockSite();
  });
}
if (ageNo) {
  ageNo.addEventListener('click', () => {
    ageGate.classList.add('hidden');
    ageBlocked.classList.remove('hidden');
  });
}

// ---------- Menú móvil ----------
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));
}

// ---------- Resaltar página activa en el nav ----------
// Usa endsWith en vez de comparar la ruta completa: en file:// el pathname
// incluye la unidad de disco (ej. /C:/Users/.../catalogo/index.html).
function currentPageKey() {
  const path = decodeURIComponent(location.pathname).replace(/\\/g, '/').toLowerCase();
  if (path.endsWith('/catalogo/') || path.endsWith('/catalogo/index.html')) return 'catalogo';
  if (path.endsWith('/nosotros/') || path.endsWith('/nosotros/index.html')) return 'nosotros';
  if (path.endsWith('/contacto/') || path.endsWith('/contacto/index.html')) return 'contacto';
  if (path.endsWith('/condiciones/') || path.endsWith('/condiciones/index.html')) return 'condiciones';
  if (path.endsWith('/') || path.endsWith('/index.html')) return 'inicio';
  return '';
}
document.querySelectorAll('[data-nav]').forEach(a => {
  if (a.dataset.nav === currentPageKey()) a.classList.add('is-active');
});

// ---------- Acordeón FAQ ----------
document.querySelectorAll('.accordion__item').forEach(item => {
  const q = item.querySelector('.accordion__q');
  const a = item.querySelector('.accordion__a');
  q.setAttribute('aria-expanded', 'false');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('is-open');
      i.querySelector('.accordion__a').style.maxHeight = null;
      i.querySelector('.accordion__q').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('is-open');
      a.style.maxHeight = a.scrollHeight + 'px';
      q.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---------- Año footer ----------
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});
// Compatibilidad con el id antiguo
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
