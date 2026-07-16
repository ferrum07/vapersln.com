// ---------- Age gate (compartido en todas las páginas) ----------
const ageGate = document.getElementById('age-gate');
const ageBlocked = document.getElementById('age-blocked');
const site = document.getElementById('site');

function unlockSite() {
  if (ageGate) ageGate.classList.add('hidden');
  if (site) site.classList.remove('hidden');
  document.body.style.overflow = '';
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
  navToggle.addEventListener('click', () => nav.classList.toggle('is-open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));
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
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    document.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('is-open');
      i.querySelector('.accordion__a').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('is-open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// ---------- Año footer ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
