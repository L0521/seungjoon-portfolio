import type { Award, Career, TechStackGroup } from "../types/about.types";
import kmaPresentation from "../assets/Activities/Awards/kma-presentation.jpg";
import kmaTeam from "../assets/Activities/Awards/kma-team.jpg";
import plimapMap from "../assets/Projects/Plimap/onboarding-1.webp";
import plimapPin from "../assets/Projects/Plimap/onboarding-2.webp";

export const CAREERS: Career[] = [
  {
    title: "University MakeUs Challenge HUFS 11th President",
    period: "2026.09 — 현재",
    active: true,
  },
  {
    title: "HUFS Start-up Platform 창업팀",
    period: "2026.09 — 현재",
    active: true,
  },
  {
    title: "University MakeUs Challenge HUFS 10th Web Leader",
    period: "2026.03 — 2026.08",
    active: false,
  },
  {
    title: "Spring Boot Study 1기",
    period: "2026.03 — 2026.06",
    active: false,
  },
  {
    title: "University MakeUs Challenge HUFS 9th Web Challenger",
    period: "2025.09 — 2026.02",
    active: false,
  },
  {
    title: "대한민국 육군 병장 만기전역",
    period: "2024.03 — 2025.09",
    active: false,
  },
  {
    title: "직무 역량 강화 스터디",
    period: "2023.05 — 현재",
    active: true,
  },
  {
    title: "수학과 1학년 과대표",
    period: "2023.03 — 2023.12",
    active: false,
  },
  {
    title: "한국외국어대학교 수학과 / 컴퓨터공학부(이중전공)",
    period: "2023.03 — 현재",
    active: true,
  },
];

// Experienced(Python, Swift, C, C#, Arduino)는 About 하단 Experience 칩과 겹쳐서 제외
export const TECH_STACK: TechStackGroup[] = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React"],
  },
  { label: "Language", items: ["TypeScript"] },
  { label: "State", items: ["Zustand", "Context API"] },
  { label: "Data Fetching", items: ["TanStack Query"] },
  {
    label: "Map & API",
    items: [
      "Google Maps JavaScript API",
      "react-native-maps",
      "Kakao Local API",
    ],
  },
  { label: "Backend (Sub)", items: ["Java", "Spring Boot"] },
  {
    label: "Mobile (Sub)",
    items: [
      "Dart(Flutter)",
      "React Native(CLI · Expo)",
      "NativeWind",
      "React Navigation",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Notion",
      "Discord",
      "Figma",
      "VS Code",
      "Xcode",
      "Antigravity",
      "IntelliJ",
      "Vercel",
      "AWS",
      "Jest",
    ],
  },
];

