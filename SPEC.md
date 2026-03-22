# 불꽃남자 — 디지털 카메라 쇼핑몰 스펙 문서

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 프로젝트명 | 불꽃남자 |
| 목적 | 디지털 카메라 온라인 판매 쇼핑몰 |
| 기술 스택 | HTML / CSS / JavaScript (빌드 도구 없음) |
| 백엔드 | 없음 (프론트엔드 전용) |
| 결제 방식 | 외부 결제 링크 연동 (토스페이먼츠, 카카오페이) |
| 디자인 | 다크 모드 + 모던 미니멀 |
| 언어 | 한국어 |

---

## 2. 파일 구조

```
불꽃남자/
├── index.html          # 메인 페이지 (히어로, 추천 상품, 카테고리)
├── products.html       # 상품 목록 페이지
├── product-detail.html # 상품 상세 페이지
├── cart.html           # 장바구니 페이지
├── css/
│   └── style.css       # 공통 스타일
├── js/
│   ├── app.js          # 공통 기능 (네비게이션, 검색, 유틸리티)
│   ├── products.js     # 상품 데이터 및 목록 렌더링
│   ├── product-detail.js # 상세 페이지 로직
│   └── cart.js         # 장바구니 로직 (localStorage)
├── images/             # 상품 이미지 (플레이스홀더 사용)
├── SPEC.md             # 본 문서
└── CLAUDE.md           # Claude Code 지침
```

---

## 3. 페이지별 상세 스펙

### 3.1 메인 페이지 (`index.html`)

| 섹션 | 설명 |
|------|------|
| 네비게이션 | 로고(불꽃남자), 메뉴(홈/상품/장바구니), 검색바, 장바구니 아이콘(수량 뱃지) |
| 히어로 배너 | 대형 이미지 + 캐치프레이즈, CTA 버튼("상품 보러가기") |
| 추천 상품 | 4개 상품 카드 그리드 (이미지, 이름, 가격, 장바구니 담기 버튼) |
| 카테고리 | 미러리스 / DSLR / 컴팩트 / 액션캠 4개 카테고리 카드 |
| 푸터 | 상호명, 연락처, SNS 링크, 저작권 표시 |

### 3.2 상품 목록 페이지 (`products.html`)

| 기능 | 설명 |
|------|------|
| 필터 | 카테고리별 필터 (전체/미러리스/DSLR/컴팩트/액션캠) |
| 정렬 | 최신순, 가격 낮은순, 가격 높은순 |
| 상품 카드 | 이미지, 브랜드, 상품명, 가격, 장바구니 담기 버튼 |
| 레이아웃 | 반응형 그리드 (데스크탑 3열, 태블릿 2열, 모바일 1열) |
| 검색 | 상품명/브랜드 기준 실시간 필터링 |

### 3.3 상품 상세 페이지 (`product-detail.html`)

| 기능 | 설명 |
|------|------|
| 이미지 갤러리 | 메인 이미지 + 썸네일 목록 (클릭 시 메인 이미지 교체) |
| 상품 정보 | 브랜드, 상품명, 가격, 상세 설명 |
| 스펙 테이블 | 센서, 화소, ISO, 연사속도, 동영상, 무게 등 |
| 수량 선택 | +/- 버튼으로 수량 조절 |
| 액션 버튼 | "장바구니 담기", "바로 구매" (외부 결제 링크) |
| 관련 상품 | 같은 카테고리 상품 3개 추천 |

### 3.4 장바구니 페이지 (`cart.html`)

| 기능 | 설명 |
|------|------|
| 상품 목록 | 이미지, 상품명, 단가, 수량 변경(+/-), 소계, 삭제 버튼 |
| 요약 | 총 상품 수, 총 금액 표시 |
| 결제 버튼 | "결제하기" → 외부 결제 링크(토스페이먼츠/카카오페이) 연결 |
| 비어있을 때 | "장바구니가 비어있습니다" 메시지 + 쇼핑 계속하기 링크 |
| 저장 방식 | localStorage에 JSON 형태로 저장 |

---

## 4. 상품 데이터 구조

```javascript
{
  id: 1,
  name: "소니 A7 IV",
  brand: "Sony",
  category: "mirrorless",       // mirrorless, dslr, compact, action
  price: 2890000,
  images: ["img1.jpg", "img2.jpg", "img3.jpg"],
  description: "풀프레임 미러리스 카메라...",
  specs: {
    sensor: "풀프레임 35mm",
    megapixels: "33MP",
    iso: "100-51200",
    fps: "10fps",
    video: "4K 60p",
    weight: "658g"
  },
  paymentLink: "https://example.com/pay/1"
}
```

