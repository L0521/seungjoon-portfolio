import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import { GiBearFace } from "react-icons/gi";
import {
  SiAmazonwebservices,
  SiCss3,
  SiDiscord,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglemaps,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJest,
  SiKakaotalk,
  SiNotion,
  SiReact,
  SiReactquery,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiXcode,
} from "react-icons/si";
import { TbBrandReactNative, TbMap2, TbRocket, TbRoute } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

// 기술 이름 → 아이콘. 색은 칩의 글자색(techColors)을 그대로 따른다.
// 공식 아이콘이 없는 기술은 성격이 비슷한 일반 아이콘을 쓴다:
// Zustand(곰 로고) → 곰, react-native-maps → 지도, React Navigation → 경로,
// NativeWind(Tailwind 기반) → Tailwind, Context API(React 내장) → React, Antigravity → 로켓
const TECH_ICONS: Record<string, IconType> = {
  HTML5: SiHtml5,
  CSS3: SiCss3,
  JavaScript: SiJavascript,
  React: SiReact,
  TypeScript: SiTypescript,
  Zustand: GiBearFace,
  "Context API": SiReact,
  "TanStack Query": SiReactquery,
  "Google Maps": SiGooglemaps,
  "Google Maps JavaScript API": SiGooglemaps,
  "react-native-maps": TbMap2,
  "Kakao Local API": SiKakaotalk,
  Java: FaJava,
  "Spring Boot": SiSpringboot,
  "Dart(Flutter)": SiFlutter,
  "React Native": TbBrandReactNative,
  "React Native(CLI · Expo)": TbBrandReactNative,
  NativeWind: SiTailwindcss,
  "React Navigation": TbRoute,
  "Tailwind CSS": SiTailwindcss,
  Git: SiGit,
  GitHub: SiGithub,
  Notion: SiNotion,
  Discord: SiDiscord,
  Figma: SiFigma,
  "VS Code": VscVscode,
  Xcode: SiXcode,
  Antigravity: TbRocket,
  IntelliJ: SiIntellijidea,
  Vercel: SiVercel,
  AWS: SiAmazonwebservices,
  Jest: SiJest,
};

export const getTechIcon = (name: string): IconType | undefined =>
  TECH_ICONS[name];