export const AWARDS: Award[] = [
  {
    id: "kma-research-award",
    title: "최우수상",
    event: "2026 한국경영학회 추계학술대회 대학(원)생 논문 경진대회",
    date: "2026.11.11",
    contribution:
      "모바일결제 선행연구의 지표와 분석 단위를 비교하고, 본선에서 팀 대표로 연구 설계를 발표했습니다.",
    summary:
      "모바일결제 확산과 오프라인 상권 집적에 관한 공동연구를 진행하고 본선에서 팀 대표로 발표했습니다.",
    sections: [
      {
        title: "연구 질문",
        body: "본선 발표 제목은 「모바일 시대에도 오프라인 상권 집적은 유효한가: 제품 특성과 모바일결제 확산에 따른 지리적 산업 집적효과의 이질성」입니다. 같은 업종의 점포가 모여 있을 때 나타나는 집적효과가 제품 특성에 따라 어떻게 달라지는지, 모바일결제 확산이 그 관계에 어떤 영향을 주는지 살펴봤습니다. 공동연구 원고는 현재 투고 전입니다.",
      },
      {
        title: "선행연구 검토와 본인 역할",
        body: "디지털결제 확산에 관한 해외 연구의 지표와 분석 단위를 비교했습니다. 국가별 결제 이용률을 다룬 연구가 서울 오프라인 상권의 매출과 집적효과를 직접 설명할 수 있는지 검토하고, 상권·업종 단위로 분석하려는 팀 연구가 기존 연구에서 확장하는 질문을 정리했습니다.",
      },
      {
        title: "본선 발표와 수상",
        body: "본선에 진출한 6팀 중 유일한 학부생 팀으로 참가했습니다. 팀 대표로 연구 질문과 선행연구 검토, 연구 설계를 발표했고 최우수상을 받았습니다.",
        photo: {
          src: kmaPresentation,
          caption: "본선 팀 대표 발표 · 한국외대 수상 기사",
        },
      },
    ],
    imagesHeading: "시상식",
    images: [
      {
        src: kmaTeam,
        caption:
          "한국경영학회 시상식 기념사진 (가운데 김주홍 한국수출입은행 해외경제연구소장)",
      },
    ],
    sources: [
      {
        href: "https://kasba.or.kr/sub/mainboard/detail?id=29385",
        label: "한국경영학회 공식 수상 결과",
      },
      {
        href: "https://www.hufs.ac.kr/hufs/11406/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaHVmcyUyRjIxOTAlMkYyNzE2MzAlMkZhcnRjbFZpZXcuZG8lM0ZwYWdlJTNEMSUyNnNyY2hDb2x1bW4lM0QlMjZzcmNoV3JkJTNEJTI2YmJzQ2xTZXElM0QlMjZiYnNPcGVuV3JkU2VxJTNEJTI2cmdzQmduZGVTdHIlM0QlMjZyZ3NFbmRkZVN0ciUzRCUyNmlzVmlld01pbmUlM0RmYWxzZSUyNnBhc3N3b3JkJTNEJTI2",
        label: "한국외국어대학교 수상 기사 (한국외대 홈페이지)",
      },
    ],
  },
  {
    id: "yongin-startup-award",
    title: "우수상",
    event: "2026 제5회 용인시 대학연합 창업아이디어 경진대회",
    date: "2026.11.26",
    contribution:
      "PLIMAP 피칭에 쓸 사용자 페르소나를 제안하고, 팀 발표 자료에 피드백을 보탰습니다.",
    summary:
      "PLIMAP의 한국외대 팀원들과 대회에 참가해 우수상을 받았습니다. 피칭 준비에서 사용자 페르소나 아이디어와 발표 자료 피드백을 보탰습니다.",
    sections: [
      {
        title: "한국외대 팀의 피칭",
        body: "기존 PLIMAP 프로젝트의 한국외대 구성원끼리 대회에 참가해 피칭 자료를 새로 구성했습니다. 힘든 하루를 보낸 사용자가 귀갓길에 위로가 된 곡을 남기고, 다음 날 같은 장소에서 비슷한 감정을 담은 다른 사람의 음악 핀을 발견하는 장면으로 서비스를 소개했습니다.",
      },
      {
        title: "사용자 조사와 초기 검증 계획",
        body: "팀은 20대 72명을 대상으로 진행한 설문과 기존 서비스 시연 경험을 피칭에 활용했습니다. 한국외대 글로벌캠퍼스에서 4주 동안 파일럿을 운영하며 학교나 역처럼 자주 지나는 장소의 음악 핀이 재방문으로 이어지는지 확인하는 계획도 제시했습니다.",
      },
      {
        title: "본인 역할",
        body: "대회 팀원으로 참여해 페르소나 아이디어를 주로 제안했습니다. 특히 사용자가 감정을 말로 꺼내기 어려운 순간과 음악으로 그 감정을 남기는 이유가 피칭에서 자연스럽게 이어지도록 의견을 냈고, 팀 발표 자료에도 피드백을 보탰습니다.",
      },
    ],
    imagesHeading: "PLIMAP 서비스 화면",
    images: [
      {
        src: plimapMap,
        caption: "PLIMAP 웹 온보딩 · 지도에서 주변 음악 핀 탐색",
      },
      {
        src: plimapPin,
        caption: "PLIMAP 웹 온보딩 · 핀을 열어 장소와 음악 정보 확인",
      },
    ],
  },
];
