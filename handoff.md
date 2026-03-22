# 불꽃남자 — 작업 핸드오프 문서

## 프로젝트 요약
디지털 카메라 판매 쇼핑몰. 순수 HTML/CSS/JS 기반, 다크 모드 + 모던 미니멀 디자인.

---

## 완료된 작업

### 1. 스펙 문서 작성 (`SPEC.md`)
- 전체 프로젝트 기획, 디자인 시스템, 상품 데이터 구조, 페이지별 기능 명세

### 2. 공통 CSS (`css/style.css`)
- CSS 변수 기반 디자인 시스템 (다크 모드, 강조색 `#ff4d4d`)
- 네비게이션, 버튼, 카드, 필터, 장바구니, 푸터 등 전체 컴포넌트
- 반응형 레이아웃 (1024px / 768px / 480px)
- 스크롤 애니메이션, 토스트 알림
- `prefers-reduced-motion` 접근성 대응

### 3. JavaScript 모듈
- `js/products.js` — 8개 샘플 상품 데이터, 카테고리 정보, 필터/정렬/카드 렌더링 함수
- `js/app.js` — 장바구니 CRUD (localStorage), 토스트 알림, 네비게이션 스크롤, 모바일 메뉴, 검색, 스크롤 애니메이션
- `js/product-detail.js` — 상세 페이지 렌더링, 이미지 갤러리, 수량 선택, 관련 상품
- `js/cart.js` — 장바구니 페이지 렌더링, 수량 변경, 삭제, 요약 계산, 결제 연결

### 4. HTML 페이지 (4개)
| 파일 | 내용 |
|------|------|
| `index.html` | 메인 페이지 — 히어로 배너, 추천 상품 4개, 카테고리 4개, 전체 상품 |
| `products.html` | 상품 목록 — 카테고리 필터(탭), 정렬, URL 파라미터 연동 |
| `product-detail.html` | 상품 상세 — 이미지 갤러리, 스펙 테이블, 수량 선택, 결제 버튼 |
| `cart.html` | 장바구니 — 수량 변경, 삭제, 총액 계산, 외부 결제 링크 |

---

## 파일 구조

```
불꽃남자/
├── index.html
├── products.html
├── product-detail.html
├── cart.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── products.js
│   ├── product-detail.js
│   └── cart.js
├── SPEC.md
└── handoff.md          ← 본 문서
```

---

## 핵심 구현 패턴

- **상품 데이터**: `js/products.js`의 `PRODUCTS` 배열에 하드코딩 (백엔드 없음)
- **장바구니**: localStorage `cart` 키에 `[{id, quantity}]` 형태로 저장
- **페이지 간 연동**: URL 파라미터 (`?category=mirrorless`, `?search=소니`, `?id=1`)
- **결제**: 상품별 `paymentLink` 속성 → 새 탭에서 외부 결제 페이지 오픈
- **이미지**: 이모지 플레이스홀더 사용 (실제 이미지로 교체 필요)

---

## 미완료 / 추후 작업

- [ ] 실제 상품 이미지 추가 (`images/` 폴더)
- [ ] 실제 결제 링크 연동 (토스페이먼츠/카카오페이 URL 교체)
- [ ] CLAUDE.md 갱신 (새 프로젝트 구조 반영)
- [ ] 상품 데이터 확장 (더 많은 상품 추가 시 `js/products.js` 수정)
- [ ] SEO 메타태그 추가 (og:image, description 등)
- [ ] 파비콘 설정

---

## 실행 방법

빌드 도구 없음. 아무 HTML 파일이나 브라우저에서 직접 열면 됩니다.
```
불꽃남자/index.html → 브라우저에서 열기
```
