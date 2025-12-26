# 이미지 폴더 구조 가이드

이 폴더에 아래와 같은 구조로 이미지를 추가하시면 됩니다.

## 📁 폴더 구조

```
public/images/
│
├── hero-product.jpg                 # 메인 히어로 섹션 제품 이미지 (1200x900px 권장)
│
├── products/                        # 제품 이미지
│   ├── composite-fiber.jpg         # 복합섬유
│   ├── peek-parts.jpg              # PEEK 부품
│   ├── silica-mat.jpg              # 실리카 매트
│   ├── ptfe-hose.jpg               # PTFE 호스
│   ├── silicone-hose.jpg           # 실리콘 호스
│   ├── aramid-fiber.jpg            # 아라미드 섬유
│   ├── teflon-valve.jpg            # 테프론 밸브
│   ├── pom-gear.jpg                # POM 기어
│   └── uhmwpe-liner.jpg            # UHMWPE 라이너
│
├── industries/                      # 산업 분야 이미지
│   ├── aerospace.jpg               # 항공/방산 (800x600px)
│   ├── semiconductor.jpg           # 반도체
│   ├── high-temp.jpg               # 고온 산업
│   └── industrial.jpg              # 산업 설비
│
├── gallery/                         # 제품 갤러리 썸네일
│   ├── product-1.jpg               # 갤러리 이미지 1 (400x400px)
│   ├── product-2.jpg               # 갤러리 이미지 2
│   ├── product-3.jpg               # 갤러리 이미지 3
│   ├── product-4.jpg               # 갤러리 이미지 4
│   ├── product-5.jpg               # 갤러리 이미지 5
│   └── product-6.jpg               # 갤러리 이미지 6
│
├── partners/                        # 파트너사 로고 (흰색 배경, PNG)
│   ├── samsung.png                 # 삼성전자 로고
│   ├── lg-chem.png                 # LG화학 로고
│   ├── sk-hynix.png                # SK하이닉스 로고
│   ├── hyundai.png                 # 현대자동차 로고
│   ├── hanwha.png                  # 한화에어로스페이스 로고
│   ├── posco.png                   # POSCO 로고
│   ├── gs-caltex.png               # GS칼텍스 로고
│   └── doosan.png                  # 두산중공업 로고
│
└── certs/                           # 인증서 이미지
    ├── iso9001.png                 # ISO 9001 인증
    ├── iso14001.png                # ISO 14001 인증
    ├── as9100.png                  # AS9100 인증
    ├── iatf.png                    # IATF 16949 인증
    └── kc.png                      # KC 인증
```

## 📷 이미지 권장 사양

### 제품 이미지
- 형식: JPG 또는 PNG
- 해상도: 1200x900px (4:3 비율)
- 파일 크기: 500KB 이하
- 배경: 깨끗한 흰색 또는 밝은 회색

### 산업 분야 이미지
- 형식: JPG
- 해상도: 800x600px
- 파일 크기: 300KB 이하
- 스타일: 실제 산업 현장 사진 또는 고품질 스톡 이미지

### 파트너사 로고
- 형식: PNG (투명 배경)
- 해상도: 300x150px
- 파일 크기: 50KB 이하
- 색상: 원본 컬러 또는 단색 버전

### 인증서 이미지
- 형식: PNG
- 해상도: 200x200px
- 파일 크기: 30KB 이하

## 💡 이미지 추가 팁

1. **최적화**: 웹용으로 이미지를 압축하여 로딩 속도를 개선하세요
2. **일관성**: 같은 카테고리의 이미지는 비슷한 스타일과 톤을 유지하세요
3. **품질**: 최소 72dpi 이상의 해상도를 유지하세요
4. **네이밍**: 파일명은 영문 소문자와 하이픈(-)만 사용하세요

## 🎨 이미지가 없을 경우

이미지가 준비되지 않았어도 괜찮습니다!
각 컴포넌트에 플레이스홀더가 표시되도록 구현되어 있어, 이미지 없이도 레이아웃을 확인할 수 있습니다.

## 📝 이미지 교체 방법

1. 위 폴더 구조에 맞게 이미지를 추가합니다
2. 파일명을 코드에 명시된 것과 동일하게 맞춥니다
3. 브라우저를 새로고침하면 자동으로 반영됩니다

---

**참고**: Next.js의 Image 컴포넌트가 자동으로 이미지를 최적화하므로,
원본 이미지는 고품질로 준비하시면 됩니다.