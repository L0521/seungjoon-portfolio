import { memo } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import TechChip from "../../../components/TechChip";
import type { Project, ProjectStatus } from "../../../types/project.types";

// 점 깜빡임(pulse)은 출시가 임박했을 때만 사용
const STATUS_BADGE: Partial<
  Record<ProjectStatus, { label: string; pulse: boolean }>
> = {
  launching: { label: "출시 임박", pulse: true },
  upcoming: { label: "출시 예정", pulse: false },
};

interface ProjectCardProps {
  project: Project;
  listEntryKey: string;
  animationDelay: string;
}

const ProjectCard = memo(function ProjectCard({
  project,
  listEntryKey,
  animationDelay,
}: ProjectCardProps) {
  const badge = project.status ? STATUS_BADGE[project.status] : undefined;

  return (
    <div>
      <Link
        to={`/projects/${project.id}`}
        state={{ listEntryKey }}
        style={{ animationDelay }}
        className="relative animate-fade-in-up flex flex-col gap-4 p-6 border rounded-2xl border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all bg-white cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        {/* 상단: 로고 또는 제목 + period */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-col gap-1.5 min-w-0">
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt={`${project.title} logo`}
                className={`${project.id === "plimap" ? "h-6" : "h-7"} w-auto object-contain object-left`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors leading-tight">
                {project.title}
              </h3>
            )}

            {/* 출시 임박 / 출시 예정 뱃지만 표시 */}
            {badge && (
              <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-orange-600 border border-orange-200">
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-orange-500 ${badge.pulse ? "animate-pulse" : ""}`}
                />
                {badge.label}
              </span>
            )}
          </div>

          <span className="text-sm text-gray-500 text-right shrink-0 mt-1">
            {project.period}
          </span>
        </div>

        {/* 설명 */}
        <p className="text-gray-600 leading-relaxed break-keep">
          {project.description}
        </p>

        {/* 기술 스택 + 화살표 */}
        <div className="mt-2 flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <TechChip key={tech} name={tech} />
            ))}
          </div>
          <FaChevronRight
            aria-hidden="true"
            className="mb-1.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-500"
          />
        </div>
      </Link>
    </div>
  );
});

export default ProjectCard;
