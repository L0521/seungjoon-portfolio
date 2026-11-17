import { useNavigate } from "react-router-dom";
import { FaLayerGroup } from "react-icons/fa";
import { PROJECTS } from "../../data/projects.data";
import ProjectCard from "./components/ProjectCard";
import ContinuousCard from "./components/ContinuousCard";

export default function Projects() {
  const navigate = useNavigate();

  const sorted = [...PROJECTS].sort((a, b) =>
    b.sortDate.localeCompare(a.sortDate)
  );

  return (
    <div className="flex flex-col h-full px-6 md:px-12 pb-12 pt-6 md:pt-12 select-none">
      <div className="animate-fade-in-up mb-8">
        <div className="flex items-center gap-2 mb-2 text-gray-800">
          <FaLayerGroup className="text-xl text-blue-500" />
          <h3 className="font-bold text-3xl tracking-tight">Projects</h3>
        </div>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed break-keep">
          아이디어 및 배포, 고민의 흔적이 담긴 작업물입니다.
        </p>
      </div>

      <div className="animate-fade-in-up grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10 items-start">
        {sorted.map((project, index) => (
          <div
            key={project.id}
            className="transform transition duration-300 hover:-translate-y-1"
          >
            <ProjectCard
              project={project}
              onClick={() => navigate(`/projects/${project.id}`)}
              animationDelay={`${(index + 1) * 100}ms`}
            />
          </div>
        ))}
        <div className="transform transition duration-300 hover:-translate-y-1">
          <ContinuousCard />
        </div>
      </div>
    </div>
  );
}
