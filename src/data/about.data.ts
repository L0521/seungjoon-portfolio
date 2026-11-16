import type { Award, Career, TechStackGroup } from "../types/about.types";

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
    primary: true,
  },
  { label: "Language", items: ["TypeScript"], primary: true },
  { label: "State", items: ["Zustand", "Context API"], primary: true },
  { label: "Data Fetching", items: ["TanStack Query"], primary: true },
  {
    label: "Map & API",
    items: ["Google Maps JavaScript API", "react-native-maps", "Kakao Local API"],
    primary: true,
  },
  { label: "Backend (Sub)", items: ["Java", "Spring Boot"], primary: false },
  {
    label: "Mobile (Sub)",
    items: [
      "Dart(Flutter)",
      "React Native(CLI · Expo)",
      "NativeWind",
      "React Navigation",
    ],
    primary: false,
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
    primary: false,
  },
];

export const AWARDS: Award[] = [
  {
    title: "최우수상",
    event: "2026 한국경영학회 추계학술대회 대학(원)생 논문 경진대회",
    date: "2026.11.11",
    details: [
      "「디지털 결제 플랫폼 확산은 오프라인 상권의 집적효과를 약화시키는가?」 공동연구",
      "본선 6팀 중 유일한 학부생 팀",
      "선행연구 검토와 기존 연구와의 차별점 정리 담당, 본선 팀 대표 발표",
    ],
  },
  {
    title: "운영진 공로증",
    event: "University MakeUs Challenge 10기",
    date: "2026.08.22",
    details: ["한국외대 Web 파트장"],
  },
];
