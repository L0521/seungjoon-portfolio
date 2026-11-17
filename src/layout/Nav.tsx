import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Activities", path: "/activities" },
  { label: "Feedback", path: "/feedback" },
];

export default function Nav() {
  return (
    // md 이상(사이드바)에서는 사진 폭에 맞춰 양끝 정렬한다
    <div className="flex gap-5 md:gap-0 justify-center md:justify-between md:text-[15px] pb-2 select-none">
      {menuItems.map(({ label, path }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            isActive
              ? "pb-1 text-black border-b-4 border-black rounded-sm transition-colors"
              : "pb-1 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
          }
        >
          {label}
        </NavLink>
      ))}
    </div>
  );
}
