/* ──────────────────────────────────────────
   LUXE E-Commerce — app.js
────────────────────────────────────────── */

'use strict';

// ─── DATA ───────────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 1, name: 'Linen Overshirt', category: 'clothing', price: 185,
    badge: 'new', rating: 4.8, reviews: 24,
    sizes: ['XS','S','M','L','XL'],
    desc: 'Relaxed-fit overshirt in a premium European linen blend. Features a single chest pocket, mother-of-pearl buttons, and a slightly dropped shoulder silhouette.',
    color: '#c9b99a',
    img: null,
  },
  {
    id: 2, name: 'Cashmere Turtleneck', category: 'clothing', price: 320,
    badge: null, rating: 5.0, reviews: 41,
    sizes: ['XS','S','M','L'],
    desc: 'Pure Grade-A Mongolian cashmere. Ribbed turtleneck collar, reinforced seams, and an ultra-fine gauge knit that drapes beautifully.',
    color: '#78716c',
    img: null,
  },
  {
    id: 3, name: 'Wide-Leg Trousers', category: 'clothing', price: 215,
    badge: 'sale', rating: 4.5, reviews: 17,
    sizes: ['XS','S','M','L','XL'],
    desc: 'High-rise wide-leg trousers in a wool-linen blend. Pleat front, side pockets, and a cropped hem make these a modern wardrobe staple.',
    color: '#44403c',
    img: null,
  },
  {
    id: 4, name: 'Leather Tote Bag', category: 'accessories', price: 480,
    badge: 'new', rating: 4.9, reviews: 33,
    sizes: ['One Size'],
    desc: 'Full-grain vegetable-tanned leather tote with a structured silhouette. Features a removable inner pouch and solid brass hardware.',
    color: '#92400e',
    img: null,
  },
  {
    id: 5, name: 'Silk Scarf', category: 'accessories', price: 145,
    badge: null, rating: 4.7, reviews: 28,
    sizes: ['One Size'],
    desc: 'Hand-rolled edges, 90×90 cm, printed on a 16mm crepe de chine silk. A timeless accessory styled a hundred different ways.',
    color: '#b45309',
    img: null,
  },
  {
    id: 6, name: 'Gold Hoop Earrings', category: 'accessories', price: 265,
    badge: null, rating: 4.8, reviews: 52,
    sizes: ['One Size'],
    desc: '18k gold-plated sterling silver. Medium hoop, 35mm diameter, with a seamless hinged closure. Hypoallergenic and waterproof.',
    color: '#d97706',
    img: null,
  },
  {
    id: 7, name: 'Linen Cushion Cover', category: 'home', price: 65,
    badge: 'new', rating: 4.6, reviews: 15,
    sizes: ['45×45cm','60×60cm'],
    desc: 'Stone-washed linen cushion cover with an envelope closure. Preshrunk, machine washable, and available in three natural tones.',
    color: '#d6cfc4',
    img: null,
  },
  {
    id: 8, name: 'Ceramic Pour-Over Set', category: 'home', price: 120,
    badge: null, rating: 5.0, reviews: 22,
    sizes: ['One Size'],
    desc: 'Hand-thrown stoneware pour-over dripper and carafe. Food-safe glaze, fits standard #4 paper filters. Made in Portugal.',
    color: '#a8a29e',
    img: null,
  },
  {
    id: 9, name: 'Merino Blazer', category: 'clothing', price: 395,
    badge: null, rating: 4.7, reviews: 19,
    sizes: ['XS','S','M','L','XL'],
    desc: 'Unstructured single-button blazer in a superfine merino wool. Patch pockets, no lining, and a clean natural shoulder. The every-occasion layer.',
    color: '#57534e',
    img: null,
  },
  {
    id: 10, name: 'Minimalist Watch', category: 'accessories', price: 595,
    badge: 'new', rating: 4.9, reviews: 38,
    sizes: ['One Size'],
    desc: 'Swiss quartz movement, sapphire crystal glass, 36mm case in brushed stainless. Comes with both a mesh bracelet and a vegan leather strap.',
    color: '#78716c',
    img: null,
  },
  {
    id: 11, name: 'Cotton Midi Dress', category: 'clothing', price: 175,
    badge: 'sale', rating: 4.4, reviews: 29,
    sizes: ['XS','S','M','L'],
    desc: 'Voluminous midi dress in 100% organic cotton. Smocked bodice, adjustable straps, and a ruffled hem. Easy to dress up or down.',
    color: '#e7e5e0',
    img: null,
  },
  {
    id: 12, name: 'Beeswax Candle Set', category: 'home', price: 55,
    badge: null, rating: 4.8, reviews: 44,
    sizes: ['Set of 3'],
    desc: 'Hand-poured 100% pure beeswax pillar candles. Naturally honey-scented, dripless, and long-burning. Each set includes 3 heights.',
    color: '#ca8a04',
    img: null,
  },
];

