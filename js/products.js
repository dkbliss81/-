/* ═══════════════════════════════════════
   상품 데이터 및 목록 렌더링
   ═══════════════════════════════════════ */

// 상품 데이터
const PRODUCTS = [
  {
    id: 1,
    name: '소니 A7 IV',
    brand: 'Sony',
    category: 'mirrorless',
    categoryName: '미러리스',
    price: 2890000,
    description: '33MP 풀프레임 센서와 향상된 AF 성능을 갖춘 하이브리드 미러리스 카메라. 사진과 영상 모두에서 뛰어난 성능을 발휘합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '풀프레임 35mm',
      megapixels: '33MP',
      iso: '100-51200',
      fps: '10fps',
      video: '4K 60p',
      weight: '658g'
    },
    paymentLink: 'https://example.com/pay/sony-a7iv'
  },
  {
    id: 2,
    name: '캐논 EOS R6 Mark II',
    brand: 'Canon',
    category: 'mirrorless',
    categoryName: '미러리스',
    price: 3190000,
    description: '24.2MP 풀프레임 CMOS 센서와 DIGIC X 프로세서를 탑재한 고성능 미러리스. 최대 40fps 연사와 8K 오버샘플링 4K 영상을 지원합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '풀프레임 35mm',
      megapixels: '24.2MP',
      iso: '100-102400',
      fps: '40fps',
      video: '4K 60p / 6K RAW',
      weight: '670g'
    },
    paymentLink: 'https://example.com/pay/canon-r6m2'
  },
  {
    id: 3,
    name: '니콘 Z6 III',
    brand: 'Nikon',
    category: 'mirrorless',
    categoryName: '미러리스',
    price: 2990000,
    description: '24.5MP 풀프레임 적층형 CMOS 센서와 부분 적층형 설계로 빠른 읽기 속도를 구현. 120fps 연사와 6K RAW 내부 녹화를 지원합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '풀프레임 35mm (적층형)',
      megapixels: '24.5MP',
      iso: '100-64000',
      fps: '120fps',
      video: '6K RAW / 4K 120p',
      weight: '760g'
    },
    paymentLink: 'https://example.com/pay/nikon-z6iii'
  },
  {
    id: 4,
    name: '캐논 EOS 90D',
    brand: 'Canon',
    category: 'dslr',
    categoryName: 'DSLR',
    price: 1590000,
    description: '32.5MP APS-C 센서를 탑재한 중급 DSLR. 광학 뷰파인더와 듀얼 픽셀 AF를 통해 빠르고 정확한 촬영이 가능합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: 'APS-C',
      megapixels: '32.5MP',
      iso: '100-25600',
      fps: '10fps',
      video: '4K 30p',
      weight: '701g'
    },
    paymentLink: 'https://example.com/pay/canon-90d'
  },
  {
    id: 5,
    name: '니콘 D780',
    brand: 'Nikon',
    category: 'dslr',
    categoryName: 'DSLR',
    price: 2290000,
    description: '24.5MP 풀프레임 BSI CMOS 센서를 장착한 풀프레임 DSLR. 미러리스의 장점을 결합한 하이브리드 AF 시스템을 갖추고 있습니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '풀프레임 35mm',
      megapixels: '24.5MP',
      iso: '100-51200',
      fps: '7fps',
      video: '4K 30p',
      weight: '840g'
    },
    paymentLink: 'https://example.com/pay/nikon-d780'
  },
  {
    id: 6,
    name: '소니 RX100 VII',
    brand: 'Sony',
    category: 'compact',
    categoryName: '컴팩트',
    price: 1490000,
    description: '1인치 적층형 CMOS 센서와 24-200mm 줌 렌즈를 탑재한 하이엔드 컴팩트 카메라. 주머니에 들어가는 크기로 놀라운 성능을 제공합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '1인치',
      megapixels: '20.1MP',
      iso: '100-12800',
      fps: '20fps',
      video: '4K 30p',
      weight: '302g'
    },
    paymentLink: 'https://example.com/pay/sony-rx100vii'
  },
  {
    id: 7,
    name: '리코 GR IIIx',
    brand: 'Ricoh',
    category: 'compact',
    categoryName: '컴팩트',
    price: 1190000,
    description: 'APS-C 센서와 40mm 상당 GR 렌즈를 탑재한 스트리트 포토그래피 전문 컴팩트 카메라. 포켓 사이즈에 DSLR급 화질을 제공합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: 'APS-C',
      megapixels: '24.2MP',
      iso: '100-102400',
      fps: '4fps',
      video: '1080p 60p',
      weight: '262g'
    },
    paymentLink: 'https://example.com/pay/ricoh-griiix'
  },
  {
    id: 8,
    name: '고프로 HERO12 Black',
    brand: 'GoPro',
    category: 'action',
    categoryName: '액션캠',
    price: 520000,
    description: '1/1.9인치 센서와 HyperSmooth 6.0 손떨림 보정을 탑재한 프리미엄 액션 카메라. 수심 10m 방수와 극한 환경에서의 촬영을 지원합니다.',
    images: ['📷', '📸', '🔍'],
    specs: {
      sensor: '1/1.9인치',
      megapixels: '27MP',
      iso: '100-6400',
      fps: '-',
      video: '5.3K 60p / 4K 120p',
      weight: '154g'
    },
    paymentLink: 'https://example.com/pay/gopro-hero12'
  }
];

// 카테고리 정보
const CATEGORIES = [
  { id: 'mirrorless', name: '미러리스', icon: '📸', count: 3 },
  { id: 'dslr', name: 'DSLR', icon: '📷', count: 2 },
  { id: 'compact', name: '컴팩트', icon: '🔍', count: 2 },
  { id: 'action', name: '액션캠', icon: '🎬', count: 1 }
];

// 가격 포맷
function formatPrice(price) {
  return '₩' + price.toLocaleString('ko-KR');
}

// 상품 찾기
function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

// 상품 필터링
function filterProducts({ category = 'all', search = '', sort = 'newest' }) {
  let filtered = [...PRODUCTS];

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.categoryName.includes(query)
    );
  }

  switch (sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return filtered;
}

// 상품 카드 HTML 생성
function createProductCard(product) {
  return `
    <div class="product-card fade-in-up">
      <div class="product-card__image">
        <span class="product-card__image-placeholder">${product.images[0]}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__brand">${product.brand}</div>
        <div class="product-card__name">
          <a href="product-detail.html?id=${product.id}">${product.name}</a>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(product.price)}</span>
          <button class="product-card__cart-btn" onclick="addToCart(${product.id})" title="장바구니 담기">🛒</button>
        </div>
      </div>
    </div>
  `;
}
