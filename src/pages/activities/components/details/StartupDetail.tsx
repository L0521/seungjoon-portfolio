import { Link } from "react-router-dom";
import { FaChevronRight, FaRocket } from "react-icons/fa";
import { AWARDS } from "../../../../data/about.data";
import AwardCard from "../AwardCard";

const activities = [
  "한국외국어대학교 창업 아이디어 캠프 12시간 수료 (2026.09.18~19)",
  "PLIMAP 학생창업팀 임명장 수여 (2026.11.06)",
  "경쟁 서비스 분석과 실사용 검증 중심의 사업화 기획",
];

const yonginAward = AWARDS.find(({ id }) => id === "yongin-startup-award");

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
            활동 개요
          </h3>
          <p className="text-lg">
            <strong>HUFS Start-up Platform</strong>은 한국외대 글로벌창업지원단이
            학생창업팀을 선발해 6개월간 육성하는 프로그램입니다. 선발된 팀을
            대상으로 창업 공간, 전문가 1:1 멘토링, 창업 교육, 네트워킹과
            사업화 활동비를 지원합니다.
          </p>
          <p className="mt-3 text-lg">
            <strong>PLIMAP</strong>이 2026년 2학기 학생창업팀으로 선정되어,
            팀원으로서 장소에 어울리는 음악을 지도 위 핀으로 공유하는 서비스를
            창업 아이템으로 준비하고 있습니다.
          </p>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            주요 활동
          </h3>
          <ul className="list-disc space-y-3 rounded-xl border border-gray-200 bg-white p-6 pl-10 text-sm text-gray-600 shadow-sm">
            {activities.map((item) => (
              <li key={item} className="marker:text-blue-500">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {yonginAward && (
          <section>
            <h3 className="mb-6 border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
              수상 이력
            </h3>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <AwardCard award={yonginAward} />
            </div>
          </section>
        )}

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
