import type { ComponentType } from "react";

export interface TechBadge {
  name: string;
  colorClass: string;
}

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
  techStack: TechBadge[];
  sortDate: string;
  thumbnail?: string;
  status?: ProjectStatus;
  DetailComponent: ComponentType;
}
