import type { Activity } from "../types/activity.types";
import {
  FaChalkboardTeacher,
  FaLeaf,
  FaUserFriends,
  FaPenNib,
} from "react-icons/fa";
import UMCDetail from "../pages/activities/components/details/UMCDetail";
import UMC10thDetail from "../pages/activities/components/details/UMC10thDetail";
import CouncilDetail from "../pages/activities/components/details/CouncilDetail";
import CSSpringBootDetail from "../pages/activities/components/details/CSSpringBootDetail";
import CodingBlogDetail from "../pages/activities/components/details/CodingBlogDetail";

export const ACTIVITIES: Activity[] = [
  {
    id: "umc10",
    title: "UMC 10th Web Leader",
    period: "2026.03 ~",
    description:
      "대학생 연합 동아리 UMC 10기에서 Web 파트장으로 활동하며, 워크북 학습 지도 및 팀 프로젝트 리딩을 담당하고 있습니다.",
    tags: [
      { name: "Leadership", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Mentoring", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Team Project", colorClass: "bg-blue-50 text-blue-600" },
    ],
    icon: FaChalkboardTeacher,
    iconClass: "text-4xl text-blue-500",
    accentColor: "blue",
    sortDate: "2026.03",
    DetailComponent: UMC10thDetail,
  },
  {
    id: "springboot",
    title: "Spring Boot Study",
    period: "2026.03 ~ 2026.06",
    description:
      "학술 연합 모임에서 주관하는 Spring Boot 1기 스터디에 참여하여 백엔드 개발의 기초와 Java의 깊은 이해를 공부하고 있습니다.",
    tags: [
      { name: "Java", colorClass: "bg-green-50 text-green-700" },
      { name: "Spring Boot", colorClass: "bg-green-50 text-green-700" },
    ],
    icon: FaLeaf,
    iconClass: "text-4xl text-green-500",
    accentColor: "green",
    sortDate: "2026.03",
    DetailComponent: CSSpringBootDetail,
  },
  {
    id: "umc",
    title: "UMC 9th Web Challenger",
    period: "2025.09 ~ 2026.02",
    description:
      "대학생 연합 동아리 UMC 활동으로 워크북 학습 및 지식 아카이빙과 팀 프로젝트를 진행했습니다.",
    tags: [
      { name: "Self-Study", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Code Review", colorClass: "bg-blue-50 text-blue-600" },
      { name: "Team Project", colorClass: "bg-blue-50 text-blue-600" },
    ],
    icon: FaChalkboardTeacher,
    iconClass: "text-5xl text-blue-500",
    accentColor: "blue",
    sortDate: "2025.09",
    DetailComponent: UMCDetail,
  },
  {
    id: "council",
    title: "학과 1학년 대표",
    period: "2023.03 ~ 2023.12",
    description:
      "학과 행사 기획 및 운영, 책임감 있는 예산 관리와 소통을 통해 조직의 목표를 달성했습니다.",
    tags: [
      { name: "Leadership", colorClass: "bg-green-50 text-green-700" },
      { name: "Responsibility", colorClass: "bg-green-50 text-green-700" },
      { name: "Communication", colorClass: "bg-green-50 text-green-700" },
    ],
    icon: FaUserFriends,
    iconClass: "text-2xl text-green-500",
    accentColor: "green",
    sortDate: "2023.03",
    DetailComponent: CouncilDetail,
  },
  {
    id: "mathblog",
    title: "코딩 블로그 운영",
    period: "2022.01 ~",
    description:
      "수학과 연계하여 공부한 내용을 바탕으로 코드를 설명하거나 개발과 관련된 블로그 운영을 하고 있습니다.",
    tags: [
      { name: "Writing", colorClass: "bg-purple-50 text-purple-700" },
      { name: "Algorithm", colorClass: "bg-purple-50 text-purple-700" },
      { name: "Trouble Shooting", colorClass: "bg-purple-50 text-purple-700" },
    ],
    icon: FaPenNib,
    iconClass: "text-2xl text-purple-500",
    accentColor: "purple",
    sortDate: "2022.01",
    DetailComponent: CodingBlogDetail,
  },
];

export const getActivityById = (id: string | undefined): Activity | undefined =>
  ACTIVITIES.find((a) => a.id === id);
