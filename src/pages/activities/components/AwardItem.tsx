import { memo } from "react";
import { FaTrophy } from "react-icons/fa";
import type { Award } from "../../../types/about.types";

interface AwardItemProps {
  award: Award;
}

// 클릭 이동이 없는 수상 목록의 한 줄
const AwardItem = memo(function AwardItem({ award }: AwardItemProps) {
  return (
    <li className="flex gap-3 px-6 py-4">
      <FaTrophy className="mt-1 shrink-0 text-amber-500" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-bold text-gray-800 break-keep">
            {award.title}
            <span className="block font-medium text-gray-500 sm:ml-2 sm:inline">
              {award.event}
            </span>
          </h3>
          <span className="shrink-0 text-sm text-gray-500">{award.date}</span>
        </div>
        <ul className="flex flex-col gap-0.5 text-sm text-gray-600 leading-relaxed break-keep">
          {award.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
    </li>
  );
});

export default AwardItem;
