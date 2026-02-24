/* =============================================
   SAMMIE FASHION STORE - Main JavaScript
   ============================================= */

// ─── Product Data ───
const products = [
  { id:1, name:"Silk Evening Gown", price:289, oldPrice:349, category:"women", popularity:95, badge:"New",
    image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop"],
    sizes:["XS","S","M","L","XL"], description:"Luxurious silk evening gown with a flowing silhouette. Perfect for galas and special occasions. Features delicate hand-finished seams and a flattering empire waistline." },
  { id:2, name:"Tailored Wool Blazer", price:245, category:"men", popularity:88,
    image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop"],
    sizes:["S","M","L","XL"], description:"Impeccably tailored wool blazer with a modern slim fit. Italian craftsmanship meets contemporary design." },
  { id:3, name:"Leather Crossbody Bag", price:175, oldPrice:210, category:"accessories", popularity:92, badge:"Sale",
    image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop"],
    sizes:["One Size"], description:"Premium full-grain leather crossbody bag with adjustable strap. Handcrafted with attention to every detail." },
  { id:4, name:"Cashmere Overcoat", price:420, category:"women", popularity:85,
    image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop"],
    sizes:["XS","S","M","L"], description:"Sumptuous cashmere overcoat in a timeless silhouette. The ultimate statement piece for winter elegance." },
  { id:5, name:"Designer Sunglasses", price:165, category:"accessories", popularity:78,
    image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop"],
    sizes:["One Size"], description:"Iconic designer sunglasses with UV400 protection. Acetate frames with gold-tone accents." },
  { id:6, name:"Slim Fit Dress Shirt", price:120, category:"men", popularity:82,
    image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop"],
    sizes:["S","M","L","XL","XXL"], description:"Crisp cotton dress shirt with a contemporary slim fit. Perfect for both business and evening wear." },
  { id:7, name:"Floral Midi Dress", price:198, oldPrice:250, category:"women", popularity:90, badge:"Sale",
    image:"https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop"],
    sizes:["XS","S","M","L"], description:"Romantic floral midi dress with a flattering A-line silhouette. Lightweight fabric perfect for any season." },
  { id:8, name:"Gold Chain Necklace", price:95, category:"accessories", popularity:75,
    image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=800&fit=crop"],
    sizes:["One Size"], description:"Elegant 18k gold-plated chain necklace. A versatile piece that elevates any outfit." },
  { id:9, name:"Chino Trousers", price:135, category:"men", popularity:80,
    image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop"],
    sizes:["28","30","32","34","36"], description:"Premium stretch chino trousers with a tailored fit. Comfortable yet polished for any occasion." },
  { id:10, name:"Velvet Clutch", price:110, oldPrice:140, category:"accessories", popularity:70, badge:"New",
    image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop"],
    sizes:["One Size"], description:"Luxurious velvet clutch with magnetic closure and gold-tone hardware. Perfect evening companion." },
  { id:11, name:"Linen Summer Suit", price:310, category:"men", popularity:86,
    image:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1593032465175-481ac7f401b5?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1593032465175-481ac7f401b5?w=600&h=800&fit=crop"],
    sizes:["S","M","L","XL"], description:"Breathable linen suit in a relaxed modern cut. Ideal for summer events and warm-weather elegance." },
  { id:12, name:"Satin Wrap Blouse", price:145, category:"women", popularity:83,
    image:"https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop",
    imageHover:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
    images:["https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&h=800&fit=crop","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop"],
    sizes:["XS","S","M","L","XL"], description:"Elegant satin wrap blouse with a flattering V-neckline. Transitions effortlessly from office to evening." }
];

// ─── Cart State ───
let cart = JSON.parse(localStorage.getItem('sammieCart')) || [];

function saveCart() { localStorage.setItem('sammieCart', JSON.stringify(cart)); }

function addToCart(productId, size, qty) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  size = size || product.sizes[0];
  qty = qty || 1;
  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) { existing.qty += qty; }
  else { cart.push({ id: productId, name: product.name, price: product.price, image: product.image, size, qty }); }
  saveCart();
  updateCartUI();
  openCart();
}

function removeFromCart(productId, size) {
  cart = cart.filter(i => !(i.id === productId && i.size === size));
  saveCart();
  updateCartUI();
}

function updateCartItemQty(productId, size, delta) {
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId, size); return; }
  saveCart();
  updateCartUI();
}

function getCartTotal() { return cart.reduce((sum, i) => sum + i.price * i.qty, 0); }
function getCartCount() { return cart.reduce((sum, i) => sum + i.qty, 0); }

