import { Link } from "react-router-dom";
import { FaCheckCircle, FaChevronRight, FaRocket } from "react-icons/fa";

const activities = [
  "창업 아이디어 캠프 수료",
  "경쟁 서비스 분석과 실사용 검증 중심의 사업화 기획",
  "창업 경진대회 출전 준비",
];

export default function StartupDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <FaRocket className="text-3xl text-blue-500 shrink-0" />
          <h2 className="text-3xl font-bold text-gray-900">
            HUFS Start-up Platform
          </h2>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.09 ~ 2027.02</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 활동 개요
          </h3>
          <p className="text-lg">
            한국외대 <strong>교내 학생창업팀</strong>으로 선정되어, 팀
            프로젝트인 <strong>PLIMAP</strong>을 창업 아이템으로 준비하고
            있습니다.
          </p>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-3">
            💡 주요 활동
          </h3>
          <ul className="flex flex-col gap-3 bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-sm text-gray-600">
            {activities.map((item) => (
              <li key={item} className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-xs text-gray-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <Link
          to="/projects/plimap"
          className="flex items-center justify-between gap-3 p-5 rounded-xl border border-blue-100 bg-blue-50 hover:border-blue-300 transition-colors group"
        >
          <div>
            <p className="text-xs font-bold text-blue-600">창업 아이템</p>
            <p className="font-bold text-gray-900">PLIMAP 프로젝트 보기</p>
          </div>
          <FaChevronRight className="text-blue-300 group-hover:text-blue-500 transition-colors" />
        </Link>
      </div>
    </div>
  );
}
