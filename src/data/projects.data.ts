import type { Project } from "../types/project.types";
import PortfolioWebsiteDetail from "../pages/projects/components/details/PortfolioWebsiteDetail";
import ProovyDetail from "../pages/projects/components/details/ProovyDetail";
import HarangDetail from "../pages/projects/components/details/HarangDetail";
import KkeutmwoDetail from "../pages/projects/components/details/KkeutmwoDetail";
import OneNDetail from "../pages/projects/components/details/OneNDetail";
import PlimapDetail from "../pages/projects/components/details/PlimapDetail";
import proovyLogo from "../assets/Projects/Proovy/logo.png";
import plimapLogo from "../assets/Projects/Plimap/logo.svg";

export const PROJECTS: Project[] = [
  {
    id: "one-n",
    title: "n분의1",
    period: "2026.07 ~ 2026.09",
    description:
      "여행 영수증을 등록하고 항목별 부담자를 지정해 정산하는 서비스입니다. 모바일 중심 UI와 인증·여행방·영수증 API를 구현하며 프론트엔드와 백엔드를 함께 담당했습니다.",
    techStack: [
      { name: "React", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Spring Boot", colorClass: "bg-gray-100 text-gray-700" },
      { name: "MySQL", colorClass: "bg-gray-100 text-gray-700" },
    ],
    sortDate: "2026.08",
    status: "in-progress",
    DetailComponent: OneNDetail,
  },
  {
    id: "plimap",
    title: "PLIMAP",
    period: "2026.06 ~",
    description:
      "장소에 곡을 핀으로 남기고, 지도에서 다른 사람이 남긴 곡을 발견하는 위치 기반 음악 서비스입니다. React Native 앱으로 리팩토링 중이며, 2026년 12월 출시 예정입니다.",
    techStack: [
      { name: "React", colorClass: "bg-gray-100 text-gray-700" },
      { name: "React Native", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Google Maps", colorClass: "bg-gray-100 text-gray-700" },
    ],
    // 시작월(2026.06)보다 늦게 잡아 대표 프로젝트로 목록 맨 위에 노출
    sortDate: "2026.09",
    status: "upcoming",
    thumbnail: plimapLogo,
    DetailComponent: PlimapDetail,
  },
  {
    id: "kkeutmwo",
    title: "끝뭐",
    period: "2026.05 ~",
    description:
      '"오늘 끝나고 뭐할까?"라는 결정 피로를 해소하는 시간 기반 활동 추천 앱. 기획·디자인·개발 전 과정을 혼자 진행한 1인 풀스택 프로젝트로, iOS·Android 동시 출시를 목표로 개발 중입니다.',
    techStack: [
      { name: "React Native", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Supabase", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Zustand", colorClass: "bg-gray-100 text-gray-700" },
    ],
    sortDate: "2026.05",
    status: "in-progress",
    DetailComponent: KkeutmwoDetail,
  },
  {
    id: "harang",
    title: "하랑",
    period: "2026.01 ~",
    description:
      "1365 웹페이지를 리브랜딩하여, 특정 대상을 타겟으로 UI/UX를 설정한 봉사 신청 웹페이지를 제작하고 있습니다. React와 Spring Boot를 활용하여 첫 풀스택 프로젝트를 진행하고 있습니다.",
    techStack: [
      { name: "React", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Tailwind CSS", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Spring Boot", colorClass: "bg-gray-100 text-gray-700" },
    ],
    sortDate: "2026.01",
    DetailComponent: HarangDetail,
  },
  {
    id: "proovy",
    title: "Proovy",
    period: "2025.12 ~ 2026.02",
    description:
      "UMC에서 시작한 수학 AI 튜터 웹 서비스. 랜딩, 인증, 요금제 등 핵심 페이지의 프론트엔드를 담당했으며, 현재도 출시를 앞두고 유지보수를 이어가고 있습니다.",
    techStack: [
      { name: "React", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Tailwind CSS", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Zustand", colorClass: "bg-gray-100 text-gray-700" },
    ],
    sortDate: "2025.12",
    thumbnail: proovyLogo,
    DetailComponent: ProovyDetail,
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    period: "2024.12 ~",
    description:
      "복무 중 틈틈이 기획하여 제작한 첫 개인 프로젝트이자 반응형 웹 포트폴리오입니다. React와 Tailwind CSS를 활용하여 직접 기획부터 디자인, 개발까지 수행했습니다.",
    techStack: [
      { name: "React", colorClass: "bg-gray-100 text-gray-700" },
      { name: "TypeScript", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Tailwind CSS", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Firebase", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Zustand", colorClass: "bg-gray-100 text-gray-700" },
    ],
    sortDate: "2024.12",
    DetailComponent: PortfolioWebsiteDetail,
  },
];

export const getProjectById = (id: string | undefined): Project | undefined =>
  PROJECTS.find((p) => p.id === id);
