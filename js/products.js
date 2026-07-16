// ---------- Datos de ejemplo del catálogo ----------
// Sustituye estos productos por los reales cuando los tengas.
const IG_USER = 'vapersln';
const IG_BASE = `https://instagram.com/${IG_USER}`;

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Elf Bar BC5000',
    brand: 'Elf Bar',
    category: 'desechables',
    emoji: '🍓',
    desc: 'Desechable de gran autonomía, sabor a fresa con hielo. Hasta 5000 caladas.',
    price: 12,
    stock: 'in'
  },
  {
    id: 'p2',
    name: 'Lost Mary OS4000',
    brand: 'Lost Mary',
    category: 'desechables',
    emoji: '🍇',
    desc: 'Desechable compacto, sabor uva mentolada. Diseño ligero y potente.',
    price: 11,
    stock: 'low'
  },
  {
    id: 'p3',
    name: 'Voopoo Argus Air',
    brand: 'Voopoo',
    category: 'pods',
    emoji: '🔋',
    desc: 'Kit pod recargable, batería de 900mAh, compatible con múltiples resistencias.',
    price: 28,
    stock: 'in'
  },
  {
    id: 'p4',
    name: 'Uwell Caliburn G3',
    brand: 'Uwell',
    category: 'pods',
    emoji: '⚡',
    desc: 'Pod system clásico, ajuste de flujo de aire y sabor muy fiel.',
    price: 25,
    stock: 'in'
  },
  {
    id: 'p5',
    name: 'E-líquido Mango Ice 50ml',
    brand: 'Nasty Juice',
    category: 'liquidos',
    emoji: '🥭',
    desc: 'Líquido 70/30 sabor mango helado, ideal para pods y mods.',
    price: 9,
    stock: 'in'
  },
  {
    id: 'p6',
    name: 'E-líquido Tabaco Clásico 30ml',
    brand: 'VLN Blends',
    category: 'liquidos',
    emoji: '🍂',
    desc: 'Sabor tabaco tradicional, sin dulzor, ideal para exfumadores.',
    price: 7,
    stock: 'out'
  },
  {
    id: 'p7',
    name: 'Pack resistencias 0.6Ω',
    brand: 'Uwell',
    category: 'accesorios',
    emoji: '🧩',
    desc: 'Pack de 4 resistencias de repuesto, compatibles con Caliburn G-series.',
    price: 10,
    stock: 'in'
  },
  {
    id: 'p8',
    name: 'Cable USB-C carga rápida',
    brand: 'Genérico',
    category: 'accesorios',
    emoji: '🔌',
    desc: 'Cable de carga reforzado, compatible con la mayoría de pods recargables.',
    price: 5,
    stock: 'in'
  },
];

const STOCK_LABEL = { in: 'Disponible', low: 'Pocas unidades', out: 'Agotado' };

function categoryLabel(cat) {
  return {
    desechables: 'Desechable',
    pods: 'Pod / Kit',
    liquidos: 'Líquido',
    accesorios: 'Accesorio'
  }[cat] || cat;
}

function productCardHTML(p) {
  return `
    <div class="card__media">
      <span class="stock-tag ${p.stock}">${STOCK_LABEL[p.stock]}</span>
      <span>${p.emoji}</span>
    </div>
    <div class="card__body">
      <span class="card__cat">${categoryLabel(p.category)}</span>
      <h3 class="card__title">${p.name}</h3>
      <p class="card__brand">${p.brand}</p>
      <div class="card__foot">
        <div class="card__price">${p.price}€ <small>orientativo</small></div>
        <span class="card__link">Ver más →</span>
      </div>
    </div>
  `;
}

function buildCard(p) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = productCardHTML(p);
  card.addEventListener('click', () => openModal(p));
  return card;
}

// ---------- Catálogo completo (página /catalogo/) ----------
const grid = document.getElementById('product-grid');
if (grid) {
  function renderProducts(filter = 'all') {
    grid.innerHTML = '';
    const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    list.forEach(p => grid.appendChild(buildCard(p)));
  }
  renderProducts();

  const filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      filters.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProducts(btn.dataset.filter);
    });
  }
}

// ---------- Destacados (teaser en inicio) ----------
const featuredGrid = document.getElementById('featured-grid');
if (featuredGrid) {
  const featured = PRODUCTS.filter(p => p.stock !== 'out').slice(0, 4);
  featured.forEach(p => featuredGrid.appendChild(buildCard(p)));
}

// ---------- Modal producto ----------
const modal = document.getElementById('product-modal');
if (modal) {
  const modalMedia = document.getElementById('modal-media');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalBrand = document.getElementById('modal-brand');
  const modalDesc = document.getElementById('modal-desc');
  const modalPrice = document.getElementById('modal-price');
  const modalCta = document.getElementById('modal-cta');

  window.openModal = function (p) {
    modalMedia.textContent = p.emoji;
    modalCategory.textContent = categoryLabel(p.category);
    modalTitle.textContent = p.name;
    modalBrand.textContent = p.brand;
    modalDesc.textContent = p.desc;
    modalPrice.innerHTML = `${p.price}€ <small>${STOCK_LABEL[p.stock]} · precio orientativo, confirmar por Instagram</small>`;
    modalCta.href = `${IG_BASE}/`;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
} else {
  // Si no hay modal en la página (no debería ocurrir), evita errores.
  window.openModal = function () {};
}