---

## 5. 디자인 시스템

### 5.1 색상

| 변수 | 값 | 용도 |
|------|-----|------|
| `--bg-primary` | `#0a0a0f` | 배경 |
| `--bg-secondary` | `#14141f` | 카드/섹션 배경 |
| `--bg-tertiary` | `#1e1e2e` | 입력 필드/호버 |
| `--text-primary` | `#f0f0f0` | 본문 텍스트 |
| `--text-secondary` | `#8888a0` | 보조 텍스트 |
| `--accent` | `#ff4d4d` | 강조색 (불꽃 컨셉) |
| `--accent-hover` | `#ff6b6b` | 강조색 호버 |
| `--border` | `#2a2a3a` | 테두리 |

### 5.2 타이포그래피

- 폰트: `'Pretendard'`, fallback `'Apple SD Gothic Neo'`, `sans-serif`
- 제목: 700 (Bold)
- 본문: 400 (Regular)
- 가격: 600 (SemiBold)

### 5.3 컴포넌트

- 카드: `border-radius: 12px`, `border: 1px solid var(--border)`, 호버 시 `translateY(-4px)` + 그림자
- 버튼 (Primary): `background: var(--accent)`, `border-radius: 8px`, 호버 시 밝아짐
- 버튼 (Secondary): `border: 1px solid var(--accent)`, 투명 배경
- 입력 필드: `background: var(--bg-tertiary)`, `border-radius: 8px`

### 5.4 반응형 브레이크포인트

| 브레이크포인트 | 대상 |
|---------------|------|
| `1024px` | 태블릿 |
| `768px` | 태블릿 세로 |
| `480px` | 모바일 |

---

## 6. 주요 기능 동작

### 6.1 검색
- 네비게이션 검색바에 입력 시 상품명/브랜드 기준 필터링
- 메인 페이지에서 검색 시 `products.html?search=키워드`로 이동

### 6.2 장바구니 (localStorage)
- `cart` 키에 `[{id, quantity}]` 배열 저장
- 추가/수량변경/삭제 시 즉시 localStorage 업데이트
- 네비게이션 장바구니 아이콘에 총 수량 뱃지 실시간 반영

### 6.3 외부 결제 연동
- 상품별 `paymentLink` 속성에 외부 결제 URL 설정
- "바로 구매" / "결제하기" 클릭 시 새 탭에서 결제 페이지 오픈
- 데모용으로 플레이스홀더 URL 사용 (실제 연동 시 교체)

### 6.4 URL 파라미터 활용
- `products.html?category=mirrorless` — 카테고리 필터 적용
- `products.html?search=소니` — 검색어 필터 적용
- `product-detail.html?id=1` — 상품 ID로 상세 정보 표시

---

## 7. 샘플 상품 목록 (8개)

| ID | 상품명 | 브랜드 | 카테고리 | 가격 |
|----|--------|--------|----------|------|
| 1 | 소니 A7 IV | Sony | 미러리스 | ₩2,890,000 |
| 2 | 캐논 EOS R6 Mark II | Canon | 미러리스 | ₩3,190,000 |
| 3 | 니콘 Z6 III | Nikon | 미러리스 | ₩2,990,000 |
| 4 | 캐논 EOS 90D | Canon | DSLR | ₩1,590,000 |
| 5 | 니콘 D780 | Nikon | DSLR | ₩2,290,000 |
| 6 | 소니 RX100 VII | Sony | 컴팩트 | ₩1,490,000 |
| 7 | 리코 GR IIIx | Ricoh | 컴팩트 | ₩1,190,000 |
| 8 | 고프로 HERO12 Black | GoPro | 액션캠 | ₩520,000 |

---

## 8. 성능 및 접근성

- 이미지: CSS gradient 플레이스홀더 사용 (외부 이미지 의존 없음)
- 애니메이션: `prefers-reduced-motion` 미디어 쿼리 대응
- 시맨틱 HTML: `<header>`, `<main>`, `<nav>`, `<section>`, `<footer>` 사용
- 가격 표시: `toLocaleString('ko-KR')` 으로 원화 포맷
