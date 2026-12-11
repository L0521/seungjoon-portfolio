import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import type { Award } from "../../../types/about.types";
import AwardBadge from "./AwardBadge";

export default function AwardCard({
  award,
  listEntryKey,
}: {
  award: Award;
  listEntryKey?: string;
}) {
  return (
    <Link
      to={`/activities/${award.id}`}
      state={{ listEntryKey }}
      className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-blue-50/50 focus-visible:bg-blue-50/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 sm:gap-4 sm:px-6"
    >
      <div className="@container min-w-0 flex-1">
        <div className="grid gap-2 @lg:grid-cols-[6rem_minmax(0,1fr)] @lg:items-center @lg:gap-x-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 @lg:flex-col @lg:items-start">
            <AwardBadge
              title={award.title}
              className="gap-1.5 px-2.5 text-xs font-semibold"
            />
            <time
              dateTime={award.date.replaceAll(".", "-")}
              className="text-xs tabular-nums text-gray-600"
            >
              {award.date}
            </time>
          </div>
          <div>
            <p className="break-keep font-semibold leading-snug text-gray-900">
              {award.event}
            </p>
            <p className="mt-1 text-pretty break-keep text-sm leading-relaxed text-gray-600">
              {award.contribution}
            </p>
          </div>
        </div>
      </div>
      <FaChevronRight
        aria-hidden="true"
        className="shrink-0 text-sm text-gray-400 transition-colors group-hover:text-blue-600 group-focus-visible:text-blue-600"
      />
    </Link>
  );
}
