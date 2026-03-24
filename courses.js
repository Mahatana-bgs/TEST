const LANG_LABELS = {
  mg: 'MG',
  fr: 'FR',
  en: 'EN',
};

const LEVEL_MAP = {
  easy: { label: 'beginner', cls: 'level-badge--easy' },
  medium: { label: 'intermediate', cls: 'level-badge--medium' },
  hard: { label: 'advanced', cls: 'level-badge--hard' },
};

const SERVICES = [
  { id: 1, lang: 'en', level: 'easy', title: 'Javascript for beginners', price: 120000, thumbnail: 'https://picsum.photos/seed/1/400/300', description: 'Javascript made easy as your first language. This video walks you through the basic mechanism of algorithms, loops, conditions, functions, JS modules, unit tests, and modern syntax perfect for starters', creationDate: new Date('2026-01-01'), technologies: ['javascript'] },
  { id: 2, lang: 'en', level: 'easy', title: 'Java for beginners', price: 220000, thumbnail: 'https://picsum.photos/seed/2/400/300', description: 'A simple course for true beginners in Java. Learn OOP fundamentals: classes, objects, encapsulation, inheritance, polymorphism, abstraction to understand the basics of Java.', creationDate: new Date('2026-01-01'), technologies: ['java'] },
  { id: 3, lang: 'fr', level: 'easy', title: 'Relational Databases for beginners', price: 180000, thumbnail: 'https://picsum.photos/seed/3/400/300', description: 'Understand how relational databases really work. This course introduces tables, primary keys, foreign keys, constraints, normalization, ER diagrams, and SQL basics.', creationDate: new Date('2026-01-01'), technologies: ['sql'] },
  { id: 4, lang: 'en', level: 'easy', title: 'Git & Version Control Essentials', price: 95000, thumbnail: 'https://picsum.photos/seed/4/400/300', description: 'Master Git from scratch. Learn repositories, commits, branches, merging, rebasing, resolving conflicts, and collaborating with remote repositories like GitHub.', creationDate: new Date('2026-01-01'), technologies: [] },
  { id: 5, lang: 'fr', level: 'easy', title: 'Operating Systems Fundamentals', price: 200000, thumbnail: 'https://picsum.photos/seed/5/400/300', description: 'Discover how operating systems manage processes, memory, files, threads, and scheduling. Understand the difference between user space and kernel space, concurrency basics.', creationDate: new Date('2026-01-01'), technologies: [] },
  { id: 6, lang: 'mg', level: 'easy', title: 'Technical English for Developers', price: 85000, thumbnail: 'https://picsum.photos/seed/6/400/300', description: 'Improve your English for the tech world. Learn essential vocabulary for programming, documentation, meetings, presentations, and job interviews.', creationDate: new Date('2026-01-01'), technologies: [] },
  { id: 7, lang: 'mg', level: 'easy', title: 'Professional French Communication', price: 80000, thumbnail: 'https://picsum.photos/seed/7/400/300', description: 'Strengthen your French for academic and professional environments. Focus on formal writing, presentations, technical explanations, and clear structured arguments.', creationDate: new Date('2026-01-01'), technologies: [] },
  { id: 8, lang: 'en', level: 'medium', title: 'SEO Fundamentals for Web Developers', price: 150000, thumbnail: 'https://picsum.photos/seed/8/400/300', description: 'Learn how search engines work and how to optimize websites for visibility. Cover keywords, technical SEO, performance optimization, metadata, and structured data.', creationDate: new Date('2026-01-01'), technologies: ['javascript'] },
  { id: 9, lang: 'fr', level: 'hard', title: 'Spring Boot for Backend Development', price: 250000, thumbnail: 'https://picsum.photos/seed/9/400/300', description: 'Build modern REST APIs with Spring Boot. Learn dependency injection, controllers, services, JPA, security basics, validation, and scalable backend architecture.', creationDate: new Date('2026-01-01'), technologies: ['java'] },
];

const cart = {};
const activeLangs = new Set();

const fmt = n => 'MGA ' + n.toLocaleString('fr-FR');
const fmtS = n => n.toLocaleString('fr-FR') + ' Ar';
const $ = id => document.getElementById(id);

