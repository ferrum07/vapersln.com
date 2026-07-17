// =========================================================
// VAPERS LN — Catálogo de productos
// Sustituye estos productos por los reales cuando los tengas.
// Campos: specs (chips informativos en la ficha), isNew (etiqueta "Nuevo"),
// stock: 'in' | 'low' | 'out'
// =========================================================
const IG_USER = 'vapersln';
const IG_BASE = `https://instagram.com/${IG_USER}`;

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Elf Bar BC5000',
    brand: 'Elf Bar',
    category: 'desechables',
    emoji: '🍓',
    desc: 'Desechable de gran autonomía con sabor a fresa con hielo. Vapor denso, tiro suave y batería recargable para aprovechar todo el líquido.',
    specs: ['5000 caladas', '13 ml', 'Recargable USB-C', 'Fresa Ice'],
    price: 12,
    stock: 'in',
    isNew: false
  },
  {
    id: 'p2',
    name: 'Lost Mary OS4000',
    brand: 'Lost Mary',
    category: 'desechables',
    emoji: '🍇',
    desc: 'Desechable compacto con sabor a uva mentolada. Diseño ergonómico, ligero y con una producción de sabor muy constante de principio a fin.',
    specs: ['4000 caladas', '10 ml', 'Uva mentol'],
    price: 11,
    stock: 'low',
    isNew: false
  },
  {
    id: 'p3',
    name: 'Waka SoPro PA10000',
    brand: 'Waka (Relx)',
    category: 'desechables',
    emoji: '🫐',
    desc: 'Uno de los desechables más potentes del catálogo: pantalla de nivel de batería y líquido, doble malla y sabor a frutos azules helados.',
    specs: ['10000 caladas', 'Pantalla LED', 'Doble malla', 'Blueberry Ice'],
    price: 15,
    stock: 'in',
    isNew: true
  },
  {
    id: 'p4',
    name: 'Voopoo Argus Air',
    brand: 'Voopoo',
    category: 'pods',
    emoji: '🔋',
    desc: 'Kit pod recargable con batería de 900 mAh y doble sistema de activación (botón o calada). Compatible con varias resistencias PnP.',
    specs: ['900 mAh', 'Cartucho 3.8 ml', 'Resistencias PnP'],
    price: 28,
    stock: 'in',
    isNew: false
  },
  {
    id: 'p5',
    name: 'Uwell Caliburn G3',
    brand: 'Uwell',
    category: 'pods',
    emoji: '⚡',
    desc: 'La evolución del pod más vendido de Uwell: ajuste de flujo de aire, sabor muy fiel y construcción premium en aluminio.',
    specs: ['900 mAh', '25 W', 'Ajuste de airflow', 'Carga rápida'],
    price: 25,
    stock: 'in',
    isNew: false
  },
  {
    id: 'p6',
    name: 'Vaporesso XROS 4',
    brand: 'Vaporesso',
    category: 'pods',
    emoji: '💠',
    desc: 'Pod ultrafino con pantalla, sabor excelente con los cartuchos XROS y batería de 1000 mAh. Ideal tanto para empezar como para el día a día.',
    specs: ['1000 mAh', 'Pantalla', 'Cartuchos XROS', 'MTL/RDL'],
    price: 27,
    stock: 'in',
    isNew: true
  },
  {
    id: 'p7',
    name: 'E-líquido Mango Ice 50ml',
    brand: 'Nasty Juice',
    category: 'liquidos',
    emoji: '🥭',
    desc: 'Líquido 70/30 con sabor a mango maduro y golpe de frescor. Perfecto para pods y equipos de vapor directo.',
    specs: ['50 ml', '70VG/30PG', 'Sin nicotina (añadir shot)'],
    price: 9,
    stock: 'in',
    isNew: false
  },
  {
    id: 'p8',
    name: 'E-líquido Tabaco Clásico 30ml',
    brand: 'VLN Blends',
    category: 'liquidos',
    emoji: '🍂',
    desc: 'Sabor a tabaco tradicional sin dulzor añadido. La opción favorita de exfumadores que buscan algo sobrio y fiel.',
    specs: ['30 ml', '50VG/50PG', 'Perfil tabaco seco'],
    price: 7,
    stock: 'out',
    isNew: false
  },
  {
    id: 'p9',
    name: 'Sales de nicotina Berry Mix 10ml',
    brand: 'Bar Salts',
    category: 'liquidos',
    emoji: '🍒',
    desc: 'Sales de nicotina con mezcla de frutos rojos, entrada suave en garganta y absorción rápida. Formato listo para usar en cualquier pod.',
    specs: ['10 ml', '20 mg/ml', '50VG/50PG'],
    price: 6,
    stock: 'in',
    isNew: true
  },
  {
    id: 'p10',
    name: 'Pack resistencias 0.6Ω (x4)',
    brand: 'Uwell',
    category: 'accesorios',
    emoji: '🧩',
    desc: 'Pack de 4 resistencias de repuesto de 0.6 ohmios, compatibles con toda la serie Caliburn G. Sabor limpio y buena duración.',
    specs: ['4 unidades', '0.6 Ω', 'Serie Caliburn G'],
    price: 10,
    stock: 'in',
    isNew: false
  },
  {
    id: 'p11',
    name: 'Cartuchos XROS 0.8Ω (x4)',
    brand: 'Vaporesso',
    category: 'accesorios',
    emoji: '🧪',
    desc: 'Cartuchos de repuesto para toda la familia XROS. Malla de 0.8 ohmios, llenado lateral y antifugas.',
    specs: ['4 unidades', '0.8 Ω', '2 ml', 'Familia XROS'],
    price: 12,
    stock: 'low',
    isNew: false
  },
  {
    id: 'p12',
    name: 'Cable USB-C carga rápida',
    brand: 'Genérico',
    category: 'accesorios',
    emoji: '🔌',
    desc: 'Cable de carga reforzado de 1 metro, compatible con la gran mayoría de pods y desechables recargables.',
    specs: ['1 m', 'USB-C', 'Reforzado'],
    price: 5,
    stock: 'in',
    isNew: false
  },
];