// ─── STATE ──────────────────────────────────────────────────────────────────

let cart      = JSON.parse(localStorage.getItem('luxe_cart'))      || [];
let wishlist  = JSON.parse(localStorage.getItem('luxe_wishlist'))  || [];
let activeFilter = 'all';
let activeSort   = 'default';
let searchQuery  = '';
let modalProduct = null;
let modalQty     = 1;
let modalSize    = null;

// ─── HELPERS ────────────────────────────────────────────────────────────────

function saveCart()     { localStorage.setItem('luxe_cart',     JSON.stringify(cart));     }
function saveWishlist() { localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist)); }

function formatPrice(n) { return '$' + n.toFixed(2); }

function showToast(msg) {
  const el  = document.getElementById('toast');
  const msg_ = document.getElementById('toastMsg');
  msg_.textContent = msg;
  el.classList.remove('show');
  void el.offsetWidth; // reflow
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2700);
}

function stars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star${i > rating ? ' empty' : ''}">★</span>`;
  }
  return html;
}

// ─── PRODUCT PLACEHOLDER IMAGE (SVG) ────────────────────────────────────────

function productSVG(product) {
  const c = product.color;
  const initials = product.name.split(' ').map(w => w[0]).join('').slice(0,2);
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
      <rect width="300" height="400" fill="${c}" opacity="0.18"/>
      <rect width="300" height="400" fill="${c}" opacity="0.08"/>
      <circle cx="150" cy="160" r="80" fill="${c}" opacity="0.25"/>
      <circle cx="220" cy="60"  r="40" fill="${c}" opacity="0.12"/>
      <circle cx="60"  cy="320" r="50" fill="${c}" opacity="0.1"/>
      <text x="150" y="175" text-anchor="middle" dominant-baseline="middle"
        font-family="Georgia, serif" font-size="48" font-style="italic"
        fill="${c}" opacity="0.5">${initials}</text>
      <text x="150" y="340" text-anchor="middle"
        font-family="Georgia, serif" font-size="11" letter-spacing="3"
        fill="#78716c" opacity="0.7">${product.name.toUpperCase()}</text>
    </svg>
  `)}`;
}

// ─── RENDER PRODUCTS ────────────────────────────────────────────────────────

function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (activeFilter !== 'all') {
    list = list.filter(p => p.category === activeFilter);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
    );
  }
  switch (activeSort) {
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'name':       list.sort((a,b) => a.name.localeCompare(b.name)); break;
  }
  return list;
}

function renderProducts() {
  const grid    = document.getElementById('productGrid');
  const noRes   = document.getElementById('noResults');
  const list    = getFilteredProducts();

  grid.innerHTML = '';

  if (list.length === 0) {
    noRes.classList.remove('hidden');
    return;
  }
  noRes.classList.add('hidden');

  list.forEach((product, i) => {
    const inWishlist = wishlist.includes(product.id);
    const card = document.createElement('div');
    card.className = 'product-card cursor-pointer';
    card.style.animationDelay = `${i * 50}ms`;
    card.dataset.id = product.id;

    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${productSVG(product)}" alt="${product.name}" loading="lazy"/>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge}</span>` : ''}
        <div class="product-actions">
          <button class="btn-add-cart quick-add" data-id="${product.id}">Add to Cart</button>
          <button class="btn-wishlist ${inWishlist ? 'active' : ''} toggle-wishlist" data-id="${product.id}" title="Wishlist">
            <svg class="w-4 h-4" fill="${inWishlist ? '#b45309':'none'}" stroke="${inWishlist ? '#b45309':'currentColor'}" stroke-width="1.5" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="pt-3 pb-1">
        <p class="text-[9px] tracking-widest uppercase text-stone-400 mb-1">${product.category}</p>
        <h3 class="font-cormorant text-lg leading-tight text-stone-900 hover:text-amber-700 transition-colors">${product.name}</h3>
        <div class="flex items-center gap-2 mt-1">
          <div class="flex">${stars(Math.round(product.rating))}</div>
          <span class="text-[10px] text-stone-400">(${product.reviews})</span>
        </div>
        <p class="mt-2 text-stone-700 font-light">${formatPrice(product.price)}</p>
      </div>
    `;

    // Open modal on card click (not on action buttons)
    card.addEventListener('click', (e) => {
      if (e.target.closest('.product-actions')) return;
      openModal(product);
    });

    grid.appendChild(card);
  });

  // Quick add buttons
  grid.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = +btn.dataset.id;
      const p  = PRODUCTS.find(x => x.id === id);
      addToCart(p, p.sizes[0], 1);
    });
  });

  // Wishlist toggles
  grid.querySelectorAll('.toggle-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = +btn.dataset.id;
      toggleWishlist(id);
    });
  });
}

// ─── CART ────────────────────────────────────────────────────────────────────

function addToCart(product, size, qty) {
  const key = `${product.id}-${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, id: product.id, name: product.name, price: product.price, size, qty, color: product.color });
  }
  saveCart();
  updateCartUI();
  showToast(`"${product.name}" added to cart`);
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  saveCart();
  updateCartUI();
  renderCart();
}

function updateCartQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(key); return; }
  saveCart();
  updateCartUI();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCart();
}

function cartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function cartItemCount() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function updateCartUI() {
  const count = cartItemCount();
  const badge = document.getElementById('cartCount');
  badge.textContent = count;
  if (count > 0) badge.classList.remove('hidden');
  else           badge.classList.add('hidden');
  document.getElementById('cartTotal').textContent = formatPrice(cartTotal());
}

function renderCart() {
  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-center py-20">
        <svg class="w-12 h-12 text-stone-200 mb-4" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p class="font-cormorant text-2xl text-stone-400 italic">Your cart is empty</p>
        <p class="text-xs text-stone-300 mt-2 tracking-wider uppercase">Discover something beautiful</p>
      </div>`;
    return;
  }

  container.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return `
      <div class="flex gap-4 py-4 border-b border-stone-100 last:border-0">
        <img src="${productSVG(product)}" alt="${item.name}" class="cart-item-img"/>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-stone-900 truncate">${item.name}</p>
          <p class="text-xs text-stone-400 mt-0.5">${item.size}</p>
          <p class="text-sm text-stone-700 mt-1">${formatPrice(item.price)}</p>
          <div class="flex items-center gap-3 mt-2">
            <div class="flex items-center border border-stone-200">
              <button class="px-2 py-1 text-stone-400 hover:text-stone-900 cart-qty-btn" data-key="${item.key}" data-delta="-1">−</button>
              <span class="px-2 py-1 text-xs border-x border-stone-200">${item.qty}</span>
              <button class="px-2 py-1 text-stone-400 hover:text-stone-900 cart-qty-btn" data-key="${item.key}" data-delta="1">+</button>
            </div>
            <button class="text-[10px] tracking-widest uppercase text-stone-300 hover:text-red-400 transition-colors cart-remove" data-key="${item.key}">Remove</button>
          </div>
        </div>
        <p class="text-sm text-stone-700 whitespace-nowrap">${formatPrice(item.price * item.qty)}</p>
      </div>`;
  }).join('');

  container.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.key, +btn.dataset.delta));
  });
  container.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
  });
}

// ─── WISHLIST ────────────────────────────────────────────────────────────────

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    showToast('Added to wishlist');
  } else {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  }
  saveWishlist();
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistCount');
  badge.textContent = wishlist.length;
  if (wishlist.length > 0) badge.classList.remove('hidden');
  else                     badge.classList.add('hidden');
}

// ─── CART DRAWER ─────────────────────────────────────────────────────────────

function openCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  renderCart();
  overlay.classList.remove('hidden');
  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    drawer.classList.add('open');
  });
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  drawer.classList.remove('open');
  overlay.style.opacity = '0';
  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 300);
  document.body.style.overflow = '';
}

// ─── PRODUCT MODAL ───────────────────────────────────────────────────────────

function openModal(product) {
  modalProduct = product;
  modalQty     = 1;
  modalSize    = product.sizes[0];

  const overlay = document.getElementById('modalOverlay');
  const modal   = document.getElementById('productModal');

  document.getElementById('modalImg').style.backgroundImage = `url(${productSVG(product)})`;
  document.getElementById('modalCategory').textContent = product.category;
  document.getElementById('modalName').textContent     = product.name;
  document.getElementById('modalPrice').textContent    = formatPrice(product.price);
  document.getElementById('modalDesc').textContent     = product.desc;
  document.getElementById('qtyDisplay').textContent    = modalQty;

  // Sizes
  const sizesContainer = document.getElementById('modalSizes');
  sizesContainer.innerHTML = product.sizes.map(s => `
    <button class="size-btn ${s === modalSize ? 'selected' : ''}" data-size="${s}">${s}</button>
  `).join('');
  sizesContainer.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalSize = btn.dataset.size;
      sizesContainer.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  // Wishlist button state
  const wBtn = document.getElementById('modalAddWishlist');
  const inW  = wishlist.includes(product.id);
  wBtn.querySelector('svg').setAttribute('fill', inW ? '#b45309' : 'none');
  wBtn.querySelector('svg').setAttribute('stroke', inW ? '#b45309' : 'currentColor');

  overlay.style.display = 'flex';
  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    modal.style.opacity   = '1';
    modal.style.transform = 'scale(1)';
  });
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  const modal   = document.getElementById('productModal');
  overlay.style.opacity   = '0';
  modal.style.opacity     = '0';
  modal.style.transform   = 'scale(0.95)';
  setTimeout(() => { overlay.style.display = 'none'; }, 300);
  document.body.style.overflow = '';
}

// ─── INIT ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // Initial render
  renderProducts();
  updateCartUI();
  updateWishlistUI();

  // ── Navbar scroll ──
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else                     nav.classList.remove('scrolled');
  });

  // ── Filter buttons ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  // ── Nav links (category filter) ──
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activeFilter = link.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === activeFilter);
      });
      renderProducts();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('mobileMenu').classList.add('hidden');
    });
  });

  // ── Category cards ──
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      activeFilter = card.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === activeFilter);
      });
      renderProducts();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── Sort ──
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderProducts();
  });

  // ── Search toggle ──
  const searchToggle = document.getElementById('searchToggle');
  const searchBar    = document.getElementById('searchBar');
  const searchInput  = document.getElementById('searchInput');
  searchToggle.addEventListener('click', () => {
    searchBar.classList.toggle('hidden');
    if (!searchBar.classList.contains('hidden')) searchInput.focus();
  });
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // ── Mobile menu ──
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('hidden');
  });

  // ── Cart ──
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  document.getElementById('clearCartBtn').addEventListener('click', () => {
    clearCart();
    showToast('Cart cleared');
  });
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) { showToast('Your cart is empty!'); return; }
    closeCart();
    showToast(`Order placed! Total: ${formatPrice(cartTotal())} — Thank you! 🎉`);
    clearCart();
  });

  // ── Wishlist btn (just opens cart for demo) ──
  document.getElementById('wishlistBtn').addEventListener('click', () => {
    showToast(`You have ${wishlist.length} item${wishlist.length !== 1 ? 's' : ''} in your wishlist`);
  });

  // ── Modal close ──
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });

  // ── Modal qty ──
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty--;
      document.getElementById('qtyDisplay').textContent = modalQty;
    }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    modalQty++;
    document.getElementById('qtyDisplay').textContent = modalQty;
  });

  // ── Modal Add to Cart ──
  document.getElementById('modalAddCart').addEventListener('click', () => {
    if (!modalProduct) return;
    addToCart(modalProduct, modalSize || modalProduct.sizes[0], modalQty);
    closeModal();
  });

  // ── Modal Wishlist ──
  document.getElementById('modalAddWishlist').addEventListener('click', () => {
    if (!modalProduct) return;
    toggleWishlist(modalProduct.id);
    const inW = wishlist.includes(modalProduct.id);
    const svg = document.querySelector('#modalAddWishlist svg');
    svg.setAttribute('fill',   inW ? '#b45309' : 'none');
    svg.setAttribute('stroke', inW ? '#b45309' : 'currentColor');
  });

  // ── Keyboard: Escape ──
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeCart();
      document.getElementById('searchBar').classList.add('hidden');
    }
  });

  // ── Newsletter ──
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();
    if (!email || !email.includes('@')) {
      document.getElementById('newsletterMsg').textContent = 'Please enter a valid email.';
      document.getElementById('newsletterMsg').classList.remove('hidden');
      return;
    }
    document.getElementById('newsletterMsg').textContent = `Welcome! You're now subscribed with ${email}`;
    document.getElementById('newsletterMsg').classList.remove('hidden');
    document.getElementById('emailInput').value = '';
    showToast('Successfully subscribed!');
  });

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => revealObserver.observe(el));

});
document.getElementById('checkoutBtn').addEventListener('click', () => {

  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }

  openCheckout();
});
function openCheckout() {
  const modal = document.getElementById('checkoutModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  renderCheckoutItems();
}

function closeCheckout() {
  const modal = document.getElementById('checkoutModal');
  modal.classList.add('hidden');
}