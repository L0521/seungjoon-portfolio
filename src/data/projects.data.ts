import type { Project } from "../types/project.types";
import PortfolioWebsiteDetail from "../pages/projects/components/details/PortfolioWebsiteDetail";
import ProovyDetail from "../pages/projects/components/details/ProovyDetail";
import HarangDetail from "../pages/projects/components/details/HarangDetail";

export const PROJECTS: Project[] = [
  {
    id: "harang",
    title: "하랑",
    period: "2026.01 ~ ",
    description:
      "1365 웹페이지를 리브랜딩하여, 특정 대상을 타겟으로 UI/UX를 설정한 봉사 신청 웹페이지를 제작하였습니다. React와 Spring Boot를 활용하여 첫 풀스택 프로젝트를 진행했습니다.",
    techStack: [
      { name: "React", colorClass: "bg-blue-50 text-blue-600" },
      { name: "TypeScript", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Tailwind CSS", colorClass: "bg-sky-50 text-sky-600" },
      { name: "Spring Boot", colorClass: "bg-green-50 text-green-600" },
    ],
    sortDate: "2026.01",
    DetailComponent: HarangDetail,
  },
  {
    id: "proovy",
    title: "Proovy",
    period: "2025.12 ~ 2026.02",
    description:
      "UMC에서 진행한 첫 팀 프로젝트로, 수학 AI 튜터 웹 서비스를 실제 배포를 목적으로 구현했습니다. 웹페이지 UI / UX를 React와 Tailwind CSS를 사용하여 구현하는 걸 맡았습니다.",
    techStack: [
      { name: "React", colorClass: "bg-blue-50 text-blue-600" },
      { name: "TypeScript", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Tailwind CSS", colorClass: "bg-sky-50 text-sky-600" },
      { name: "Zustand", colorClass: "bg-purple-50 text-purple-600" },
    ],
    sortDate: "2025.12",
    DetailComponent: ProovyDetail,
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    period: "2024.12 ~",
    description:
      "복무 중 틈틈이 기획하여 제작한 첫 개인 프로젝트이자 반응형 웹 포트폴리오입니다. React와 Tailwind CSS를 활용하여 직접 기획부터 디자인, 개발까지 수행했습니다.",
    techStack: [
      { name: "React", colorClass: "bg-blue-50 text-blue-600" },
      { name: "TypeScript", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Tailwind CSS", colorClass: "bg-sky-50 text-sky-600" },
      { name: "Firebase", colorClass: "bg-yellow-50 text-yellow-600" },
      { name: "Zustand", colorClass: "bg-purple-50 text-purple-600" },
    ],
    sortDate: "2024.12",
    DetailComponent: PortfolioWebsiteDetail,
  },
];

export const getProjectById = (id: string | undefined): Project | undefined =>
  PROJECTS.find((p) => p.id === id);