const STOCK_LABEL = { in: 'Disponible', low: 'Pocas unidades', out: 'Agotado' };

const CATEGORY_META = {
  desechables: { label: 'Desechable', tint: 'rgba(61,139,255,.2)' },
  pods:        { label: 'Pod / Kit',  tint: 'rgba(168,85,247,.2)' },
  liquidos:    { label: 'Líquido',    tint: 'rgba(217,70,239,.18)' },
  accesorios:  { label: 'Accesorio',  tint: 'rgba(52,211,153,.16)' },
};

function categoryLabel(cat) {
  return (CATEGORY_META[cat] || {}).label || cat;
}
function categoryTint(cat) {
  return (CATEGORY_META[cat] || {}).tint || 'rgba(61,139,255,.16)';
}

function productCardHTML(p) {
  return `
    <div class="card__media" style="--cat-tint:${categoryTint(p.category)}">
      <span class="stock-tag ${p.stock}">${STOCK_LABEL[p.stock]}</span>
      ${p.isNew ? '<span class="new-tag">NUEVO</span>' : ''}
      <span aria-hidden="true">${p.emoji}</span>
    </div>
    <div class="card__body">
      <span class="card__cat">${categoryLabel(p.category)}</span>
      <h3 class="card__title">${p.name}</h3>
      <p class="card__brand">${p.brand}</p>
      <div class="card__foot">
        <div class="card__price">${p.price}€ <small>precio orientativo</small></div>
        <span class="card__link">Ver ficha →</span>
      </div>
    </div>
  `;
}

function buildCard(p) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.setAttribute('aria-haspopup', 'dialog');
  card.innerHTML = productCardHTML(p);
  card.addEventListener('click', () => openModal(p));
  return card;
}

// ---------- Catálogo completo (página /catalogo/) ----------
const grid = document.getElementById('product-grid');
if (grid) {
  const filters = document.getElementById('filters');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const resultsCount = document.getElementById('results-count');

  const state = { filter: 'all', query: '', sort: 'default' };

  // Permite enlazar directamente a una categoría: catalogo/?cat=pods
  const catParam = new URLSearchParams(location.search).get('cat');
  if (catParam && CATEGORY_META[catParam]) state.filter = catParam;

  function getVisibleProducts() {
    let list = PRODUCTS.slice();
    if (state.filter !== 'all') list = list.filter(p => p.category === state.filter);
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q)
      );
    }
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'new') list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return list;
  }

  function renderProducts() {
    const list = getVisibleProducts();
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <strong>Sin resultados</strong>
          <p>No hemos encontrado productos con esa búsqueda. Prueba con otro nombre o pregúntanos por Instagram: seguro que podemos conseguirlo.</p>
        </div>`;
    } else {
      list.forEach(p => grid.appendChild(buildCard(p)));
    }
    if (resultsCount) {
      resultsCount.textContent = list.length === 1
        ? '1 producto'
        : `${list.length} productos`;
    }
  }

  if (filters) {
    // Marca el chip inicial (por si viene de ?cat=)
    filters.querySelectorAll('.chip').forEach(c => {
      c.classList.toggle('is-active', c.dataset.filter === state.filter);
    });
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      filters.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.filter = btn.dataset.filter;
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value.trim();
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderProducts();
    });
  }

  renderProducts();
}

// ---------- Destacados (teaser en inicio) ----------
const featuredGrid = document.getElementById('featured-grid');
if (featuredGrid) {
  const featured = PRODUCTS
    .filter(p => p.stock !== 'out')
    .sort((a, b) => Number(b.isNew) - Number(a.isNew))
    .slice(0, 4);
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
  const modalSpecs = document.getElementById('modal-specs');
  const modalPrice = document.getElementById('modal-price');
  const modalCta = document.getElementById('modal-cta');

  window.openModal = function (p) {
    modalMedia.innerHTML = `<span aria-hidden="true">${p.emoji}</span>`;
    modalMedia.style.setProperty('--cat-tint', categoryTint(p.category));
    modalCategory.textContent = categoryLabel(p.category);
    modalTitle.textContent = p.name;
    modalBrand.textContent = p.brand;
    modalDesc.textContent = p.desc;
    if (modalSpecs) {
      modalSpecs.innerHTML = (p.specs || []).map(s => `<li>${s}</li>`).join('');
    }
    modalPrice.innerHTML = `${p.price}€ <small>${STOCK_LABEL[p.stock]} · precio orientativo, confirma disponibilidad por Instagram</small>`;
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
  window.openModal = function () {};
}
