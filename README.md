# Yeojin's Archive

지금까지 진행한 프로젝트를 한곳에 모아 소개하는 개인 프로젝트 아카이브입니다.
프로젝트 목록에 그치지 않고, 실제 서비스 화면·설계 자료·개발 과정·트러블슈팅을 함께 정리했습니다.

**🔗 https://yeojin-archive.vercel.app**

<br />

## 주요 화면

| 페이지 | 내용 |
|---|---|
| **홈** `/` | 소개 문구, 대표 프로젝트(Featured), 분야별 필터가 있는 전체 프로젝트 목록, 연도별 타임라인 |
| **프로젝트 상세** `/projects/[slug]` | 개요·팀 구성·담당 역할, 주요 기능, 아키텍처, 구현 내용, 단계별 스크린샷, 트러블슈팅 |
| **About** `/about` | 경력, 학력, 기술, 수상, 자격증, 활동 |

<br />

## 수록 프로젝트

| 프로젝트 | 분야 | 기간 |
|---|---|---|
| [길벗](https://yeojin-archive.vercel.app/projects/gilbut) | App | 2026.01 – 2026.05 |
| [대치2동성당 웹페이지 리뉴얼](https://yeojin-archive.vercel.app/projects/daechi2-church) | Web | 2026.01 – 2026.10 |
| [MiYO](https://yeojin-archive.vercel.app/projects/miyo) | App | 2025.09 – 2025.10 |
| [Filto](https://yeojin-archive.vercel.app/projects/filto) | App | 2025.03 – 2025.11 |
| [Timing](https://yeojin-archive.vercel.app/projects/timing) | Web | 2026.05 – 2026.06 |
| [openER](https://yeojin-archive.vercel.app/projects/opener) | Web | 2026.02 |
| [온담](https://yeojin-archive.vercel.app/projects/ondam) | Web | 2025.01 – 2025.05 |

<br />

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) |
| Language | TypeScript |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Deployment | Vercel |
| Data | TypeScript 데이터 파일 (`src/data`) |

UI 라이브러리 없이 필요한 컴포넌트를 직접 만들었습니다.

<br />

## 구현 포인트

- **데이터와 UI 분리**: 프로젝트 정보는 `src/data/projects.ts`에서만 관리합니다. 값이 없는 항목(스크린샷, 트러블슈팅, 링크 등)은 화면에 표시되지 않습니다.
- **정적 생성**: 모든 프로젝트 상세 페이지를 빌드할 때 미리 만들어 둡니다(`generateStaticParams`).
- **이미지 최적화**: `next/image`로 크기와 포맷을 최적화하고, 화면 밖 이미지는 지연 로딩합니다. 이미지 원본 비율은 빌드 시 파일 헤더에서 읽습니다.
- **스크린샷 갤러리**: 화면을 단계별로 묶어 보여주고, 현재 단계를 따라가는 내비게이션을 제공합니다. 데스크톱은 오른쪽 메뉴, 모바일은 상단 막대입니다.
- **이미지 뷰어(Lightbox)**: 브라우저 기본 `<dialog>`를 사용해 Esc 닫기와 포커스 가두기를 처리합니다. 앞뒤 이미지를 미리 받아 두어 넘김이 끊기지 않게 했습니다.
- **반응형**: 모바일에서는 섹션 이동용 목차 버튼과 하단 시트를 제공합니다.
- **접근성**: 시맨틱 마크업, 이미지 대체 텍스트, 키보드 조작, 포커스 표시를 지원합니다. '동작 줄이기' 설정을 켜면 큰 움직임만 줄이고 색·페이드 같은 반응은 유지합니다.
- **SEO**: 페이지마다 title, description, Open Graph 정보를 설정했습니다.

<br />

## 폴더 구조

```text
src/
├── app/                  # 라우트 (홈, About, 프로젝트 상세), 전역 스타일, 아이콘
│   └── projects/[slug]/
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── projects/         # 카드, 필터, 타임라인, 대표 프로젝트
│   │   └── detail/       # 상세 페이지 섹션 (정보 카드, 목차, 갤러리 등)
│   └── ui/               # 공통 UI (Lightbox, 기술 배지, 손글씨 메모 등)
├── data/                 # 프로젝트·프로필·사이트 정보
├── lib/                  # 데이터 조회, 이미지 크기 읽기 등
└── types/                # Project 타입

public/images/
├── brand/                # 로고
├── profile/              # About 페이지 이미지
└── projects/<slug>/      # 프로젝트별 썸네일, 대표 이미지, 스크린샷
```

<br />

## 새 프로젝트 추가하기

1. `public/images/projects/<slug>/`에 이미지를 넣습니다. 폴더 이름은 프로젝트 `slug`와 같게 합니다.
2. `src/data/projects.ts`의 `projects` 배열에 항목을 추가합니다. 필드 설명은 `src/types/project.ts`에 있습니다.
3. 대표 프로젝트로 보이려면 `featured: true`로 설정합니다.

상세 페이지 주소(`/projects/<slug>`)와 홈 목록, 타임라인은 자동으로 만들어집니다.

<br />

## 로컬 실행

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev     # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

<br />

## 배포

`main` 브랜치에 push하면 Vercel이 자동으로 빌드하고 배포합니다.
