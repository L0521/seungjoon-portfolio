import type { Activity } from "../types/activity.types";
import {
  FaBullhorn,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaLeaf,
  FaLightbulb,
  FaPenNib,
  FaSitemap,
} from "react-icons/fa";
import UMCDetail from "../pages/activities/components/details/UMCDetail";
import UMC10thDetail from "../pages/activities/components/details/UMC10thDetail";
import UMC11thDetail from "../pages/activities/components/details/UMC11thDetail";
import CouncilDetail from "../pages/activities/components/details/CouncilDetail";
import CSSpringBootDetail from "../pages/activities/components/details/CSSpringBootDetail";
import CodingBlogDetail from "../pages/activities/components/details/CodingBlogDetail";
import StartupDetail from "../pages/activities/components/details/StartupDetail";

export const ACTIVITIES: Activity[] = [
  {
    id: "umc11",
    title: "UMC 11th HUFS President",
    period: "2026.09 ~ 2027.02",
    description:
      "대학생 연합 IT 동아리 UMC 11기에서 한국외대 회장으로 활동하며, 파트 간 협업과 구성원 성장을 위한 캠퍼스 운영을 총괄하고 있습니다.",
    tags: [
      { name: "Leadership", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Organization", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Community", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaSitemap,
    iconClass: "text-purple-500",
    accentColor: "purple",
    sortDate: "2026.09",
    DetailComponent: UMC11thDetail,
  },
  {
    id: "startup",
    title: "HUFS Start-up Platform",
    period: "2026.09 ~ 2027.02",
    description:
      "한국외대 글로벌창업지원단의 학생창업팀 육성 프로그램에 PLIMAP이 선정되었습니다. 팀원으로 참여해 경쟁 서비스 분석과 실사용 검증을 중심으로 사업화를 준비하고 있습니다.",
    tags: [
      { name: "Startup", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Business Planning", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaLightbulb,
    iconClass: "text-blue-500",
    accentColor: "blue",
    sortDate: "2026.09",
    DetailComponent: StartupDetail,
  },
  {
    id: "umc10",
    title: "UMC 10th Web Leader",
    period: "2026.03 ~ 2026.08",
    description:
      "대학생 연합 동아리 UMC 10기에서 Web 파트장으로 활동하며, 워크북 학습 지도 및 코드 리뷰와 피드백을 제공했습니다.",
    tags: [
      { name: "Leadership", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Mentoring", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Team Project", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaChalkboardTeacher,
    iconClass: "text-blue-500",
    accentColor: "blue",
    sortDate: "2026.03",
    DetailComponent: UMC10thDetail,
  },
  {
    id: "springboot",
    title: "Spring Boot Study",
    period: "2026.03 ~ 2026.06",
    description:
      "UMC에서 파생된 학술 모임 Spring Boot 1기 스터디에 참여하여 백엔드 개발의 기초와 Java를 공부했습니다.",
    tags: [
      { name: "Java", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Spring Boot", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaLeaf,
    iconClass: "text-green-500",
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
      { name: "Self-Study", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Code Review", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Team Project", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaLaptopCode,
    iconClass: "text-blue-500",
    accentColor: "blue",
    sortDate: "2025.09",
    DetailComponent: UMCDetail,
  },
  {
    id: "council",
    title: "학과 1학년 대표",
    period: "2023.03 ~ 2023.12",
    description:
      "해오름식에서 1학년 전원이 참여하는 무대를 기획하고, 동기 MT의 숙소 예약과 예산 편성을 맡았습니다.",
    tags: [
      { name: "Leadership", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Responsibility", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Communication", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaBullhorn,
    iconClass: "text-green-500",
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
      { name: "Writing", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Algorithm", colorClass: "bg-gray-100 text-gray-700" },
      { name: "Trouble Shooting", colorClass: "bg-gray-100 text-gray-700" },
    ],
    icon: FaPenNib,
    iconClass: "text-purple-500",
    accentColor: "purple",
    sortDate: "2022.01",
    DetailComponent: CodingBlogDetail,
  },
];

export const getActivityById = (id: string | undefined): Activity | undefined =>
  ACTIVITIES.find((a) => a.id === id);
