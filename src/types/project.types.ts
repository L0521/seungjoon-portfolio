import type { ComponentType } from "react";

export interface TechBadge {
  name: string;
  colorClass: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  techStack: TechBadge[];
  sortDate: string;
  DetailComponent: ComponentType;
}
