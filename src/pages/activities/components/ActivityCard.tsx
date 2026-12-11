import { memo } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import type { Activity, AccentColor } from "../../../types/activity.types";

interface ActivityCardProps {
  activity: Activity;
  listEntryKey: string;
  animationDelay: string;
}

const accentMap: Record<
  AccentColor,
  { border: string; title: string; chevron: string }
> = {
  blue: {
    border: "hover:border-blue-400",
    title: "group-hover:text-blue-600",
    chevron: "group-hover:text-blue-500",
  },
  green: {
    border: "hover:border-green-400",
    title: "group-hover:text-green-600",
    chevron: "group-hover:text-green-500",
  },
  purple: {
    border: "hover:border-purple-400",
    title: "group-hover:text-purple-700",
    chevron: "group-hover:text-purple-500",
  },
};

const ActivityCard = memo(function ActivityCard({
  activity,
  listEntryKey,
  animationDelay,
}: ActivityCardProps) {
  const accent = accentMap[activity.accentColor];
  const Icon = activity.icon;

  return (
    <div>
      <Link
        to={`/activities/${activity.id}`}
        state={{ listEntryKey }}
        style={{ animationDelay }}
        className={`relative animate-fade-in-up flex flex-col gap-4 p-6 border rounded-2xl border-gray-200 shadow-sm hover:shadow-md ${accent.border} transition-all bg-white cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500`}
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 flex items-center justify-center shrink-0">
            <Icon
              className={`text-2xl ${activity.iconClass} group-hover:scale-110 transition-transform`}
            />
          </div>
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3
              className={`text-xl font-bold text-gray-800 leading-snug ${accent.title} transition-colors`}
            >
              {activity.title}
            </h3>
            <span className="text-sm text-gray-500">{activity.period}</span>
          </div>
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
      </Link>
    </div>
  );
});

export default ActivityCard;
