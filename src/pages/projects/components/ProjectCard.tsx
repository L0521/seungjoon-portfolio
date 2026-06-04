import { memo } from "react";
import { FaChevronRight } from "react-icons/fa";
import type { Project } from "../../../types/project.types";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  animationDelay: string;
}

const ProjectCard = memo(function ProjectCard({
  project,
  onClick,
  animationDelay,
}: ProjectCardProps) {
  return (
    <div className="h-full">
      <div
        onClick={onClick}
        style={{ animationDelay }}
        className="h-full relative animate-fade-in-up flex flex-col gap-4 p-6 border rounded-2xl border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all bg-white cursor-pointer group"
      >
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <span className="text-sm text-gray-500 text-right">
            {project.period}
          </span>
        </div>

        <p className="text-gray-600 leading-relaxed break-keep flex-grow">
          {project.description}
        </p>

        <div className="flex justify-between items-end">
          <div className="flex flex-wrap gap-2 mt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech.name}
                className={`px-3 py-1 rounded-full text-sm font-medium ${tech.colorClass}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
          <div className="absolute bottom-6 right-6 text-gray-300 group-hover:text-blue-500 transition-colors">
            <FaChevronRight />
          </div>
        </div>
      </div>
    </div>
  );
});

export default ProjectCard;