function buildCards() {
  const grid = $('cards-grid');
  SERVICES.forEach(s => {
    const lv = LEVEL_MAP[s.level] ?? { label: 'unknown', cls: '' };
    const li = document.createElement('li');
    const article = document.createElement('article');
    article.className = 'service-card';
    article.id = `card-${s.id}`;
    article.dataset.lang = s.lang;
    article.dataset.level = s.level;
    article.dataset.price = s.price;
    article.dataset.name = s.title.toLowerCase();

    article.innerHTML = `
      <div class="relative w-full h-44 overflow-hidden rounded-t-2xl">
        <img src="${s.thumbnail}" alt="Image du cours : ${s.title}" loading="lazy" class="w-full h-full object-cover"/>
        <div class="absolute top-3 left-3 flex gap-2">
          <span class="bg-white text-black text-xs font-bold px-3 py-1 rounded-full shadow font-dm-sans">
            ${LANG_LABELS[s.lang]}
          </span>
          ${(s.technologies || []).map(t => `
            <span class="bg-black text-white text-xs font-semibold px-3 py-1 rounded-full font-dm-sans">
              ${t}
            </span>
          `).join('')}
        </div>
        <span class="absolute bottom-3 right-3 ${lv.cls} text-white text-xs font-bold px-4 py-1 rounded-full font-dm-sans">
          ${lv.label}
        </span>
      </div>
      <div class="p-3 flex flex-col gap-1">
        <h3 class="font-dm-sans text-red-700 font-bold text-base leading-tight line-clamp-1">${s.title}</h3>
        <p class="font-dm-sans text-gray-800 font-semibold text-xs">MGA ${s.price.toLocaleString('fr-FR')}</p>
        <p class="font-dm-sans text-gray-500 text-xs leading-relaxed line-clamp-3">${s.description}</p>
      </div>
      <div class="flex gap-2 px-3 pb-4 mt-auto">
        <button
          class="font-dm-sans flex-1 py-2 text-red-700 rounded-md text-xs font-semibold hover:bg-red-50 transition"
          aria-label="En savoir plus sur ${s.title}">
          Learn more
        </button>
        <button
          class="font-dm-sans flex-1 py-2 bg-red-700 text-white rounded-md text-xs font-semibold hover:bg-red-800 transition"
          id="btn-${s.id}"
          onclick="addToCart(${s.id})"
          aria-label="Ajouter ${s.title} au panier">
          Add to cart
        </button>
      </div>
    `;

    li.appendChild(article);
    grid.appendChild(li);
  });
}

function addToCart(id) {
  if (cart[id]) { showErrorToast(); return; }
  cart[id] = SERVICES.find(s => s.id === id);
  const btn = $(`btn-${id}`);
  btn.disabled = true;
  btn.textContent = '✓ Added';
  const badge = $('cart-count');
  if (badge) {
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
    setTimeout(() => badge.classList.remove('pop'), 250);
  }
  updateCartUI();
}

function removeFromCart(id) {
  delete cart[id];
  const btn = $(`btn-${id}`);
  if (btn) { btn.disabled = false; btn.textContent = 'Add to cart'; }
  const card = $(`card-${id}`);
  if (card) card.classList.remove('in-cart');
  updateCartUI();
}

function updateCartUI() {
  const items = Object.values(cart);
  const count = items.length;
  const total = items.reduce((sum, item) => sum + item.price, 0);

  const cartCount = $('cart-count');
  const cartBtn = $('cart-btn');
  const cartEmpty = $('cart-empty');
  const cartFooter = $('cart-footer');
  const cartTotal = $('cart-total');
  const list = $('cart-items-list');

  if (!cartCount || !cartBtn) return;

  cartCount.textContent = count;
  cartBtn.setAttribute('aria-label', `Panier — ${count} article${count !== 1 ? 's' : ''}`);
  if (cartEmpty) cartEmpty.hidden = count > 0;
  if (cartFooter) cartFooter.hidden = count === 0;

  if (list) {
    list.innerHTML = '';
    items.forEach(svc => {
      const li = document.createElement('li');
      li.className = 'cart-row';
      li.setAttribute('role', 'listitem');
      li.innerHTML = `
        <span class="cart-row-name">${svc.title}</span>
        <span class="cart-row-price">${fmtS(svc.price)}</span>
        <button
          class="cart-row-remove"
          onclick="event.stopPropagation(); removeFromCart(${svc.id})"
          aria-label="Retirer ${svc.title} du panier">
          <svg aria-hidden="true" width="11" height="11" viewBox="0 0 12 12"
               fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="1" y1="1" x2="11" y2="11"/>
            <line x1="11" y1="1" x2="1" y2="11"/>
          </svg>
        </button>
      `;
      list.appendChild(li);
    });
  }

  if (cartTotal) {
    cartTotal.textContent = fmtS(total);
    cartTotal.classList.remove('bump');
    void cartTotal.offsetWidth;
    cartTotal.classList.add('bump');
    setTimeout(() => cartTotal.classList.remove('bump'), 200);
  }
}

