/**
 * About 페이지 데이터. 출처: 이력서(_inbox/이력서_20261111.pdf).
 * 전화번호·주소·사진·이메일은 공개 페이지라 넣지 않는다.
 * 프로젝트는 홈에 이미 있으므로 여기서는 다루지 않는다.
 */
export const profile = {
  name: "Yeojin Han",
  role: "Full-Stack Developer",
  /** About 상단 폴라로이드 사진. public 기준 경로. 파일이 없으면 표시하지 않는다. caption은 손글씨 한 줄(선택). */
  photo: { src: "/images/profile/character.png", caption: "Hi, I'm Yeojin!" as string | undefined },
  /** 이력서의 학력·경력을 한 문장으로 옮긴 소개 */
  intro: "국민대학교에서 소프트웨어를 전공하고, 지금은 주식회사 시그마인에서 SW·AI Engineer Intern으로 일하고 있습니다.",

  experience: [
    {
      period: "2026.09 – 재직 중",
      organization: "주식회사 시그마인",
      position: "연구개발부 · SW·AI Engineer Intern",
      items: [
        "Full Stack 개발 (React, Next.js, TypeScript, Python/FastAPI)",
        "고객사 커뮤니케이션 및 기술 지원",
        "서비스 기능 QA 및 테스트",
      ],
    },
  ],

  education: [
    { period: "2023 –", school: "국민대학교", detail: "소프트웨어융합대학 소프트웨어전공 · 학점 4.37 / 4.5" },
    { period: "2019 – 2022", school: "진명여자고등학교" },
  ],

  /** 분류는 사이트에서 보기 좋게 묶은 것. 이력서 기술에 프로젝트·경력에서 실제로 쓴 기술(본인 확인)을 더했다. */
  skills: [
    { group: "Languages", items: ["C++", "Python", "Java", "Dart", "JavaScript", "TypeScript", "HTML/CSS"] },
    { group: "Frameworks", items: ["Flutter", "React", "Next.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "FastAPI"] },
    { group: "Database", items: ["MongoDB", "Mongoose"] },
    { group: "Deployment", items: ["Vercel", "Render"] },
    { group: "Tools", items: ["GitHub", "Swagger", "Figma", "Notion", "Slack"] },
  ],

  awards: [
    { year: "2026", name: "국민대학교 소프트웨어융합대학 KMUCS-EXPO 캡스톤디자인 졸업 작품 전시회 대상" },
    { year: "2026", name: "국민대학교 캡스톤디자인 아이디어 경진대회 장려상" },
    { year: "2026", name: "AI·SW인재페스티벌 우수작품 경진대회 우수상 (인공지능·소프트웨어중심대학 협의회장상)" },
    { year: "2025", name: "제9회 개방형 클라우드 플랫폼(K-PaaS) 활용 공모전 서비스 개발 부문 특별상 (엔에이치엔클라우드상)" },
    { year: "2025", name: "열정콘서트(스카웃미) 장려상 (3등)" },
  ],

  certifications: [
    { year: "2026", name: "정보처리기사" },
    { year: "2026", name: "TOEIC 875" },
    { year: "2025", name: "SQL 개발자 (SQLD)" },
  ],

  activities: [
    {
      period: "2023 –",
      name: "국민대학교 소프트웨어융합대학 학술 동아리 KOSS 부원",
      items: ["2024 운영진 (편집부원)", "2025 운영진 (편집부장)", "2025 웹 프로젝트 스터디 리딩: 매주 스터디 진행 및 자료 제작"],
    },
  ],

  volunteer: [
    { period: "2026.01", name: "용문고등학교 동계 SW 교육 봉사", detail: "라즈베리파이와 인공지능을 활용한 게임 만들기" },
    { period: "2025.08", name: "홍익대학교사범대학부속고등학교 하계 SW 교육 봉사", detail: "라즈베리파이를 이용한 스마트미러 제작" },
    { period: "2025.08", name: "용문고등학교 하계 SW 교육 봉사", detail: "인공지능 기초·응용 교육" },
    { period: "2025.02", name: "청주시립도서관 다함께돌봄센터", detail: "엔트리를 활용한 AI 교육" },
    { period: "2024.08", name: "용문고등학교 하계 SW 교육 봉사", detail: "웹 기초 및 Git Blog 제작" },
  ],
};
