import { memo } from "react";
import { FaChevronRight } from "react-icons/fa";
import type { Activity, AccentColor } from "../../../types/activity.types";

interface ActivityCardProps {
  activity: Activity;
  onClick: () => void;
  animationDelay: string;
}

const accentMap: Record<
  AccentColor,
  { border: string; title: string; chevron: string }
> = {
  blue: {
    border: "hover:border-blue-300",
    title: "group-hover:text-blue-600",
    chevron: "group-hover:text-blue-500",
  },
  green: {
    border: "hover:border-green-300",
    title: "group-hover:text-green-600",
    chevron: "group-hover:text-green-500",
  },
  purple: {
    border: "hover:border-purple-300",
    title: "group-hover:text-purple-700",
    chevron: "group-hover:text-purple-500",
  },
};

const ActivityCard = memo(function ActivityCard({
  activity,
  onClick,
  animationDelay,
}: ActivityCardProps) {
  const accent = accentMap[activity.accentColor];
  const Icon = activity.icon;

  return (
    <div>
      <div
        onClick={onClick}
        style={{ animationDelay }}
        className={`relative animate-fade-in-up flex flex-col gap-4 p-6 border rounded-2xl border-gray-200 shadow-sm hover:shadow-md ${accent.border} transition-all bg-white cursor-pointer group`}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              <Icon
                className={`text-2xl ${activity.iconClass} group-hover:scale-110 transition-transform`}
              />
            </div>
            <h3
              className={`text-2xl font-bold text-gray-800 ${accent.title} transition-colors`}
            >
              {activity.title}
            </h3>
          </div>
          <span className="text-sm text-gray-500 text-right">
            {activity.period}
          </span>
        </div>

        <p className="text-gray-600 leading-relaxed break-keep">
          {activity.description}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex flex-wrap gap-2 mt-2">
            {activity.tags.map((tag) => (
              <span
                key={tag.name}
                className={`px-3 py-1 rounded-full text-sm font-medium ${tag.colorClass}`}
              >
                {tag.name}
              </span>
            ))}
          </div>
          <div
            className={`absolute bottom-6 right-6 text-gray-300 ${accent.chevron} transition-colors`}
          >
            <FaChevronRight />
          </div>
        </div>
      </div>
    </div>
  );
});

export default ActivityCard;
