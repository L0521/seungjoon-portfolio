import { memo } from "react";
import { FaCheckCircle, FaTrophy } from "react-icons/fa";
import type { Award } from "../../../types/about.types";

interface AwardCardProps {
  award: Award;
  animationDelay: string;
}

// 클릭 이동이 없는 수상 카드
const AwardCard = memo(function AwardCard({
  award,
  animationDelay,
}: AwardCardProps) {
  return (
    <div
      style={{ animationDelay }}
      className="animate-fade-in-up flex flex-col gap-4 p-6 border rounded-2xl border-amber-100 bg-amber-50/40 shadow-sm"
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-8 h-8 flex items-center justify-center shrink-0">
            <FaTrophy className="text-2xl text-amber-500" />
          </div>
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3 className="text-xl font-bold text-gray-800">{award.title}</h3>
            <p className="text-sm text-gray-500 leading-snug break-keep">
              {award.event}
            </p>
          </div>
        </div>
        <span className="text-sm text-gray-500 text-right shrink-0 mt-1">
          {award.date}
        </span>
      </div>

      <ul className="flex flex-col gap-1.5 text-sm text-gray-600 leading-relaxed break-keep">
        {award.details.map((detail) => (
          <li key={detail} className="flex gap-2">
            <FaCheckCircle className="mt-1 shrink-0 text-xs text-amber-400" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

export default AwardCard;
