export const PROJECT_CATEGORIES = ['Web', 'App', 'Frontend', 'Backend', 'Full-Stack', 'AI / ML', 'Others'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  category: ProjectCategory
  /** 기본 분류 외에도 필터에서 함께 노출할 분류. */
  additionalCategories?: ProjectCategory[]
  /** 없으면 카드에 타이포 기반 대체 이미지가 표시된다. */
  thumbnail?: string
  /** 상세 페이지 대표 이미지(overview.png). 없으면 thumbnail, 그것도 없으면 대체 패널을 쓴다. */
  overview?: string
  period: string
  /** 최근 업데이트 정렬 기준 (YYYY-MM-DD). 없으면 데이터 순서를 따른다. */
  updatedAt?: string
  /** 팀 구성. 모르면 생략한다. size가 1이면 개인 프로젝트로 표시된다. */
  team?: {
    size: number
    /** 파트별 인원. 예: [{ part: "Frontend", count: 2 }] */
    members?: { part: string; count: number }[]
    /** 추가 설명. 예: 산학프로젝트 정보 */
    notes?: string[]
  }
  role: string[]
  /**
   * 서비스 규모·이용 지표. 상세 페이지 상단에 숫자로 표시한다.
   * 전달받은 실제 수치만 적고, 성격(트래픽인지 대상 규모인지)이 드러나도록 label을 쓴다.
   */
  metrics?: {
    /** 예: 운영 중인 서비스의 이용 대상 */
    title: string
    items: { value: string; label: string }[]
    /** 출처 등 작은 설명 */
    note?: string
  }
  techStack: string[]
  /** 서비스의 주요 기능 (서비스가 무엇을 하는지) */
  features: {
    title: string
    description: string
    image?: string
  }[]
  /** 내가 직접 구현한 내용 (이력서의 프로젝트별 bullet) */
  contributions?: {
    title: string
    /** 문장 하나, 또는 여러 줄(배열)이면 목록으로 표시된다. */
    description?: string | string[]
  }[]
  /** 서비스 전체 화면을 한 장에 모은 이미지. 주요 기능 아래에 한 줄 전체로 보여준다. */
  serviceOverview?: {
    image: string
    description?: string
  }
  /** 시스템 아키텍처 구조도. 주요 기능 아래에 한 줄 전체로 보여준다. */
  architecture?: {
    image: string
    description?: string
  }
  /**
   * 현장 검증. 사용자를 직접 만나 테스트하고 피드백을 반영한 과정을 순서대로 적는다.
   * 개선 전후 화면이 있으면 comparisons에 함께 적는다.
   */
  fieldValidation?: {
    /** 예: 성북시각장애인복지관 2차 방문 */
    title: string
    summary: string
    /** 제목이 붙은 목록. 예: { label: '향후 개선 방향', items: [...] } */
    lists?: { label: string; items: string[] }[]
    /** 사용자가 실제로 한 말 */
    quotes?: string[]
    /** 개선 전후 비교 화면 */
    comparisons?: { title: string; before: string; after: string }[]
  }[]
  /**
   * 연구. 서비스 개발과 별개로 진행한 연구·실험을 단계 → 결과 표 → 분석 순서로 보여준다.
   */
  research?: {
    /** 연구 제목. 예: UltraGCN 추천 시스템 구현 및 성능 분석 */
    title: string
    summary: string
    /** 진행 단계. 순서대로 번호가 붙는다. */
    steps: { title: string; description: string | string[] }[]
    /** 실험 결과 표 */
    results?: { caption: string; columns: string[]; rows: string[][]; note?: string }
    /** 제목이 붙은 목록. 예: { label: '결과 분석', items: [...] } */
    lists?: { label: string; items: string[] }[]
  }
  /** 스크린샷 제목 아래 짧은 주석. 예: 본인 담당 화면만 수록했다는 안내 */
  screenshotsNote?: string
  screenshots: {
    /** 분류 이름. 화면 흐름(예: 길찾기) 또는 자료 종류(예: UI / UX, Architecture) */
    category: string
    /** 분류 설명. 갤러리에서 분류 제목 아래에 표시된다. */
    description?: string
    /** 경로만 적거나, 캡션을 붙이려면 { src, caption } 형태로 적는다. */
    images: (string | { src: string; caption?: string })[]
  }[]
  /**
   * 트러블슈팅. 각 항목은 문장 하나 또는 여러 줄(배열)로 적을 수 있다.
   * 문장 안의 `코드`는 백틱으로 감싸면 코드 글꼴로 표시된다.
   */
  troubleshooting?: {
    /** 문제 제목. 예: GPS 스트림 안정화 */
    title?: string
    problem: string | string[]
    cause?: string | string[]
    solution: string | string[]
    /** 개선 효과. 자료에 없으면 생략한다. */
    result?: string | string[]
  }[]
  links: {
    github?: string
    demo?: string
    /** 기타 자료. 주소만 적거나, 버튼 이름을 붙이려면 { label, href } 형태로 적는다. */
    etc?: (string | { label: string; href: string })[]
  }
  featured: boolean
  /** 비고. 프로젝트 정보 카드의 마지막 줄에 표시된다. 예: 산학프로젝트 정보 */
  remarks?: string[]
  /** 수상 내역. 있으면 대표 프로젝트 옆에 손글씨 메모로 표시된다. */
  awards?: {
    /** 정식 명칭 (스크린리더·상세 페이지용) */
    name: string
    /** 손글씨 메모에 쓸 짧은 이름. 없으면 name을 쓴다. */
    short?: string
  }[]
}

/**
 * 작은 프로젝트(Mini Project). 상세 페이지 없이 타임라인에만 한 줄로 보여준다.
 * UI 구현 위주로 진행해 본 프로젝트(Project)만큼 정리할 자료가 없는 경우에 쓴다.
 */
export interface SmallProject {
  id: string
  title: string
  /** 한 줄 설명 */
  description: string
  /** 예: "2024.07 – 2024.08" */
  period: string
  category: ProjectCategory
  techStack: string[]
}