function toggleCart(e) {
  if (e) e.stopPropagation();
  const dropdown = $('cart-dropdown');
  const btn = $('cart-btn');
  if (!dropdown) return;
  const isOpen = dropdown.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeCart() {
  const dropdown = $('cart-dropdown');
  if (!dropdown) return;
  dropdown.classList.remove('open');
  $('cart-btn').setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (e) => {
  const dropdown = $('cart-dropdown');
  const wrapper = $('cart-wrapper');
  if (!dropdown || !dropdown.classList.contains('open')) return;
  if (wrapper && wrapper.contains(e.target)) return;
  closeCart();
});

function confirmOrder() {
  if (Object.keys(cart).length === 0) return;
  closeCart();
  Object.keys(cart).forEach(id => {
    const numId = parseInt(id);
    const btn = $(`btn-${numId}`);
    const card = $(`card-${numId}`);
    if (btn) { btn.disabled = false; btn.textContent = 'Add to cart'; }
    if (card) card.classList.remove('in-cart');
    delete cart[numId];
  });
  updateCartUI();
  showSuccessToast();
}

function showErrorToast() {
  alert('This course is already in your cart!');
}

let successTimer;
function showSuccessToast() {
  const toast = $('toast-success');
  if (!toast) return;
  toast.hidden = false;
  toast.classList.add('show');
  clearTimeout(successTimer);
  successTimer = setTimeout(() => closeSuccessToast(), 5000);
}

function closeSuccessToast() {
  const toast = $('toast-success');
  if (!toast) return;
  toast.classList.remove('show');
  setTimeout(() => { toast.hidden = true; }, 300);
}

function handleLangChange(lang) {
  const checkbox = $(`lang-${lang}`);
  const label = $(`flag-${lang}`);
  if (checkbox.checked) {
    activeLangs.add(lang);
    if (label) label.classList.add('active');
  } else {
    activeLangs.delete(lang);
    if (label) label.classList.remove('active');
  }
  applyFilters();
}

function applyFilters() {
  const level = $('lvl-select') ? $('lvl-select').value : 'all';
  const tech = $('tech-select') ? $('tech-select').value : 'all';
  const minP = parseInt($('range-min').value);
  const maxP = parseInt($('range-max').value);
  const keyword = ($('kw-input') ? $('kw-input').value : '').toLowerCase().trim();
  const noLangFilter = activeLangs.size === 0;

  let visible = 0;

  SERVICES.forEach(s => {
    const card = $(`card-${s.id}`);
    if (!card) return;
    const langOk = noLangFilter || activeLangs.has(s.lang);
    const levelOk = level === 'all' || s.level === level;
    const techOk = tech === 'all' || (s.technologies || []).includes(tech);
    const priceOk = s.price >= minP && s.price <= maxP;
    const kwOk = !keyword || s.title.toLowerCase().includes(keyword);

    if (langOk && levelOk && techOk && priceOk && kwOk) {
      card.classList.remove('hidden-card');
      if (card.parentElement) card.parentElement.style.display = '';
      visible++;
    } else {
      card.classList.add('hidden-card');
      if (card.parentElement) card.parentElement.style.display = 'none';
    }
  });

  const rc = $('results-count');
  if (rc) rc.textContent = `${visible} COURSE${visible !== 1 ? 'S' : ''} FOUND`;
  const nr = $('no-results');
  if (nr) nr.hidden = visible > 0;
}

function syncRanges(which) {
  let min = parseInt($('range-min').value);
  let max = parseInt($('range-max').value);
  if (which === 'min' && min > max) { min = max; $('range-min').value = min; }
  if (which === 'max' && max < min) { max = min; $('range-max').value = max; }
  $('price-range-label').textContent =
    min.toLocaleString('fr-FR') + ' Ar — ' + max.toLocaleString('fr-FR') + ' Ar';
  applyFilters();
}

function applyFiltersKw() { applyFilters(); }

function resetFilters() {
  ['mg', 'fr', 'en'].forEach(lang => {
    const cb = $(`lang-${lang}`);
    const lbl = $(`flag-${lang}`);
    if (cb) cb.checked = false;
    if (lbl) lbl.classList.remove('active');
  });
  activeLangs.clear();

  if ($('lvl-select')) $('lvl-select').value = 'all';
  if ($('tech-select')) $('tech-select').value = 'all';

  $('range-min').value = 0;
  $('range-max').value = 300000;
  $('price-range-label').textContent = '0 Ar — 300 000 Ar';

  if ($('kw-input')) $('kw-input').value = '';

  applyFilters();
}

buildCards();
updateCartUI();
applyFilters();
