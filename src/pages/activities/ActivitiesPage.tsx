import { useNavigate } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import { ACTIVITIES } from "../../data/activities.data";
import { AWARDS } from "../../data/about.data";
import ActivityCard from "./components/ActivityCard";
import AwardCard from "./components/AwardCard";
import ContinuousCard from "./components/ContinuousCard";

export default function Activities() {
  const navigate = useNavigate();

  const sorted = [...ACTIVITIES].sort((a, b) =>
    b.sortDate.localeCompare(a.sortDate)
  );

  return (
    <div className="flex flex-col min-h-full px-6 md:px-12 pb-12 pt-6 md:pt-12 select-none">
      <div className="animate-fade-in-up mb-8">
        <div className="flex items-center gap-2 mb-2 text-gray-800">
          <FaUsers className="text-2xl text-green-500" />
          <h3 className="font-bold text-3xl tracking-tight">Activities</h3>
        </div>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed break-keep">
          다양한 조직과 커뮤니티에서 소통하며 성장한 기록들입니다.
        </p>
      </div>

      <section
        aria-labelledby="activities-awards-title"
        className="animate-fade-in-up mb-8"
      >
        <h4
          id="activities-awards-title"
          className="mb-3 text-lg font-bold tracking-tight text-gray-800"
        >
          Awards
        </h4>
        <ul className="divide-y divide-gray-200 overflow-hidden rounded-2xl border-2 border-gray-200 bg-white">
          {AWARDS.map((award) => (
            <li key={award.id}>
              <AwardCard award={award} />
            </li>
          ))}
        </ul>
      </section>

      <div className="animate-fade-in-up grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10 items-start">
        {sorted.map((activity, index) => (
          <div
            key={activity.id}
            className="transform transition duration-300 hover:-translate-y-1"
          >
            <ActivityCard
              activity={activity}
              onClick={() => navigate(`/activities/${activity.id}`)}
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
