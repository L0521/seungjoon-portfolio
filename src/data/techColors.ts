// 기술 이름 → 칩 색. 같은 기술은 프로젝트 카드와 About 어디서나 같은 색으로 보인다.
// 새 기술을 추가할 때 여기에 한 줄만 넣으면 되고, 없으면 회색으로 표시된다.
const TECH_COLORS: Record<string, string> = {
  // Frontend
  React: "bg-blue-50 text-blue-600",
  "Context API": "bg-blue-50 text-blue-600",
  TypeScript: "bg-blue-50 text-blue-600",
  JavaScript: "bg-yellow-50 text-yellow-700",
  HTML5: "bg-orange-50 text-orange-600",
  CSS3: "bg-indigo-50 text-indigo-600",
  "Tailwind CSS": "bg-sky-50 text-sky-600",
  Zustand: "bg-purple-50 text-purple-600",
  "TanStack Query": "bg-orange-50 text-orange-600",

  // Map & API
  "Google Maps": "bg-red-50 text-red-600",
  "Google Maps JavaScript API": "bg-red-50 text-red-600",
  "react-native-maps": "bg-red-50 text-red-600",
  "Kakao Local API": "bg-yellow-50 text-yellow-700",

  // Mobile
  "React Native": "bg-cyan-50 text-cyan-600",
  "React Native(CLI · Expo)": "bg-cyan-50 text-cyan-600",
  "React Navigation": "bg-violet-50 text-violet-600",
  NativeWind: "bg-sky-50 text-sky-600",
  "Dart(Flutter)": "bg-teal-50 text-teal-600",

  // Backend · DB
  Java: "bg-amber-50 text-amber-700",
  "Spring Boot": "bg-green-50 text-green-600",
  MySQL: "bg-orange-50 text-orange-600",
  Supabase: "bg-emerald-50 text-emerald-600",
  Firebase: "bg-yellow-50 text-yellow-600",

  // Tools
  Git: "bg-orange-50 text-orange-600",
  GitHub: "bg-slate-100 text-slate-700",
  Notion: "bg-slate-100 text-slate-700",
  Discord: "bg-indigo-50 text-indigo-600",
  Figma: "bg-pink-50 text-pink-600",
  "VS Code": "bg-blue-50 text-blue-600",
  Xcode: "bg-sky-50 text-sky-600",
  Antigravity: "bg-violet-50 text-violet-600",
  IntelliJ: "bg-rose-50 text-rose-600",
  Vercel: "bg-slate-100 text-slate-700",
  AWS: "bg-amber-50 text-amber-700",
  Jest: "bg-rose-50 text-rose-600",

  // Experience
  Python: "bg-blue-50 text-blue-600",
  "C / C++": "bg-indigo-50 text-indigo-600",
  Swift: "bg-orange-50 text-orange-600",
  "C#": "bg-purple-50 text-purple-600",
  Arduino: "bg-teal-50 text-teal-600",
};

const FALLBACK = "bg-gray-100 text-gray-700";

export const getTechColor = (name: string): string =>
  TECH_COLORS[name] ?? FALLBACK;
