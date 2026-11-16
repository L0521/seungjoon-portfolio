import type { ComponentType } from "react";

export type ProjectStatus =
  | "in-progress"
  | "upcoming"
  | "launching"
  | "completed";

export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  /** 기술 이름 목록. 칩 색은 data/techColors.ts에서 이름으로 정한다 */
  techStack: string[];
  sortDate: string;
  thumbnail?: string;
  status?: ProjectStatus;
  DetailComponent: ComponentType;
}
