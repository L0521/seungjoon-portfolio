// 기술 칩의 아이콘 색. 지정되지 않은 기술은 회색으로 표시한다.
const TECH_ICON_COLORS: Record<string, string> = {
  // Frontend
  React: "text-blue-600",
  "Context API": "text-blue-600",
  TypeScript: "text-blue-600",
  JavaScript: "text-yellow-700",
  HTML5: "text-orange-600",
  CSS3: "text-indigo-600",
  "Tailwind CSS": "text-sky-600",
  Zustand: "text-purple-600",
  "TanStack Query": "text-orange-600",

  // Map & API
  "Google Maps": "text-red-600",
  "Google Maps JavaScript API": "text-red-600",
  "react-native-maps": "text-red-600",
  "Kakao Local API": "text-yellow-600",

  // Mobile
  "React Native": "text-cyan-600",
  "React Native(CLI · Expo)": "text-cyan-600",
  "React Navigation": "text-violet-600",
  NativeWind: "text-sky-600",
  "Dart(Flutter)": "text-teal-600",

  // Backend · DB
  Java: "text-yellow-600",
  "Spring Boot": "text-green-600",
  SQL: "text-blue-600",
  MySQL: "text-orange-600",
  Supabase: "text-emerald-600",
  Firebase: "text-yellow-600",

  // Tools
  Git: "text-orange-600",
  GitHub: "text-slate-700",
  Notion: "text-slate-700",
  Discord: "text-indigo-600",
  Figma: "text-pink-600",
  "VS Code": "text-blue-600",
  Xcode: "text-sky-600",
  Antigravity: "text-violet-600",
  IntelliJ: "text-rose-600",
  Vercel: "text-slate-700",
  AWS: "text-amber-700",
  Jest: "text-rose-600",

  // Experience
  Python: "text-blue-600",
  "C / C++": "text-indigo-600",
  Swift: "text-orange-600",
  "C#": "text-purple-600",
  Arduino: "text-teal-600",
};

export const getTechIconColor = (name: string): string =>
  TECH_ICON_COLORS[name] ?? "text-gray-700";
