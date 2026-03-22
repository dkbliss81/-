/* ═══════════════════════════════════════
   상품 상세 페이지 로직
   ═══════════════════════════════════════ */

let currentQuantity = 1;

function renderDetail() {
  const id = getUrlParam('id');
  const product = getProductById(id);

  if (!product) {
    document.getElementById('detail-content').innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">😢</div>
        <div class="cart-empty__text">상품을 찾을 수 없습니다</div>
        <a href="products.html" class="btn btn--primary">상품 목록으로</a>
      </div>
    `;
    return;
  }

  // 페이지 타이틀 변경
  document.title = `${product.name} — 불꽃남자`;

  // 메인 이미지
  document.getElementById('main-image').textContent = product.images[0];

  // 썸네일
  const thumbsHtml = product.images.map((img, i) => `
    <div class="detail__thumb ${i === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
      ${img}
    </div>
  `).join('');
  document.getElementById('thumbs').innerHTML = thumbsHtml;

  // 상품 정보
  document.getElementById('detail-brand').textContent = product.brand;
  document.getElementById('detail-name').textContent = product.name;
  document.getElementById('detail-price').textContent = formatPrice(product.price);
  document.getElementById('detail-desc').textContent = product.description;

  // 스펙 테이블
  const specLabels = {
    sensor: '센서',
    megapixels: '유효 화소',
    iso: 'ISO 범위',
    fps: '연사 속도',
    video: '동영상',
    weight: '무게'
  };

  let specHtml = '';
  for (const [key, value] of Object.entries(product.specs)) {
    specHtml += `
      <tr>
        <th>${specLabels[key] || key}</th>
        <td>${value}</td>
      </tr>
    `;
  }
  document.getElementById('spec-table').innerHTML = specHtml;

  // 장바구니/구매 버튼 이벤트
  document.getElementById('btn-add-cart').onclick = () => {
    addToCart(product.id, currentQuantity);
  };

  document.getElementById('btn-buy-now').onclick = () => {
    if (product.paymentLink) {
      window.open(product.paymentLink, '_blank');
    }
  };

  // 관련 상품
  renderRelated(product);
}

function changeImage(emoji, thumbEl) {
  document.getElementById('main-image').textContent = emoji;

  document.querySelectorAll('.detail__thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function changeQuantity(delta) {
  currentQuantity = Math.max(1, currentQuantity + delta);
  document.getElementById('quantity-value').textContent = currentQuantity;
}

function renderRelated(currentProduct) {
  const related = PRODUCTS
    .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 3);

  // 관련 상품이 부족하면 다른 카테고리에서 채움
  if (related.length < 3) {
    const others = PRODUCTS
      .filter(p => p.id !== currentProduct.id && !related.find(r => r.id === p.id))
      .slice(0, 3 - related.length);
    related.push(...others);
  }

  const container = document.getElementById('related-products');
  container.innerHTML = related.map(p => createProductCard(p)).join('');

  // 새로 추가된 카드에 애니메이션 적용
  setTimeout(initScrollAnimations, 100);
}

document.addEventListener('DOMContentLoaded', renderDetail);
