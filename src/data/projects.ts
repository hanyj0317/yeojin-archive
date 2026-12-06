import type { Project, SmallProject } from '@/types/project'

/**
 * 프로젝트 데이터. 출처: 이력서(261111ver) Key Projects / Additional Projects.
 *
 * - 이력서에 적힌 내용만 옮겼다. 모르는 정보(팀 인원 등)는 비워 둔다.
 * - TODO(images): public/images/projects/<slug>/thumbnail.png 를 추가한 뒤 thumbnail 경로를 입력한다.
 * - 배열 순서 = 전체 프로젝트 목록 순서.
 */
export const projects: Project[] = [
  {
    id: 'gilbut',
    slug: 'gilbut',
    title: '길벗',
    description: '장애물 탐지 결과를 기반으로 회피 경로를 안내하는 시각장애인 보행 길찾기 서비스',
    category: 'App',
    additionalCategories: ['Frontend'],
    thumbnail: '/images/projects/gilbut/thumbnail-gilbut2.png',
    period: '2026.01 – 2026.05',
    team: {
      size: 6,
      members: [
        { part: 'Frontend', count: 2 },
        { part: 'Backend', count: 2 },
        { part: 'AI', count: 2 },
      ],
    },
    role: ['Frontend (Flutter)', 'Team Lead'],
    techStack: ['Flutter', 'speech_to_text', 'geolocator'],
    // 출처: 최종 발표자료 '주요 기능'(14–15p), '"길벗"이란?'(13p)
    features: [
      {
        title: '장애물 탐지 및 회피 방향 안내',
        description: '스마트폰 카메라로 보행 중 위험한 장애물을 실시간 탐지합니다. YOLOv11s로 사람·차량·자전거·킥보드 등을 인식하고, YOLOv26-Seg로 보행 가능 영역을 분석해 실제 위험 여부를 판단하며, Depth Anything V2 Metric Outdoor로 장애물까지의 거리를 추정합니다. 장애물의 위치·거리·위험도를 바탕으로 안전한 회피 방향을 안내합니다.',
      },
      {
        title: '길찾기',
        description: '현재 위치와 목적지를 바탕으로 보행 경로를 안내합니다. TMAP 보행자 경로 API로 이동 거리, 소요 시간, 회전 지점 등 핵심 정보를 제공하고, 통합 모드에서는 경로 안내와 장애물 탐지를 함께 제공합니다.',
      },
      {
        title: '음성 및 햅틱 안내',
        description: '화면을 보지 않아도 정보를 알 수 있도록 음성(TTS)과 진동(햅틱)으로 안내합니다. 위험 상황, 방향 안내, 길찾기 정보를 멀티모달 방식으로 전달합니다.',
      },
      {
        title: '접근성 중심 사용자 인터페이스',
        description: '시각장애인의 사용성을 고려한 간단하고 직관적인 모바일 UI입니다. 큰 버튼과 최소한의 조작으로 누구나 쉽게 쓸 수 있도록 설계했습니다.',
      },
    ],
    // 출처: 최종 발표자료 '시스템 아키텍처'(20p)
    architecture: {
      image: '/images/projects/gilbut/architecture.png',
      description: 'Flutter 앱이 카메라·GPS·마이크 입력을 AWS 위의 Spring 백엔드로 보내고, FastAPI AI 서버의 분석 결과를 웹소켓으로 받아 음성·진동으로 안내합니다.',
    },
    // 출처: 최종 발표자료 7–10p, 16–17p. 방문 사진은 다른 분들의 얼굴이 나와 넣지 않았다.
    fieldValidation: [
      {
        title: '성북시각장애인복지관 1차 방문',
        summary: '시각장애 이해 교육과 흰지팡이 보행 체험, 서비스 기획 인터뷰를 진행했습니다.',
        lists: [
          {
            label: '흰지팡이 체험에서 겪은 어려움',
            items: ['방향 감각 상실: 몇 걸음만 걸어도 어느 방향을 보고 있는지 알 수 없음', '소리로만 판단해야 하는 두려움: 차와 자전거가 얼마나 가까운지 귀에만 의존', '끊임없는 긴장과 집중: 매 순간이 판단의 연속', '점자블록 단절의 막막함: 블록이 끊기면 다음 걸음을 어디에 내디딜지 알 수 없음'],
          },
        ],
      },
      {
        title: '성북시각장애인복지관 2차 방문',
        summary: '저시력 시각장애인 직원과 시나리오 기반 기능 테스트를 진행해 장애물 탐지·길찾기의 사용성을 검증하고, 나온 개선 과제 6가지를 모두 반영했습니다.',
        lists: [
          {
            label: '반영한 개선 과제',
            items: [
              '불필요한 정보 제거·필터링: 정보가 많아 혼란스러움 → 핵심 위험 요소 중심으로 안내',
              '음성 우선순위·충돌 해결: 음성이 겹치거나 끊김 → cooldown과 중요도 기반 순서 확립',
              '기능 분리: 동시 사용 시 인지 부담 → 탐지 전용 / 길찾기 전용 / 통합 모드로 분리',
              '탐지 범위·정확도 개선: 먼 객체까지 탐지 → 근거리 제한, 경로 기준 필터링',
              '실시간 처리 성능 개선: 안내 지연 → 지나간 객체 알림 방지, 응답 속도 최적화',
              '설정 UI를 슬라이더에서 버튼으로: TalkBack 환경에서 드래그 조작이 어려움 → 간결·보통·상세 탭 버튼과 -/+ 버튼으로 대체',
            ],
          },
        ],
        comparisons: [
          {
            title: '기능 분리: 홈 화면',
            before: '/images/projects/gilbut/field-validation/home-menu-before.png',
            after: '/images/projects/gilbut/screenshots/ui-ux/home.png',
          },
          {
            title: '슬라이더 → 버튼: 안내 스타일 설정',
            before: '/images/projects/gilbut/field-validation/settings-slider-before.png',
            after: '/images/projects/gilbut/screenshots/ui-ux/settings-personalization.png',
          },
        ],
      },
      {
        title: '서울시립노원시각장애인복지관 방문',
        summary: '시각장애인 사용자 3명에게 완성된 앱을 직접 시연하고, 최종 만족도와 향후 개선 방향을 들었습니다.',
        quotes: ['UI가 직관적이고 뭘 누르면 되는지 바로 알 수 있어서 좋아요.', '속도, 볼륨, 진동 다 조절할 수 있어요? 저한테 맞게 설정할 수 있겠네요.', '장애물이 위험할수록, 가까울수록 강한 진동 방식이 충분히 효과적이에요.', '버튼마다 뭔지 말해줘서 헷갈리지 않아요.', '실제 보행에 도움이 될 것 같아요. 기대가 돼요.'],
        lists: [
          {
            label: '향후 개선 방향',
            items: ['신호등 유무 안내: 유·무신호 횡단보도 구분', '장애물 거리 정보를 음성으로 제공', '파라솔·간판·줄 같은 공중 장애물을 높이(하단·중간·머리) 기준으로 안내', '시스템 TalkBack 음성 속도와 앱 TTS 속도 연동', '글자 크기·배경색·대비 등 사용자 맞춤 접근성 설정'],
          },
        ],
      },
    ],
    // 출처: 이력서 + GitHub 커밋 143개(diff 전체)와 PR 28개(hanyj0317, 2026.02–05)
    contributions: [
      {
        title: '접근성 중심 UI/UX와 스크린리더 대응',
        description: '큰 버튼과 단순한 화면 구성으로 설계하고, 길찾기·장소 화면 전체에 TalkBack용 Semantics를 적용. 카드는 하나의 버튼으로 묶어 읽히고, 편집 모드에서는 삭제 버튼을 따로 읽히게 하며, 섹션 제목은 header로 지정하고 장식 아이콘은 읽기에서 제외',
      },
      {
        title: '목적지 검색',
        description: 'STT 음성 입력(한국어 받아쓰기 모드)과 텍스트 입력을 지원하고, 입력 300ms 디바운스 장소 검색과 페이지네이션 무한 스크롤을 구현. 검색 결과를 고른 직후 검색이 다시 실행되는 race condition을 방지',
      },
      {
        title: '현재 위치와 주소',
        description: '정확도 조건을 둔 위치 획득(캐시 위치 우선 사용, 타임아웃과 마지막 위치 폴백), 20m 이동 시 주소 자동 갱신. 역지오코딩 결과의 출처(정확한 주소·주변 장소·행정구역)에 따라 재시도 여부를 나누고, 실패 시 재시도 버튼 제공',
      },
      {
        title: '장소 관리',
        description: '즐겨찾기 조회·추가·삭제, 최근 검색 장소 조회·전체 삭제 API를 인증 토큰과 함께 연동. 장소 추가 화면(주소 검색, 이름, 대표 아이콘 7종)과 편집 모드, 삭제 확인 다이얼로그 구현',
      },
      {
        title: '실시간 경로 안내',
        description: [
          '경로 API 응답을 회전 지점과 경로선으로 나눠, 실시간 GPS 위치에 따라 안내 단계를 자동으로 진행',
          '회전 지점 통과 판정: 지점 15m 안으로 들어온 뒤 가장 가까웠던 거리에서 8m 멀어지면 통과로 처리해, 횡단보도를 건너기 전에 다음 안내로 넘어가는 문제를 방지',
          '경로 이탈 감지: 진행 중인 경로 구간(선분)까지의 거리가 20m를 넘는 일이 3번 연속되면 현재 위치에서 자동 재탐색. 정확도 20m를 넘는 GPS 값은 무시',
          '경로 데이터로 계산한 출발·목적지 방위(8방위) 안내, 출발 개요 카드(총 거리·시간·첫 행동), 목적지 도착 판정',
          '가로 모드 고정 화면에서 카메라 노치 영역을 피하도록 여백 계산',
        ],
      },
      {
        title: '음성(TTS) 안내',
        description: ['길찾기 전용 TTS 서비스: 출발 개요 후 거리 단계별(40m 서버 안내문, 20m "잠시 후", 8m 행동 지시)로 안내하고 단계마다 한 번만 말하도록 중복 방지', '장애물 탐지 음성과 채널을 나눠 우선순위 처리: 가까운 회전 지시와 위험도 높은 장애물 경고는 즉시 끊고 출력하고, 나머지 길안내는 탐지 음성이 끝날 때까지 대기열에서 기다림'],
      },
      {
        title: '횡단보도 음성신호기 안내',
        description: '경로의 횡단보도 지점마다 주변 음성신호기 설치 여부를 미리 조회해 캐싱하고, 횡단보도 안내 카드와 음성에 함께 안내',
      },
      {
        title: '길찾기 전용 모드',
        description: '통합 모드(길찾기 + 장애물 탐지)에서 길찾기만 쓰는 모드를 분리해 하단 탭에 추가하고, 모드에 따라 카메라·장애물 탐지를 켜고 끔. geolocator가 동시 스트림을 지원하지 않아 생긴 위치 미수신 문제는 화면 간 스트림 취소로 해결',
      },
      {
        title: '설정과 정보 화면',
        description: '사용 방법, 앱 정보, 이용 약관·개인정보 처리 방침(요약과 전체 보기), 계정 화면을 만들고 프로필 API를 연동해 닉네임 표시',
      },
      {
        title: '재사용 컴포넌트와 화면 구조',
        description: '공통 버튼, 음성 입력·지우기를 갖춘 입력창, 장소 카드, 안내 카드 컴포넌트와 하단 내비게이션 바, 라우터를 설계해 유지보수성과 확장성을 확보',
      },
      {
        title: '실기기 보행 테스트용 디버그 도구',
        description: '현재 안내 단계, 남은 거리, 통과 판정, 경로 이탈 거리, GPS 정확도를 실시간으로 보여주는 디버그 오버레이를 디버그 빌드에서만 표시해, 현장 테스트에서 판정 기준을 조정하는 데 활용',
      },
      {
        title: 'iOS 빌드와 권한 문제 해결',
        description: 'iOS 빌드 실패(KakaoSDKAuth 네이티브 의존성)와 권한 팝업이 뜨지 않는 문제(permission_handler 빌드 플래그 누락)를 원인 분석 후 수정',
      },
    ],
    screenshots: [
      {
        category: '시작하기',
        description: '카카오 계정으로 시작하고, 기능별로 필요한 권한을 안내합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/login.png', caption: '카카오 계정으로 시작하기, 사용 가이드 보기' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/permissions.png', caption: '권한 안내 (카메라·위치 필수, 마이크·알림 선택)' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/location-permission.png', caption: '위치 권한 요청' },
        ],
      },
      {
        category: '홈',
        description: '장애물 탐지, 길찾기, 통합 모드, 설정으로 바로 이동합니다.',
        images: [{ src: '/images/projects/gilbut/screenshots/ui-ux/home.png', caption: '기능 메뉴' }],
      },
      {
        category: '장애물 탐지',
        description: '카메라로 보행 중 위험물을 실시간으로 감지합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/obstacle-detection.png', caption: '탐지 시작' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/obstacle-detection-live.png', caption: '실시간 감지 중: 감지된 장애물의 거리, 방향, 진동 안내' },
        ],
      },
      {
        category: '길찾기',
        description: '목적지까지 가장 안전한 경로로 안내합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-search.jpg', caption: '현재 위치 확인과 목적지 선택' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-start.jpg', caption: '안내 시작 (총 거리, 소요 시간, 첫 안내)' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-turn.jpg', caption: '회전 지점 안내와 음성 안내 문장' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-crosswalk.png', caption: '횡단보도 안내 (음향신호기가 있는 횡단보도)' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-reroute.jpg', caption: '경로를 벗어나면 경로 재탐색' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/navigation-arrival.jpg', caption: '목적지 도착과 안내 종료' },
        ],
      },
      {
        category: '통합 모드',
        description: '경로 안내와 장애물 감지를 함께 제공합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/integrated-mode-start.jpg', caption: '통합 모드 시작' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/integrated-mode-safe.jpg', caption: '카메라로 주변을 보며 안내 (경로 상태 안전)' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/integrated-mode.jpg', caption: '전방 차량 감지 시 위험 경고' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/integrated-mode-motorcycle.jpg', caption: '9시 방향 오토바이 감지 시 위험 경고' },
        ],
      },
      {
        category: '장소 관리',
        description: '자주 가는 장소를 저장하고 편집합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/saved-places.png', caption: '저장된 장소 목록' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/saved-places-edit.png', caption: '저장된 장소 편집' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/add-place.png', caption: '장소 추가' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/add-place-filled.png', caption: '주소 검색과 아이콘 선택' },
        ],
      },
      {
        category: '설정',
        description: '안내 방식과 알림을 설정하고, 계정과 앱 정보를 관리합니다.',
        images: [
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-personalization.png', caption: '안내 문장 길이, 재생 속도, 진동 강도' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-notifications.png', caption: '알림과 소리, 앱 정보 메뉴' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-account.png', caption: '계정 (카카오 로그인 상태, 로그아웃, 회원 탈퇴)' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-app-info.png', caption: '앱 정보' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-terms.png', caption: '이용 약관' },
          { src: '/images/projects/gilbut/screenshots/ui-ux/settings-privacy.png', caption: '개인정보 처리 방침' },
        ],
      },
    ],
    // 출처: 발표 자료(PPT) "문제점 및 해결방안" 슬라이드
    troubleshooting: [
      {
        title: '음성 텍스트 입력(STT) 정확도 개선',
        problem: ['발화자에 따라 음성 입력이 제대로 이루어지지 않는 문제', '음성 입력 결과가 한 번에 반환되어 실시간으로 확인할 수 없음'],
        solution: ['실시간 음성 인식: `partialResults: true` 적용으로 음성 중간 결과를 즉시 UI에 반영', '문장 단위 인식: `ListenMode.dictation` 사용으로 자연스러운 문장 생성', '자동 종료 처리: `pauseFor`를 4초로 설정해 음성 입력이 없으면 자동 종료', '입력 제어: 중복 실행 방지와 최대 입력 시간 20초(`listenFor`)로 안정적인 입력 흐름 유지'],
        result: ['사용성 향상, 인식 정확도 개선', '안정적인 음성 입력 UX 제공'],
      },
      {
        title: 'GPS 스트림 안정화',
        problem: ['통합 모드와 길찾기 모드를 분리하면서 같은 페이지를 재사용해, 탭 변수 하나로 두 모드의 로직을 분기 처리하는 구조로 설계', '하나의 페이지에서 두 모드가 GPS 스트림을 공유해, 탭 전환 시 이전 스트림이 정리되지 않은 채 남음', '그 결과 안내를 시작해도 TTS와 거리 계산이 동작하지 않음'],
        cause: '`geolocator`는 동시 스트림을 1개만 지원해, 이전 화면의 스트림이 살아 있으면 새 이벤트를 받지 못함',
        solution: ['화면 전환 전 `await cancel()` 후 push: 기존 GPS 연결을 완전히 끊은 뒤 새 화면으로 넘어가도록 순서 변경', '스트림 방식을 `getCurrentPosition()` 일회성 호출로 대체: GPS를 계속 켜두는 대신 필요할 때만 위치를 받아오도록 변경'],
      },
      {
        title: '경로 이탈 감지 오판',
        problem: ['실외 테스트에서 경로를 정확히 따라 걷고 있는데도 "경로를 이탈했습니다"로 판정해 자동 재탐색을 반복', '재탐색이 반복될수록 TTS 안내가 끊기고 사용자 경험이 크게 저하됨'],
        cause: ['POINT 좌표 기준의 구조적 오류: 경로 API의 방향 전환 지점(POINT)과 현재 GPS 위치 간 직선 거리로 이탈을 판정해, 두 지점 사이 직선 구간을 걸을 때 가장 가까운 POINT까지 거리가 수십 미터에 달해 정상 보행 중에도 이탈로 오판', '이미 지나온 구간 재검사: 이탈 판정 시 경로 전체를 처음부터 순회해, 이미 지나온 뒤쪽 구간이 "가장 가깝다"고 판단되어 이탈로 이어짐', '목적지 근처 GPS 흔들림: 도착 직전 GPS 좌표가 수 미터씩 흔들려 이탈 임계값을 넘고, 실제로는 도착했는데 재탐색이 실행됨'],
        solution: ['POINT에서 LINE(선분) 기준으로 전환: 경로 선분까지의 수직 거리를 계산해, 선분 위 어느 위치에 있어도 거리가 0에 가깝게 측정', '경로 인덱스 단방향 전진: 이미 지나온 구간은 검사에서 제외하고, 경로 인덱스가 앞으로만 진행하도록 변경', '목적지 50m 이내 이탈 감지 비활성화: 도착 직전 구간에서는 이탈 감지보다 도착 판정을 우선'],
      },
    ],
    links: { github: 'https://github.com/kookmin-sw/2026-capstone-16' },
    featured: true,
    awards: [
      { name: '2026 국민대학교 소프트웨어융합대학 KMUCS-EXPO 캡스톤디자인 졸업 작품 전시회 대상', short: '국민대학교 KMUCS-EXPO 대상' },
      { name: '2026 국민대학교 캡스톤디자인 아이디어 경진대회 장려상', short: '국민대학교 캡스톤 아이디어 경진대회 장려상' },
      {
        name: '2026 AI·SW인재페스티벌 우수작품 경진대회 우수상(인공지능·소프트웨어중심대학 협의회장상)',
        short: '2026 AI·SW인재페스티벌 우수상',
      },
    ],
  },
  {
    id: 'daechi2-church',
    slug: 'daechi2-church',
    title: '대치2동성당 웹페이지 리뉴얼',
    description: '신자 약 6,800명 규모 대치2동 성당의 공식 웹사이트를 사용자 중심 디자인, 모바일 반응형, 관리자의 콘텐츠 직접 관리를 목표로 리뉴얼',
    category: 'Web',
    additionalCategories: ['Frontend'],
    thumbnail: '/images/projects/daechi2-church/thumbnail-daechi22.png',
    period: '2026.01 – 2026.10',
    team: {
      size: 5,
      members: [
        { part: 'Frontend', count: 3 },
        { part: 'Backend', count: 2 },
      ],
    },
    role: ['Frontend (React)'],
    // 출처: 성당 측 전달 (2026.12). 웹사이트 트래픽이 아니라 성당 공동체 규모
    metrics: {
      title: '실제 운영 중 · 서비스 대상 규모',
      items: [
        { value: '약 6,800명', label: '전체 신자' },
        { value: '약 1,800명', label: '미사·모임 참석 인원' },
        { value: '1,200–1,300명', label: '주일 미사 참석' },
      ],
    },
    techStack: ['React', 'React Router', 'Axios', 'Kakao Maps SDK', 'dnd-kit', 'JSZip', 'PDF.js'],
    // 출처: 사용자 설명 (리뉴얼 목표)
    features: [
      {
        title: '사용성 중심의 디자인 개선',
        description: '기존 홈페이지보다 사용자가 쉽게 이용할 수 있도록 화면 구성과 디자인을 개선',
      },
      { title: '모바일 반응형', description: '모든 페이지를 모바일 화면에 맞게 구현' },
      {
        title: '관리자의 콘텐츠 직접 관리',
        description: '기존에는 내용을 추가·수정하려면 외주 업체에 연락해야 했지만, 이제 관리자가 로그인해 콘텐츠를 직접 등록·수정·삭제',
      },
      {
        title: '관리자 전용 회원가입',
        description: '회원가입은 성당 관리직만 할 수 있고, 편집 기능은 로그인한 관리자에게만 제공',
      },
    ],
    // 출처: GitHub 커밋 161개(diff 전체, hanyj0317, 2026.04–10)
    contributions: [
      {
        title: '프로젝트 초기 세팅과 API 연동 구조',
        description: 'Vite + React 프로젝트를 처음 구성하고, Axios 공통 인스턴스(세션 쿠키 자동 전송, 401 응답 시 로그인 이동)와 도메인별 API 모듈을 작성',
      },
      {
        title: '관리자 콘텐츠 관리 공통 구조',
        description: '관리자로 로그인했을 때만 등록·수정·삭제 버튼을 보여주고, 삭제 같은 중요한 동작은 확인 모달을 거치도록 구현. 이미지·PDF는 JSON과 파일을 함께 담은 FormData로 업로드',
      },
      {
        title: '성직자/수도자',
        description: '현직·역대 성직자 조회·등록·수정·삭제. 큰 이미지는 업로드 전에 브라우저에서 압축하고, 날짜는 "월까지만" 입력도 지원. 역대 목록은 구분별 API를 병렬로 불러와 탭과 섹션에 배치',
      },
      {
        title: '본당단체소개',
        description: ['분과 → 단체 → 서브단체 구조의 조회 화면과 탭 UI', '관리자 편집 모드: 분과·단체·서브단체 추가·수정·비활성화와 드래그 앤 드롭 순서 변경(dnd-kit)', '단체 상세 편집기: 텍스트·표·연혁 타임라인 섹션의 추가·삭제·순서 변경, 표 행·열 편집, 서버 JSON 구조와 편집용 구조 간 변환', '수정을 마치면 보던 단체 페이지로 자동 복귀'],
      },
      {
        title: '본당역사',
        description: '연혁 타임라인 조회·등록·수정·삭제(일 미정, 기간 입력 지원). 본당 화보 탭에서는 PDF 업로드, pdf.js로 첫 페이지 썸네일 렌더링, 드래그 순서 변경, PDF 다운로드를 구현',
      },
      {
        title: '오시는 길',
        description: '카카오맵 SDK를 필요할 때 불러와 위치 마커 표시. 지하철·버스 안내 표는 같은 값이 이어지는 칸을 자동으로 합치고(rowspan 계산), 모바일에서는 카드형으로 전환. 관리자 편집 페이지에서 기본 정보·좌표·교통 안내를 수정',
      },
      {
        title: '행사 및 앨범 (우리들의 사진·제대꽃꽂이·동영상)',
        description: ['목록·상세·작성 화면과 서버 페이지네이션·검색 연동', '리치 텍스트 에디터 이미지 다중 업로드(실패한 파일만 따로 안내)', '이미지 전체·선택 다운로드: JSZip으로 묶어 ZIP 파일 하나로 저장하고, 파일명 정리와 받을 수 없는 이미지 건너뛰기 처리', '동영상: YouTube 임베드와 팟빵 오디오 게시글 지원, 모바일 재생 오류 수정'],
      },
      {
        title: '로그인·회원가입',
        description: '카카오·네이버 소셜 로그인 연동(OAuth2 리다이렉트), 회원가입 시 역할(분과장·단체장) 선택, 로그인 계정의 소셜 제공자 뱃지, 탈퇴 계정 로그인 시 안내 팝업',
      },
      {
        title: '관리자 관리',
        description: '가입 요청 승인·거절(대기 건수 뱃지), 역할·비활성화 필터가 있는 관리자 목록, 승급·강등·비활성화·복구. 승인 시 역할이 빠져 단체장으로 고정되던 버그 수정',
      },
      {
        title: '반응형 UI와 공통 컴포넌트',
        description: '모든 담당 페이지를 모바일 반응형으로 구현하고, 확인 모달·소셜 제공자 뱃지·탭 내비게이션(뱃지 지원)·갤러리 뷰(클라이언트/서버 페이지네이션 겸용)를 공통 컴포넌트로 분리',
      },
    ],
    screenshotsNote: '※ 본인 담당 개발 범위의 화면만 수록',
    // 구현 내용에 있는(직접 개발한) 페이지만, 사이트 메뉴 순서. 모바일은 마지막에 모아 둔다.
    screenshots: [
      {
        category: '본당 성직자/수도자',
        description: '현직·역대 성직자를 카드로 소개합니다. 관리자는 로그인 후 직접 등록·수정·삭제합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/clergy.jpg', caption: '현직 성직자 카드' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/clergy-admin-register.jpg', caption: '관리자: 등록하기' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/clergy-admin-card-menu.jpg', caption: '관리자: 카드별 수정·삭제 메뉴' },
        ],
      },
      {
        category: '본당단체소개',
        description: '분과별 단체를 탭으로 소개합니다. 관리자가 단체 정보를 직접 수정합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/organization.jpg', caption: '분과 탭과 단체 상세' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/organization-admin.jpg', caption: '관리자: 단체 추가·수정·삭제' },
        ],
      },
      {
        category: '본당역사',
        description: '연혁 타임라인과 본당화보(PDF)를 제공합니다. 관리자가 연혁과 화보를 직접 관리합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/history-timeline.jpg', caption: '본당 연혁 타임라인' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/history-gallery.jpg', caption: '본당 화보 (PDF 보기·다운로드)' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/history-admin-edit.jpg', caption: '관리자: 연혁 추가·수정' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/history-gallery-admin.jpg', caption: '관리자: 화보 등록·수정·삭제' },
        ],
      },
      {
        category: '오시는 길',
        description: '카카오맵으로 위치를 보여주고 지하철·버스 교통을 안내합니다. 관리자가 정보를 직접 수정합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/directions.jpg', caption: '카카오맵 위치와 주소·전화' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/directions-transit.jpg', caption: '지하철·버스 교통 안내 표' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/directions-admin-edit.jpg', caption: '관리자: 기본 정보와 지도 좌표 수정' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/directions-transit-admin-edit.jpg', caption: '관리자: 교통 안내 편집' },
        ],
      },
      {
        category: '우리들의 사진',
        description: '행사 사진 게시판입니다. 여러 장을 한 번에 올리고, 전체 또는 선택한 사진을 내려받을 수 있습니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/photos-list.jpg', caption: '사진 게시글 목록 (검색)' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/photos-detail.jpg', caption: '게시글 상세' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/photos-download-menu.jpg', caption: '이미지 다운로드: 전체 일괄 또는 선택' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/photos-select-download.jpg', caption: '다운로드할 사진 선택' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/photos-admin-write.jpg', caption: '관리자: 게시글 작성 (다중 이미지 업로드)' },
        ],
      },
      {
        category: '제대꽃꽂이',
        description: '주일·대축일 제대꽃꽂이 사진 게시판입니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/altar-flowers-list.jpg', caption: '제대꽃꽂이 목록' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/altar-flowers-admin-write.jpg', caption: '관리자: 게시글 작성' },
        ],
      },
      {
        category: '동영상',
        description: 'YouTube 영상과 팟빵 오디오를 게시합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/videos-list.jpg', caption: '동영상 목록' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/videos-detail.jpg', caption: '동영상 상세 (YouTube 영상 재생)' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/videos-admin-write.jpg', caption: '관리자: 동영상 등록 (YouTube URL)' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/videos-admin-edit.jpg', caption: '관리자: 동영상 수정 (URL을 넣으면 썸네일 자동 생성)' },
        ],
      },
      {
        category: '로그인 / 회원가입',
        description: '관리자 전용입니다. 회원가입은 성당 관리직만 할 수 있고, Google·카카오·네이버 계정을 사용합니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/login.jpg', caption: '관리자 로그인' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/signup.jpg', caption: '관리직 회원가입' },
        ],
      },
      {
        category: '관리자 관리',
        description: '관리자 권한과 가입 요청을 관리합니다. 다른 회원의 이름·이메일·사진은 가림 처리했습니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/admin-members.jpg', caption: '관리자 목록과 역할 필터 (분과장): 강등·탈퇴' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/admin-members-filter.jpg', caption: '역할 필터 (단체장): 승급·탈퇴' },
          { src: '/images/projects/daechi2-church/screenshots/ui-ux/admin-signup-requests.jpg', caption: '가입 요청 목록: 승인·거절' },
        ],
      },
      {
        category: '모바일',
        description: '모든 페이지를 모바일 화면에 맞게 반응형으로 구현했습니다.',
        images: [
          { src: '/images/projects/daechi2-church/screenshots/mobile/clergy.jpg', caption: '본당 성직자/수도자' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/clergy-past.jpg', caption: '역대 본당 신부님' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/organization.jpg', caption: '본당단체소개' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/history.jpg', caption: '본당 연혁' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/history-gallery.jpg', caption: '본당 화보' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/directions.jpg', caption: '오시는 길' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/photos-detail.jpg', caption: '우리들의 사진: 게시글 상세' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/photos-select-download.jpg', caption: '우리들의 사진: 선택 다운로드' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/altar-flowers-list.jpg', caption: '제대꽃꽂이 목록' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/altar-flowers-detail.jpg', caption: '제대꽃꽂이 게시글' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/videos-list.jpg', caption: '동영상 목록' },
          { src: '/images/projects/daechi2-church/screenshots/mobile/videos-detail.jpg', caption: '동영상: YouTube 영상 재생' },
        ],
      },
    ],
    links: { demo: 'https://www.dc2.or.kr/' },
    featured: true,
  },
  {
    id: 'miyo',
    slug: 'miyo',
    title: 'MiYO',
    description: 'Flutter 기반 위치 서비스 및 AI 이미지 생성 기능을 결합한 시민 참여형 지역 개선 플랫폼',
    category: 'App',
    additionalCategories: ['Frontend'],
    thumbnail: '/images/projects/miyo/thumbnail-miyo.png',
    period: '2025.09 – 2025.10',
    team: {
      size: 5,
      members: [
        { part: 'Frontend', count: 3 },
        { part: 'Backend', count: 2 },
      ],
    },
    role: ['Frontend (Flutter)'],
    techStack: ['Flutter', 'Dio'],
    // 출처: GitHub README(주요 기능), 기능 설명 슬라이드(홈·교환소·챌린지)
    features: [
      {
        title: '내 지도',
        description: '네이버 지도에서 장소를 검색하거나 직접 골라 그 자리에 개선 제안을 남깁니다. 내가 남긴 제안은 지도에 핀으로 표시되고, 카테고리별로 걸러 볼 수 있습니다.',
      },
      {
        title: '상상지도',
        description: '주변 시민들의 제안을 지도와 리스트로 탐색합니다. 자연·문화·교통·주거·상권·야간·환경 7개 카테고리 필터(여러 개 선택 가능)와 인기순·최신순·거리순 정렬, 주변 인기 제안 TOP3를 제공합니다.',
      },
      {
        title: 'AI 이미지 생성',
        description: '텍스트 프롬프트나 기존 사진을 바탕으로, 바뀐 모습을 AI 이미지로 만들어 제안에 첨부합니다. 개선 아이디어를 현실감 있게 보여줄 수 있습니다.',
      },
      {
        title: '챌린지',
        description: '매주 바뀌는 주간 미션과 지자체가 주관하는 챌린지에 참여합니다. 참가 중인 챌린지와 전체 챌린지를 모아 볼 수 있습니다.',
      },
      { title: '공감과 댓글', description: '좋은 제안에 공감을 누르고 댓글로 의견을 나눕니다.' },
      {
        title: '포인트와 교환소',
        description: '챌린지 참여와 제안 작성 같은 활동으로 포인트를 얻고, 교환소에서 거주하는 지자체의 지역 화폐로 바꿉니다. 큰 금액권으로 교환할수록 보너스가 늘어납니다.',
      },
    ],
    // 팀 전체 화면. 갤러리(스크린샷)에는 본인 담당 화면만 넣는다.
    serviceOverview: {
      image: '/images/projects/miyo/service-overview.png',
      description: '초기 화면부터 내 지도, 제안 작성, AI 스케치, 상상지도, 챌린지, 프로필까지 서비스 전체 화면입니다.',
    },
    // 출처: 이력서 + GitHub 커밋 55개(diff 전체)와 PR 32개(hanyj0317, 2025.10). 담당 페이지는 노션 개발 진행 진도표 기준.
    contributions: [
      {
        title: '사용자 흐름 기반 UX/UI 설계',
        description: '페이지 구조와 네비게이션을 사용자 흐름에 맞춰 구성. 앱 설정의 "내 활동" 메뉴는 프로필 메인과 겹쳐 정리하는 등 화면 간 중복을 줄임',
      },
      {
        title: '상상지도 리스트',
        description: 'DraggableScrollableSheet 바텀시트로 지도 위 제안 목록을 구현. 현재 지도 중심 좌표와 줌 레벨에 맞춰 검색 반경(500m–10km)을 계산해 주변 인기 제안 TOP3와 제안 목록을 불러오고, 카테고리 다중 선택과 인기순·최신순·거리순 정렬을 백엔드 API와 연동',
      },
      {
        title: '챌린지',
        description: '주간 미션 진행도(현재/목표 횟수), 참가 중·전체 챌린지(최신 3개 미리보기), 참가 중 챌린지 목록을 개발하고 백엔드와 연동. 서버의 카테고리 값을 변환해 카테고리별 아이콘이 자동으로 표시되도록 구현',
      },
      {
        title: '계정 관리',
        description: '로그인 정보 조회, 이메일 재설정 링크 방식의 비밀번호 변경, 계정 탈퇴, 로그아웃을 구현. 탈퇴 시 저장된 토큰을 삭제하고 화면 기록을 비운 뒤 시작 화면으로 이동하며, 중요한 동작에는 확인 다이얼로그를 둠',
      },
      {
        title: '챌린지 프로필 관리',
        description: 'image_picker로 갤러리·카메라 사진을 골라(최대 1024px로 축소) multipart PATCH로 업로드하고, 업로드 중 표시와 실패 시 이전 이미지 복구를 처리. 닉네임 변경은 바텀시트에서 빈 값 검사 후 반영',
      },
      {
        title: 'Spring Boot API 연동 구조',
        description: 'Dio 기반 공통 API 서비스(인터셉터, PATCH·multipart 요청)와 사용자·챌린지 서비스를 작성. 개발 모드에서는 더미 데이터로 전환해 백엔드 완성 전에도 화면을 개발하고, HTTP 상태 코드별(400·401·403·404·415·500) 오류 메시지를 처리',
      },
      {
        title: '로딩·오류·빈 상태 처리',
        description: '화면마다 로딩 표시, 오류 메시지와 다시 시도 버튼, 데이터가 없을 때의 안내 문구를 처리',
      },
      {
        title: '재사용 컴포넌트 설계',
        description: '뒤로가기·닫기·설정 버튼을 옵션으로 고르는 공통 TitleAppBar, 챌린지 항목·주간 미션, 제안 카테고리 칩·정렬 메뉴·TOP3 카드(순위 메달), 설정 버튼 컴포넌트를 만들어 UI 일관성과 유지보수성을 확보',
      },
      {
        title: '스플래시와 앱 아이콘',
        description: 'flutter_native_splash와 flutter_launcher_icons로 스플래시 화면과 앱 아이콘, 앱 이름을 설정',
      },
      { title: '반응형 UI', description: '화면 높이 비율 기반 간격으로 다양한 기기에서 레이아웃이 맞도록 구현' },
      {
        title: '출시 전 QA',
        description: [
          '담당 화면: 새 제안이 상상지도 목록에 바로 뜨지 않는 문제 수정(지도 갱신 시 바텀시트도 다시 불러오도록), TOP3 카드 제목 말줄임 처리',
          '프로필 화면: 나의 제안 제목 넘침, 제안글이 6개만 보이는 문제 수정, 모두 보기 버튼 정리와 여백 조정',
          '챌린지 상세: 모든 챌린지에 같은 여백 적용, 게시글 카테고리가 없을 때 챌린지 카테고리로 표시해 TOP3 제안글 카테고리 오류 해결',
          '교환소: 지역 화폐 교환 UI와 교환 금액 조정',
          '제안 작성·AI 스케치: 버튼 배치와 상단 바 수정',
          '출시 전 디버깅 코드와 불필요한 주석 정리',
        ],
      },
    ],
    screenshotsNote: "※ 본인 담당 개발 범위의 화면만 수록 (전체 화면은 '서비스 화면 구성' 참고)",
    // 노션 개발 진행 진도표에서 본인 담당 페이지만, 앱 사용 흐름 순서
    screenshots: [
      {
        category: '스플래시',
        description: '앱을 실행하면 처음 보이는 로딩 화면입니다.',
        images: [{ src: '/images/projects/miyo/screenshots/ui-ux/splash.png', caption: 'MiYO 로고 스플래시' }],
      },
      {
        category: '상상지도 리스트',
        description: '내 주변 제안을 목록으로 보고, 카테고리와 정렬 기준으로 걸러 봅니다.',
        images: [
          { src: '/images/projects/miyo/screenshots/ui-ux/imagine-map-list-collapsed.png', caption: '지도 위 바텀시트 (아래로 내린 상태)' },
          { src: '/images/projects/miyo/screenshots/ui-ux/imagine-map-list.png', caption: '바텀시트를 올리면 인기 제안 TOP3와 내 주변 제안 목록' },
          { src: '/images/projects/miyo/screenshots/ui-ux/imagine-map-list-filter.png', caption: '카테고리 여러 개 선택 (자연/공원, 교통/이동)' },
          { src: '/images/projects/miyo/screenshots/ui-ux/imagine-map-list-sort.png', caption: '정렬 기준 선택 (인기순, 최신순, 거리순)' },
          { src: '/images/projects/miyo/screenshots/ui-ux/imagine-map-list-sort-distance.png', caption: '거리순 정렬 결과' },
        ],
      },
      {
        category: '챌린지',
        description: '주간 미션 진행도, 참가 중인 챌린지, 전체 챌린지를 한 화면에서 봅니다.',
        images: [
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-main.png', caption: '주간 미션 진행도와 참가 중인 챌린지' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-main-all.png', caption: '아래로 내리면 전체 챌린지' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-all.png', caption: '전체 챌린지 (더보기): 인기 챌린지 TOP3와 전체 목록' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-all-sort.png', caption: '정렬 선택 (최신순, 인기순)' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-all-category.png', caption: '카테고리 선택' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-all-filtered.png', caption: '카테고리 필터 적용 (상권/시장)' },
        ],
      },
      {
        category: '참가 중 챌린지',
        description: '참가 중인 챌린지를 모아 봅니다.',
        images: [{ src: '/images/projects/miyo/screenshots/ui-ux/challenge-joined.png', caption: '참가 중인 챌린지 목록' }],
      },
      {
        category: '앱 설정',
        description: '계정과 애플리케이션 설정 메뉴입니다.',
        images: [{ src: '/images/projects/miyo/screenshots/ui-ux/app-settings.png', caption: '로그인 정보, 챌린지 프로필 관리, 로그아웃, 알림, 언어' }],
      },
      {
        category: '로그인 정보',
        description: '계정 정보를 확인하고 비밀번호 변경과 계정 탈퇴를 합니다.',
        images: [
          { src: '/images/projects/miyo/screenshots/ui-ux/login-info.png', caption: '아이디와 이메일 확인' },
          { src: '/images/projects/miyo/screenshots/ui-ux/login-info-change-password.png', caption: '비밀번호 변경: 가입한 이메일로 재설정 링크 전송' },
          { src: '/images/projects/miyo/screenshots/ui-ux/login-info-delete-account.png', caption: '계정 탈퇴 확인' },
          { src: '/images/projects/miyo/screenshots/ui-ux/login-info-account-deleted.png', caption: '탈퇴 완료 후 시작 화면으로 이동' },
        ],
      },
      {
        category: '챌린지 프로필 관리',
        description: '챌린지에서 보이는 프로필 이미지와 닉네임을 바꿉니다.',
        images: [
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-profile-image-before.png', caption: '프로필 이미지 변경 전' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-profile-image-after.png', caption: '프로필 이미지 변경 완료' },
          { src: '/images/projects/miyo/screenshots/ui-ux/challenge-profile-nickname.png', caption: '닉네임 변경' },
        ],
      },
    ],
    links: {
      github: 'https://github.com/KMU-MiYO/MiYO-Frontend',
      etc: [{ label: '논문 (DBpia)', href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12738431' }],
    },
    featured: true,
    awards: [
      {
        name: '제9회 개방형 클라우드 플랫폼(K-PaaS) 활용 공모전 서비스 개발 부문 특별상(엔에이치엔클라우드상)',
        short: '제9회 K-PaaS 공모전 특별상',
      },
    ],
  },
  {
    id: 'filto',
    slug: 'filto',
    title: 'Filto',
    description: '추천 시스템 기반 영화 추천 서비스 및 추천 시스템 연구',
    category: 'App',
    additionalCategories: ['Frontend', 'AI / ML'],
    thumbnail: '/images/projects/filto/thumbnail-filto.png',
    period: '2025.03 – 2025.11',
    team: {
      size: 3,
      members: [
        { part: 'Frontend', count: 1 },
        { part: 'Backend', count: 1 },
        { part: 'AI', count: 1 },
      ],
      notes: ['앱 개발 이후 3명 모두 AI 연구 진행'],
    },
    remarks: ['국민대학교 산학프로젝트 (기업: 인스피언)'],
    role: ['Frontend (Flutter 앱 개발)', 'AI 연구 (PyTorch)'],
    techStack: ['Flutter', 'flutter_secure_storage', 'table_calendar', 'PyTorch', 'UltraGCN'],
    // 출처: GitHub 25Filto/Frontend 최종 코드와 커밋 42개(hanyj0317, 2025.03–10). 프론트엔드는 전부 본인 작업.
    // 출처: 25Filto 조직 소개(README)의 주요 기능 + 프론트엔드 코드의 화면 구성
    features: [
      {
        title: '영화 일기와 달력 기록',
        description: '본 영화를 달력에 날짜별로 기록하고 별점과 감상평을 남깁니다. 이 감상 기록이 개인화 추천의 바탕이 됩니다.',
      },
      {
        title: '별점 예측 기반 추천',
        description: 'AI 모델이 아직 보지 않은 영화의 예상 별점을 계산해, 취향에 맞을 영화를 홈의 "취향 맞춤 추천"으로 보여줍니다.',
      },
      {
        title: '순차 기록 기반 추천',
        description: '감상 기록의 시간 순서를 반영해 변해 가는 취향에 맞춘 영화를 "최근 시청 기준 추천"으로 보여줍니다.',
      },
      {
        title: '리뷰 탐색과 공유',
        description: '영화 상세에서 다른 시청자의 리뷰와 비슷한 영화를 보고, 리뷰를 최신·오래된·인기순으로 정렬하거나 좋아요를 누를 수 있습니다.',
      },
      {
        title: '취향 기반 시작과 북마크',
        description: '가입할 때 선호 장르와 기본 정보를 받아 첫 추천에 활용하고, 보고 싶은 영화는 북마크로 모아 둡니다.',
      },
    ],
    contributions: [
      {
        title: '앱 전체 UI/UX 설계와 구현',
        description: '초기·로그인·회원가입(3단계)·홈·영화 상세·리뷰 일기·북마크·계정 메뉴까지 프론트엔드 전체 화면을 혼자 설계하고 구현',
      },
      {
        title: '회원가입 흐름',
        description: '아이디 길이·중복 확인, 이메일 인증번호 발송·확인, 비밀번호 형식·일치 검사를 모두 통과해야 다음 단계 버튼이 활성화되도록 구현. 이어서 나이·성별·직업과 선호 장르(복수 선택)를 받아 추천에 쓰일 초기 데이터로 전송',
      },
      {
        title: '로그인과 인증',
        description: '로그인 토큰을 flutter_secure_storage에 안전하게 저장해 모든 API 요청에 인증 헤더로 사용. 아이디 없음·비밀번호 불일치를 구분해 안내하고, 로그아웃과 계정 삭제 구현',
      },
      {
        title: '추천 화면',
        description: '추천 모델 API와 연동해 지금 인기 있는 영화, 최근 시청 기반 추천, 취향 맞춤 추천을 보여주고, 인기 1위 영화를 에디터 픽으로 강조',
      },
      {
        title: '영화 검색과 상세',
        description: ['검색 결과마다 상세 정보를 병렬로 불러와(Future.wait) 포스터·평점과 함께 표시하고, 같은 검색어의 반복 요청을 막음', '포스터를 누르면 줄거리·평점 오버레이, 비슷한 영화 목록, 북마크 저장·해제와 상태 유지', '시청자 리뷰 최신·오래된·인기순 정렬, 좋아요 추가·취소(인기순 보기에서는 바로 재정렬)'],
      },
      {
        title: '리뷰 일기',
        description: 'table_calendar로 날짜별 감상 기록을 포스터로 표시하고 같은 날 여러 편이면 개수 뱃지를 붙임. 월 단위로 리뷰를 불러오고, 리뷰 작성(영화 검색·별점·관람일 선택)·수정·삭제와 서버 제한(작성 후 일주일 경과) 안내를 구현',
      },
      {
        title: '백엔드 API 연동',
        description: '회원·추천·검색·리뷰·좋아요·북마크 REST API 20여 개를 연동하고, 응답 상태 코드별 안내 메시지와 로딩·빈 상태를 처리',
      },
    ],
    // 출처: _inbox/Filto 연구 정리 PDF (논문 형식으로 정리, 게재하지 않음)
    research: {
      title: 'UltraGCN 추천 모델 구현 및 성능 분석',
      summary:
        '서비스 개발 이후 추천 성능을 높일 방법을 찾기 위해 그래프 기반 추천 모델 UltraGCN의 원논문을 읽고, 논문 구조대로 구현해 두 데이터셋에서 재현 실험을 진행했습니다. 학습에 따른 성능 변화와 원논문과의 성능 차이를 분석해 원인과 개선 방향을 정리하고, 전 과정을 논문 형식으로 기록했습니다.',
      steps: [
        {
          title: '모델 선정',
          description:
            'NGCF·LightGCN 같은 GCN 추천 모델은 여러 층의 메시지 패싱 때문에 계산 비용이 크다는 한계가 있어, 메시지 패싱을 제약 손실로 대체해 학습을 단순화한 UltraGCN(Mao et al., CIKM 2021)을 선택',
        },
        {
          title: '원논문 기반 구현',
          description: [
            '원논문을 참조 자료로 Claude에 제공하고, 논문의 손실 함수 식(L = L_O + λL_C + γL_I)을 그대로 재현하도록 지시해 PyTorch로 구현',
            '기본 BCE 손실(L_O), 사용자-아이템 그래프 제약 손실(L_C), 아이템-아이템 제약 손실(L_I) 3개와 데이터 전처리·데이터 로더 구현',
          ],
        },
        {
          title: 'MovieLens 1M 실험',
          description: [
            '평점 4.0 이상을 선호로 보고 사용자별 8:2로 학습·테스트 데이터 분할',
            '원논문 설정을 바탕으로 하이퍼파라미터를 정하고 NVIDIA T4 GPU에서 20 에포크 학습, 5 에포크마다 Recall@20·NDCG@20 평가',
          ],
        },
        {
          title: 'Yelp2018로 확장',
          description: [
            '다른 도메인(레스토랑·비즈니스)과 더 큰 규모(상호작용 약 124만 건, 희소성 99.956%)에서 일반화 성능을 확인하기 위해 실험 확장',
            '데이터가 커 제약 손실 계산에 시간이 많이 들어, 기본 손실(L_O)만 사용하고 조기 종료(Early Stopping)를 적용해 최대 200 에포크 학습',
          ],
        },
      ],
      results: {
        caption: '학습 진행에 따른 성능 변화',
        columns: ['데이터셋', '에포크', 'Recall@20', 'NDCG@20'],
        rows: [
          ['MovieLens 1M', '5', '0.1352', '0.1516'],
          ['MovieLens 1M', '10', '0.1382', '0.1547'],
          ['MovieLens 1M', '15', '0.1399', '0.1562'],
          ['MovieLens 1M', '20', '0.1403', '0.1555'],
          ['Yelp2018', '5', '0.0163', '0.0101'],
          ['Yelp2018', '50', '0.0278', '0.0185'],
          ['Yelp2018', '100', '0.0457', '0.0299'],
          ['Yelp2018', '195', '0.0571', '0.0373'],
        ],
        note: 'MovieLens 1M은 손실 3개를 모두 사용했고, Yelp2018은 기본 손실(L_O)만 사용했습니다.',
      },
      lists: [
        {
          label: '결과 분석',
          items: [
            '원논문과 같은 지표(Recall@20)로 비교했을 때, 손실 3개를 모두 구현한 MovieLens 1M은 원논문의 약 50%(0.1403 / 0.2787), 기본 손실만 사용한 Yelp2018은 약 84%(0.0571 / 0.0683) 수준까지 재현',
            '두 데이터셋 모두 학습이 진행될수록 손실이 안정적으로 줄고 성능이 꾸준히 올라 구현이 정상적으로 수렴함을 확인',
            '원논문보다 낮은 성능의 원인으로 하이퍼파라미터 설정 차이, negative sampling과 학습 데이터 구성 방식의 차이, 논문에 적히지 않은 구현 세부 사항을 분석',
            'Yelp2018은 제약 손실을 뺀 단순화 구성으로 실험해, 원논문과의 차이를 통해 제약 손실의 중요성을 간접적으로 확인',
          ],
        },
        {
          label: '다음 단계',
          items: [
            'Yelp2018에서 제약 손실(L_C, L_I)을 적용해 그래프 제약의 효과 검증',
            '체계적인 하이퍼파라미터 탐색',
            'Learning rate scheduling 등 최적화 기법으로 학습 안정성 개선',
          ],
        },
      ],
    },
    screenshots: [
      {
        category: '시작하기',
        description: '회원가입과 로그인으로 서비스를 시작합니다.',
        images: [
          { src: '/images/projects/filto/screenshots/ui-ux/initial.png', caption: '초기 화면' },
          { src: '/images/projects/filto/screenshots/ui-ux/login.png', caption: '로그인' },
          { src: '/images/projects/filto/screenshots/ui-ux/signup.png', caption: '회원가입: 아이디 중복 확인, 이메일 인증, 비밀번호 검사' },
          { src: '/images/projects/filto/screenshots/ui-ux/signup-info.png', caption: '추가 정보 입력: 나이, 성별, 직업' },
          { src: '/images/projects/filto/screenshots/ui-ux/signup-genres.png', caption: '관심 장르 선택 (여러 개 선택)' },
        ],
      },
      {
        category: '홈',
        description: '추천 모델이 고른 영화를 섹션별로 보여줍니다.',
        images: [{ src: '/images/projects/filto/screenshots/ui-ux/home.png', caption: '에디터 픽, 지금 인기 있는 영화, 맞춤 추천 영화' }],
      },
      {
        category: '영화 상세',
        description: '영화 정보와 비슷한 영화, 다른 시청자의 리뷰를 봅니다.',
        images: [
          { src: '/images/projects/filto/screenshots/ui-ux/movie-detail.png', caption: '비슷한 영화와 시청자 리뷰(정렬, 좋아요)' },
          { src: '/images/projects/filto/screenshots/ui-ux/movie-detail-info.png', caption: '포스터를 누르면 줄거리와 평점 표시' },
          { src: '/images/projects/filto/screenshots/ui-ux/movie-search.png', caption: '영화 검색 결과' },
        ],
      },
      {
        category: '리뷰 일기',
        description: '본 영화를 달력에 기록하고 리뷰를 관리합니다.',
        images: [
          { src: '/images/projects/filto/screenshots/ui-ux/diary-calendar.png', caption: '달력에 날짜별 감상 기록(포스터)' },
          { src: '/images/projects/filto/screenshots/ui-ux/diary-day-reviews.png', caption: '날짜를 고르면 그날의 리뷰 목록' },
          { src: '/images/projects/filto/screenshots/ui-ux/review-edit-blocked.png', caption: '리뷰 수정: 작성 후 일주일이 지나면 수정 불가 안내' },
          { src: '/images/projects/filto/screenshots/ui-ux/review-delete-confirm.png', caption: '리뷰 삭제 확인' },
          { src: '/images/projects/filto/screenshots/ui-ux/review-delete-blocked.png', caption: '작성 후 일주일이 지난 리뷰는 삭제 불가 안내' },
        ],
      },
      {
        category: '북마크',
        description: '북마크한 영화를 모아 봅니다.',
        images: [{ src: '/images/projects/filto/screenshots/ui-ux/bookmarks.png', caption: '북마크한 영화 모음' }],
      },
      {
        category: '계정',
        description: '메뉴에서 로그아웃하거나 계정을 삭제합니다.',
        images: [
          { src: '/images/projects/filto/screenshots/ui-ux/account-menu.png', caption: '메뉴: 로그아웃, 계정 삭제' },
          { src: '/images/projects/filto/screenshots/ui-ux/logout-confirm.png', caption: '로그아웃 확인' },
          { src: '/images/projects/filto/screenshots/ui-ux/account-delete-confirm.png', caption: '계정 삭제 확인' },
        ],
      },
    ],
    links: {},
    featured: false,
  },
  {
    id: 'timing',
    slug: 'timing',
    title: 'Timing',
    description: '여러 참여자의 가능 시간을 취합하고 참석 조건을 고려해 최적의 회의 시간을 추천하는 웹 서비스',
    category: 'Web',
    additionalCategories: ['Full-Stack'],
    thumbnail: '/images/projects/timing/thumbnail-timing.png',
    period: '2026.05 – 2026.06',
    team: {
      size: 1,
    },
    role: ['Full-Stack (React, Node.js)'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Swagger', 'Vercel', 'Render'],
    // 출처: GitHub hanyj0317/timing 최종 코드, 커밋 32개, README (개인 프로젝트)
    features: [
      {
        title: '모임 생성과 링크 공유',
        description: '모임 제목과 날짜·시간 범위를 정하면 고유한 참여 링크가 만들어지고, 링크를 복사해 참여자를 초대합니다.',
      },
      {
        title: '회원가입 없는 참여',
        description: '닉네임과 비밀번호만 입력해 참여하고, 같은 닉네임과 비밀번호로 다시 들어와 내 일정을 수정할 수 있습니다.',
      },
      { title: '드래그로 시간 입력', description: '날짜×시간 시간표에서 드래그로 참석 가능한 시간대를 한 번에 선택하거나 해제합니다.' },
      {
        title: '조건 기반 일정 추천',
        description: '최소 참석 인원, 필수 참석자, 회의 시간(연속 시간)을 조건으로 정하면 모두를 만족하는 시간대를 참석 인원이 많은 순으로 추천합니다.',
      },
      { title: '단계별 도움말', description: '모임 생성부터 결과 확인까지 다섯 단계 사용법을 이미지와 함께 안내합니다.' },
    ],
    contributions: [
      {
        title: '기획부터 배포까지 1인 풀스택 개발',
        description: '화면 설계, 프론트엔드, REST API 서버, 데이터베이스, 배포까지 혼자 진행',
      },
      {
        title: '드래그 시간 선택 UI',
        description: '날짜 범위와 시간 범위로 시간표를 자동 생성하고, 첫 칸의 선택 여부에 따라 드래그 전체를 "선택" 또는 "해제" 모드로 처리해 여러 칸을 한 번에 바꿀 수 있게 구현',
      },
      {
        title: '일정 추천 로직',
        description: ['참여자들의 가능 시간을 시간대별로 모아, 회의 시간만큼 이어지는 연속 구간을 찾고 그 구간 전체에 공통으로 가능한 참여자(교집합)를 계산', '최소 참석 인원과 필수 참석자 조건을 만족하는 구간만 남겨 참석 인원이 많은 순, 날짜·시간 순으로 정렬하고 1순위를 "최다 참여"로 강조', '조건을 바꾸면 결과가 바로 다시 계산되도록 구현'],
      },
      {
        title: '회원가입 없는 참여와 재입장',
        description: '모임별로 닉네임이 겹치지 않도록 하고, 같은 닉네임으로 다시 들어오면 비밀번호를 확인해 기존 일정을 불러오도록 구현(재참여 시 중복 오류 수정)',
      },
      {
        title: 'REST API 서버와 데이터베이스',
        description: '처음에는 브라우저 저장소(localStorage)로 만든 뒤, Node.js·Express 서버와 MongoDB(Mongoose)로 옮겨 모임·참여자 API를 구성. 클라이언트와 서버를 한 저장소에서 관리하도록 구조를 변경하고, Swagger로 API 문서를 작성',
      },
      {
        title: '배포와 운영',
        description: '프론트엔드는 Vercel(SPA 라우팅 설정), 서버는 Render에 배포하고 API 주소·CORS를 환경 변수로 분리. 서버 상태 확인용 health check 엔드포인트를 두어 UptimeRobot으로 서버가 잠들지 않게 관리',
      },
      {
        title: '반응형 UI',
        description: '모바일 레이아웃을 따로 다듬고, iOS에서 날짜·시간 입력란이 화면 밖으로 넘치는 문제를 수정',
      },
    ],
    screenshots: [
      {
        category: '모임 생성',
        description: '모임 정보를 입력하면 참여 링크가 만들어집니다.',
        images: [
          { src: '/images/projects/timing/screenshots/ui-ux/create-meeting.png', caption: '모임 제목, 날짜 범위, 시간 범위 입력' },
          { src: '/images/projects/timing/screenshots/ui-ux/create-meeting-link.png', caption: '생성된 참여 링크 복사' },
        ],
      },
      {
        category: '참여',
        description: '링크로 들어와 닉네임과 비밀번호만 입력해 참여합니다.',
        images: [
          { src: '/images/projects/timing/screenshots/ui-ux/join.png', caption: '참여 정보 입력' },
          { src: '/images/projects/timing/screenshots/ui-ux/join-filled.png', caption: '닉네임·비밀번호 입력 (같은 정보로 다시 들어와 수정)' },
        ],
      },
      {
        category: '시간 입력',
        description: '시간표를 드래그해 참석 가능한 시간을 고릅니다.',
        images: [
          { src: '/images/projects/timing/screenshots/ui-ux/time-select.png', caption: '날짜·시간 범위로 만들어진 시간표' },
          { src: '/images/projects/timing/screenshots/ui-ux/time-select-dragged.png', caption: '드래그로 여러 칸을 한 번에 선택' },
        ],
      },
      {
        category: '결과와 추천',
        description: '조건을 바꾸면 추천 시간대가 바로 다시 계산됩니다.',
        images: [
          { src: '/images/projects/timing/screenshots/ui-ux/result.png', caption: '참석 인원이 많은 순으로 추천, 1순위는 "최다 참여"' },
          { src: '/images/projects/timing/screenshots/ui-ux/result-conditions-6h.png', caption: '조건: 최소 3명, 6시간 연속, 필수 참석자 2명' },
          { src: '/images/projects/timing/screenshots/ui-ux/result-conditions-3h.png', caption: '조건: 최소 4명, 3시간 연속, 필수 참석자 2명' },
        ],
      },
      {
        category: '도움말',
        description: '"?" 버튼으로 단계별 사용법을 봅니다.',
        images: [
          { src: '/images/projects/timing/screenshots/ui-ux/help-step1.png', caption: '1단계 모임 생성 안내' },
          { src: '/images/projects/timing/screenshots/ui-ux/help-step4.png', caption: '4단계 시간 선택 안내' },
        ],
      },
      {
        category: '모바일',
        description: '모바일 브라우저에서도 같은 흐름으로 사용할 수 있도록 반응형으로 구현했습니다.',
        images: [
          { src: '/images/projects/timing/screenshots/mobile/create-meeting.png', caption: '모임 생성' },
          { src: '/images/projects/timing/screenshots/mobile/create-meeting-link.png', caption: '참여 링크 생성' },
          { src: '/images/projects/timing/screenshots/mobile/join.png', caption: '참여 정보 입력' },
          { src: '/images/projects/timing/screenshots/mobile/time-select.png', caption: '드래그로 시간 선택' },
          { src: '/images/projects/timing/screenshots/mobile/result-conditions.png', caption: '추천 조건 설정' },
          { src: '/images/projects/timing/screenshots/mobile/result.png', caption: '추천 결과' },
          { src: '/images/projects/timing/screenshots/mobile/help.png', caption: '도움말' },
        ],
      },
    ],
    links: { github: 'https://github.com/hanyj0317/timing', demo: 'https://timing-six.vercel.app/' },
    featured: false,
  },
  {
    id: 'opener',
    slug: 'opener',
    title: 'openER',
    description: '와인 정보 검색 및 탐색을 제공하는 웹 서비스',
    category: 'Web',
    additionalCategories: ['Backend'],
    thumbnail: '/images/projects/opener/thumbnail-opener.png',
    period: '2026.02',
    team: {
      size: 4,
      members: [
        { part: 'Frontend', count: 2 },
        { part: 'Backend', count: 1 },
        { part: 'Data Processing', count: 1 },
      ],
    },
    role: ['Backend (Node.js)', 'Frontend (React) Support'],
    techStack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Swagger', 'Render', 'React'],
    // 출처: GitHub open-ER/Backend 커밋 11개(전부 본인), open-ER/Frontend 본인 커밋 2개, Organization README
    features: [
      { title: '와인 카탈로그', description: '전체 와인을 카드 목록으로 보여주고, 100개씩 더보기 방식으로 불러옵니다.' },
      {
        title: '조건 조합 필터',
        description: '가격과 타닌·당도·산도·바디·알코올 도수는 범위로, 와인 타입·국가·빈티지·품종은 여러 개를 골라 조합해 원하는 와인만 추려 봅니다.',
      },
      { title: '키워드 검색', description: '와인 이름, 국가, 지역, 품종, 향 등에서 키워드가 포함된 와인을 찾습니다.' },
      { title: '와인 비교', description: '2~5개 와인을 골라 테이스팅 프로필 차트와 향 구성을 나란히 비교합니다.' },
      { title: '초보자 가이드', description: '와인 타입, 국가별 특징, 빈티지, 포도 품종, 맛 프로필 용어를 단계별로 안내합니다.' },
    ],
    contributions: [
      {
        title: 'Express 기반 REST API 서버 구축',
        description: ['전체 조회, 조건 필터, 키워드 검색, 와인 비교, 필터 옵션 조회 등 서비스 API 5개 구현', 'controller / route / model을 나눈 구조로 설계'],
      },
      {
        title: '조건 조합 필터 쿼리 설계',
        description: ['가격·타닌·당도·산도·바디·알코올은 $gte/$lte 범위 조건, 타입·국가·빈티지·품종은 $in 다중 선택 조건으로 변환', '요청에 들어온 조건만 골라 하나의 MongoDB 쿼리로 조합'],
      },
      {
        title: '키워드 검색 API',
        description: '와인 이름·국가·지역·품종·향·타입 6개 필드를 대소문자 구분 없이 부분 일치로 동시에 검색',
      },
      {
        title: '와인 비교 API',
        description: '비교할 와인 ID가 배열인지, 2개 이상 5개 이하인지 검증한 뒤 상세 정보를 한 번에 조회',
      },
      {
        title: '필터 옵션 API',
        description: '필터 UI에 쓸 와인 타입·국가·빈티지·품종 선택값을 DB에서 중복 없이 추출하고, 빈티지는 최신순으로 정렬해 제공',
      },
      {
        title: '페이지네이션',
        description: '100개 단위 skip/limit 조회와 전체 개수(total)를 함께 반환해 프론트엔드의 더보기 버튼과 연동',
      },
      {
        title: '와인 데이터 적재',
        description: ['Mongoose로 와인 스키마 정의', 'CSV 데이터셋을 읽어 숫자 필드 형변환, 향 목록 배열 변환 후 MongoDB Atlas에 일괄 저장하는 스크립트 작성'],
      },
      { title: 'API 문서화와 배포', description: 'Swagger로 API 문서를 자동 생성하고, Render에 서버를 배포' },
      {
        title: '프론트엔드 오류 수정',
        description: ['가상 스크롤 와인 목록에서 카드가 겹치던 문제 해결 (react-window 버전을 코드에 맞게 조정, 카드 높이·간격 수정)', '필터 패널 높이를 화면 안으로 제한하고 패널 안에서 스크롤되도록 개선'],
      },
    ],
    screenshots: [
      {
        category: '와인 탐색',
        description: '카드 목록에서 와인을 둘러보고, 필터와 검색으로 원하는 와인을 찾습니다.',
        images: [
          { src: '/images/projects/opener/screenshots/ui-ux/catalog.png', caption: '와인 카탈로그' },
          { src: '/images/projects/opener/screenshots/ui-ux/filter-panel.png', caption: '필터 패널' },
          { src: '/images/projects/opener/screenshots/ui-ux/filter-applied.png', caption: '가격 범위·스파클링 필터 적용 결과' },
          { src: '/images/projects/opener/screenshots/ui-ux/search.png', caption: '키워드 검색' },
        ],
      },
      {
        category: '초보자 가이드',
        description: '와인을 처음 접하는 사용자를 위한 단계별 안내입니다.',
        images: [
          { src: '/images/projects/opener/screenshots/ui-ux/guide-intro.png', caption: '와인이란?' },
          { src: '/images/projects/opener/screenshots/ui-ux/guide-wine-types.png', caption: '와인의 타입' },
          { src: '/images/projects/opener/screenshots/ui-ux/guide-taste-terms.png', caption: '맛 프로필 용어' },
        ],
      },
      {
        category: '와인 비교',
        description: '목록에서 와인을 골라 테이스팅 프로필과 향을 비교합니다.',
        images: [
          { src: '/images/projects/opener/screenshots/ui-ux/compare-select.png', caption: '비교할 와인 선택 (2개)' },
          { src: '/images/projects/opener/screenshots/ui-ux/compare-taste-profile.png', caption: '테이스팅 프로필 비교' },
          { src: '/images/projects/opener/screenshots/ui-ux/compare-aromas.png', caption: '와인별 향 프로필' },
          { src: '/images/projects/opener/screenshots/ui-ux/compare-aroma-table.png', caption: '전체 향 매트릭스' },
          { src: '/images/projects/opener/screenshots/ui-ux/compare-select-3.png', caption: '비교할 와인 선택 (3개)' },
          { src: '/images/projects/opener/screenshots/ui-ux/compare-3-taste-profile.png', caption: '3개 와인 테이스팅 프로필 비교' },
        ],
      },
    ],
    links: {
      github: 'https://github.com/open-ER',
      demo: 'https://open-er-lake.vercel.app/',
      etc: [{ label: 'API 문서 (Swagger)', href: 'https://opener-api.onrender.com/api-docs/' }],
    },
    featured: false,
  },
  {
    id: 'ondam',
    slug: 'ondam',
    title: '온담',
    description: '텍스트 및 음성을 수어 아바타 영상으로 변환해주는 청각장애인을 위한 수어 서비스',
    category: 'Web',
    additionalCategories: ['Frontend'],
    thumbnail: '/images/projects/ondam/thumbnail-ondam.png',
    period: '2025.01 – 2025.05',
    team: {
      size: 6,
      members: [
        { part: 'Frontend', count: 1 },
        { part: 'Backend', count: 2 },
        { part: '로직 처리', count: 2 },
        { part: '수어 아바타 생성', count: 1 },
      ],
    },
    role: ['Frontend (React)'],
    techStack: ['React', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'react-player', 'react-rnd'],
    // 출처: GitHub ON-Dam/FrontEnd 커밋 55개(전부 본인). 변환 모델 연동 전 단계라 결과 화면은 예시 스크립트·아바타 영상으로 구성
    features: [
      {
        title: '텍스트 수어 변환',
        description: '문장을 직접 입력하거나 .txt 파일을 올려 수어 아바타 생성을 요청하고, 입력한 문장을 스크립트로 확인합니다.',
      },
      {
        title: '영상 수어 변환',
        description: '영상 파일을 드래그해 올리거나 유튜브 링크를 넣으면, 원본 영상 위에 수어 아바타 영상을 겹쳐 함께 재생합니다.',
      },
      {
        title: '스크립트 동기화',
        description: '재생 중인 구간의 문장을 스크립트에서 강조하고, 문장의 시간을 누르면 원본과 아바타 영상이 함께 그 시점으로 이동합니다.',
      },
      { title: '아바타 화면 조절', description: '영상 위 아바타 플레이어를 원하는 위치로 옮기고 크기를 조절할 수 있습니다.' },
      { title: '서비스 소개 랜딩 페이지', description: '서비스 소개, 변환 방식별 사용 방법, 자주 묻는 질문을 한 페이지에서 안내합니다.' },
    ],
    contributions: [
      {
        title: '프론트엔드 단독 개발',
        description: '랜딩, 텍스트 변환, 영상 변환 3개 페이지를 기획된 디자인에 맞춰 구현하고, 기능별 브랜치와 PR로 작업을 나눠 진행',
      },
      {
        title: '원본·아바타 영상 동시 재생',
        description: ['react-player로 원본 영상(업로드 파일 또는 유튜브 링크) 위에 아바타 영상을 겹쳐 재생', '재생·일시정지를 함께 제어하고, 두 영상의 재생 시간 차이가 0.1초를 넘으면 아바타 영상을 원본에 맞춰 다시 맞춤'],
      },
      {
        title: '아바타 플레이어 위치·크기 조절',
        description: 'react-rnd로 드래그 이동과 비율 고정 크기 조절을 구현하고, 처음 표시할 때는 영상 영역 오른쪽 아래에 자동 배치',
      },
      {
        title: '타임스탬프 스크립트',
        description: ['문장별 시작·종료 시간이 담긴 예시 스크립트 데이터로 스크립트 목록 구현', '재생 위치에 해당하는 문장을 강조하고, 시간을 누르면 해당 시점으로 이동'],
      },
      {
        title: '영상·텍스트 입력 처리',
        description: ['영상은 드래그 앤 드롭과 파일 선택으로 업로드하고, 유튜브 링크 입력도 지원', '텍스트는 직접 입력하거나 .txt 파일만 골라 내용을 읽어 오도록 처리'],
      },
      {
        title: 'Redux Toolkit 상태 관리',
        description: '입력한 텍스트, 업로드 파일, 유튜브 링크를 slice로 관리하고, 텍스트·영상 탭을 바꿀 때 다른 쪽 입력을 초기화',
      },
      {
        title: '탭 호버 수어 미리보기',
        description: '텍스트·영상 탭에 마우스를 올리면 해당 단어의 수어 영상이 커서를 따라 재생되도록 구현',
      },
      {
        title: '랜딩 페이지',
        description: '서비스 소개, 카드 뒤집기 방식의 사용 방법 안내, 펼침형 FAQ, 스크롤에 따라 바뀌는 내비게이션 바 구현',
      },
    ],
    screenshots: [
      {
        category: '랜딩',
        description: '서비스 소개와 변환 방식별 사용 방법을 안내합니다.',
        images: [
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-hero.png', caption: '메인' },
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-services.png', caption: '텍스트·영상 기반 수어 아바타 생성 소개' },
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-how-to.png', caption: '사용 방법 안내' },
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-how-to-flipped.png', caption: '카드를 뒤집어 단계별 설명 확인' },
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-message.png', caption: '서비스 메시지' },
          { src: '/images/projects/ondam/screenshots/ui-ux/landing-faq.png', caption: '자주 묻는 질문' },
        ],
      },
      {
        category: '텍스트 변환',
        description: '문장을 입력하거나 .txt 파일을 올려 수어 아바타를 생성합니다.',
        images: [
          { src: '/images/projects/ondam/screenshots/ui-ux/text-input.png', caption: '텍스트 입력' },
          { src: '/images/projects/ondam/screenshots/ui-ux/tab-hover-sign.png', caption: '탭에 마우스를 올리면 수어 단어 영상 재생' },
        ],
      },
      {
        category: '영상 변환',
        description: '영상 파일이나 유튜브 링크를 올리면 원본 위에 수어 아바타를 겹쳐 보여줍니다.',
        images: [
          { src: '/images/projects/ondam/screenshots/ui-ux/video-upload.png', caption: '영상 업로드·유튜브 링크 입력' },
          { src: '/images/projects/ondam/screenshots/ui-ux/video-uploaded.png', caption: '영상 파일 업로드 완료' },
          { src: '/images/projects/ondam/screenshots/ui-ux/video-result.png', caption: '원본 영상 위 수어 아바타와 스크립트' },
        ],
      },
    ],
    links: {},
    featured: false,
  },
]

/** 작은 프로젝트. 출처: GitHub 프로필 README의 프로젝트 표. UI/UX 디자인과 화면 구현 위주로 진행 */
export const smallProjects: SmallProject[] = [
  {
    id: 'lbcb',
    category: 'App',
    title: 'LBCB',
    description: '건강관리 앱',
    period: '2024.07 – 2024.08',
    techStack: ['UI/UX Design', 'Flutter'],
  },
  {
    id: 'fofol',
    category: 'Web',
    title: 'fofol',
    description: '포트폴리오 관리 서비스',
    period: '2024.03 – 2024.06',
    techStack: ['UI/UX Design', 'React'],
  },
  {
    id: 'uni-todo',
    category: 'App',
    title: 'Uni-Todo',
    description: '대학생 투두리스트 앱',
    period: '2024.02 – 2024.03',
    techStack: ['UI/UX Design', 'Flutter'],
  },
]
