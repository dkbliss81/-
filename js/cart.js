/* ═══════════════════════════════════════
   장바구니 페이지 로직
   ═══════════════════════════════════════ */

function renderCart() {
  const cartContainer = document.getElementById('cart-items');
  const cartEmpty = document.getElementById('cart-empty');
  const cartContent = document.getElementById('cart-content');
  const cart = getCart();

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartContent.style.display = 'none';
    return;
  }

  cartEmpty.style.display = 'none';
  cartContent.style.display = 'block';

  let html = '';

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (!product) return;

    const subtotal = product.price * item.quantity;

    html += `
      <tr>
        <td>
          <div class="cart-item">
            <div class="cart-item__image">${product.images[0]}</div>
            <div>
              <div class="cart-item__name">${product.name}</div>
              <div class="cart-item__brand">${product.brand}</div>
            </div>
          </div>
        </td>
        <td>${formatPrice(product.price)}</td>
        <td>
          <div class="quantity">
            <button class="quantity__btn" onclick="changeQty(${product.id}, -1)">−</button>
            <div class="quantity__value">${item.quantity}</div>
            <button class="quantity__btn" onclick="changeQty(${product.id}, 1)">+</button>
          </div>
        </td>
        <td><strong>${formatPrice(subtotal)}</strong></td>
        <td><button class="cart-delete" onclick="deleteItem(${product.id})">✕ 삭제</button></td>
      </tr>
    `;
  });

  cartContainer.innerHTML = html;
  updateSummary();
}

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
  renderCart();
}

function deleteItem(productId) {
  removeFromCart(productId);
  renderCart();
}

function updateSummary() {
  const { totalItems, totalPrice } = getCartTotal();

  document.getElementById('summary-count').textContent = `${totalItems}개`;
  document.getElementById('summary-price').textContent = formatPrice(totalPrice);
  document.getElementById('summary-total').textContent = formatPrice(totalPrice);
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) return;

  // 첫 번째 상품의 결제 링크로 이동 (데모)
  const product = getProductById(cart[0].id);
  if (product && product.paymentLink) {
    window.open(product.paymentLink, '_blank');
  }
}

document.addEventListener('DOMContentLoaded', renderCart);
