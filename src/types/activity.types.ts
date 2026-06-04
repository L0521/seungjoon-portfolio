import type { ComponentType } from "react";
import type { IconType } from "react-icons";

export type AccentColor = "blue" | "green" | "purple";

export interface ActivityTag {
  name: string;
  colorClass: string;
}

export interface Activity {
  id: string;
  title: string;
  period: string;
  description: string;
  tags: ActivityTag[];
  icon: IconType;
  iconClass: string;
  accentColor: AccentColor;
  sortDate: string;
  DetailComponent: ComponentType;
}