function updateCartUI() {
  // Badge
  document.querySelectorAll('.cart-count').forEach(el => {
    const count = getCartCount();
    el.textContent = count;
    el.classList.toggle('show', count > 0);
  });
  // Sidebar items
  const cartItemsEl = document.querySelector('.cart-items');
  const cartTotalEl = document.querySelector('.cart-total-price');
  if (!cartItemsEl) return;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="cart-empty"><div class="icon">🛍️</div><p>Your cart is empty</p></div>';
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image"><img src="${item.image}" alt="${item.name}"></div>
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <div class="cart-item-size">Size: ${item.size}</div>
          <div class="cart-item-price">$${item.price}</div>
          <div class="cart-item-qty">
            <button onclick="updateCartItemQty(${item.id},'${item.size}',-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartItemQty(${item.id},'${item.size}',1)">+</button>
          </div>
          <span class="cart-item-remove" onclick="removeFromCart(${item.id},'${item.size}')">Remove</span>
        </div>
      </div>
    `).join('');
  }
  if (cartTotalEl) cartTotalEl.textContent = '$' + getCartTotal().toFixed(2);
}

function openCart() {
  document.querySelector('.cart-sidebar')?.classList.add('open');
  document.querySelector('.cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.querySelector('.cart-sidebar')?.classList.remove('open');
  document.querySelector('.cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Render Product Cards ───
function renderProductCard(product) {
  return `
    <div class="product-card" data-category="${product.category}">
      <a href="product.html?id=${product.id}">
        <div class="product-card-image">
          ${product.badge ? `<div class="product-card-badge">${product.badge}</div>` : ''}
          <img class="img-primary" src="${product.image}" alt="${product.name}">
          <img class="img-hover" src="${product.imageHover}" alt="${product.name}">
        </div>
      </a>
      <div class="product-card-actions">
        <button class="btn btn-sm btn-gold" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
      <div class="product-card-info">
        <div class="category">${product.category}</div>
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="price">$${product.price}${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ''}</div>
      </div>
    </div>`;
}

// ─── Shop Page: Filter & Sort ───
function renderShopProducts(filterCategory, sortBy) {
  const grid = document.getElementById('shopProductGrid');
  if (!grid) return;
  let filtered = filterCategory === 'all' ? [...products] : products.filter(p => p.category === filterCategory);
  if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'popularity') filtered.sort((a, b) => b.popularity - a.popularity);
  grid.innerHTML = filtered.map(renderProductCard).join('');
}

// ─── Product Detail Page ───
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const product = products.find(p => p.id === productId);
  if (!product) return;

  document.getElementById('pdTitle').textContent = product.name;
  document.getElementById('pdPrice').textContent = '$' + product.price;
  document.getElementById('pdDescription').textContent = product.description;
  document.getElementById('pdMainImg').src = product.images[0];
  document.getElementById('pdMainImg').alt = product.name;
  document.title = product.name + ' | Sammie Fashion Store';

  // Thumbnails
  const thumbsEl = document.getElementById('pdThumbnails');
  thumbsEl.innerHTML = product.images.map((img, i) =>
    `<div class="thumb ${i === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)"><img src="${img}" alt=""></div>`
  ).join('');

  // Sizes
  const sizesEl = document.getElementById('pdSizes');
  sizesEl.innerHTML = product.sizes.map((s, i) =>
    `<button class="size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`
  ).join('');

  // Add to cart
  document.getElementById('pdAddCart').onclick = () => {
    const size = document.querySelector('.size-btn.active')?.textContent || product.sizes[0];
    const qty = parseInt(document.getElementById('pdQtyValue').textContent) || 1;
    addToCart(product.id, size, qty);
  };

  // Related products
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const relGrid = document.getElementById('relatedGrid');
  if (relGrid) relGrid.innerHTML = related.map(renderProductCard).join('');
}

function changeMainImage(src, thumbEl) {
  document.getElementById('pdMainImg').src = src;
  document.querySelectorAll('.product-thumbnails .thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function changeQty(delta) {
  const el = document.getElementById('pdQtyValue');
  if (!el) return;
  let val = parseInt(el.textContent) + delta;
  if (val < 1) val = 1;
  el.textContent = val;
}

// ─── Trending Products (Home) ───
function renderTrendingProducts() {
  const grid = document.getElementById('trendingGrid');
  if (!grid) return;
  const trending = products.filter(p => p.popularity >= 80).slice(0, 8);
  grid.innerHTML = trending.map(renderProductCard).join('');
}

// ─── FAQ Accordion ───
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(fi => {
        fi.classList.remove('active');
        fi.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ─── Navbar Scroll ───
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  // Mobile toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    }));
  }
  // Cart button
  document.querySelectorAll('.nav-cart').forEach(c => c.addEventListener('click', openCart));
}

// ─── Scroll Reveal ───
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));
}

// ─── Button Ripple ───
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ─── Loading Screen ───
function initLoading() {
  const screen = document.querySelector('.loading-screen');
  if (!screen) return;
  window.addEventListener('load', () => {
    setTimeout(() => screen.classList.add('hidden'), 1200);
  });
}

// ─── Contact Form ───
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  });
}

// ─── Newsletter ───
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    form.reset();
  });
}

// ─── Shop Page Init ───
function initShopPage() {
  renderShopProducts('all', 'popularity');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const sort = document.getElementById('sortSelect')?.value || 'popularity';
      renderShopProducts(this.dataset.filter, sort);
    });
  });
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
      renderShopProducts(activeFilter, this.value);
    });
  }
}

// ─── Init Everything ───
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initNavbar();
  initScrollReveal();
  initRipple();
  updateCartUI();
  initNewsletter();

  // Cart sidebar close
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);

  // Page-specific
  const page = document.body.dataset.page;
  if (page === 'home') renderTrendingProducts();
  if (page === 'shop') initShopPage();
  if (page === 'product') initProductDetail();
  if (page === 'contact') { initContactForm(); initFAQ(); }
});
