/* ═══════════════════════════════════════
   공통 기능 — 네비게이션, 장바구니, 유틸리티
   ═══════════════════════════════════════ */

// ── 장바구니 (localStorage) ──
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ id: productId, quantity: qty });
  }

  saveCart(cart);
  showToast('장바구니에 추가되었습니다');
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);

  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
}

function getCartTotal() {
  const cart = getCart();
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (product) {
      totalItems += item.quantity;
      totalPrice += product.price * item.quantity;
    }
  });

  return { totalItems, totalPrice };
}

function updateCartBadge() {
  const badge = document.querySelector('.nav__cart-badge');
  if (!badge) return;

  const { totalItems } = getCartTotal();
  badge.textContent = totalItems;
  badge.classList.toggle('hidden', totalItems === 0);
}

// ── 토스트 알림 ──
function showToast(message) {
  // 기존 토스트 제거
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // 표시
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // 자동 숨김
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2000);
}

// ── 네비게이션 스크롤 효과 ──
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── 모바일 메뉴 토글 ──
function initMobileMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    toggle.textContent = menu.classList.contains('open') ? '✕' : '☰';
  });
}

// ── 검색 ──
function initSearch() {
  const searchInput = document.querySelector('.nav__search input');
  if (!searchInput) return;

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
      }
    }
  });
}

// ── 스크롤 애니메이션 ──
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
  });
}

// ── URL 파라미터 유틸리티 ──
function getUrlParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

// ── 공통 초기화 ──
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initSearch();
  updateCartBadge();

  // 스크롤 애니메이션은 콘텐츠 로드 후 실행
  setTimeout(initScrollAnimations, 100);
});
