import {
  FaCheckCircle,
  FaCrown,
  FaNetworkWired,
  FaSeedling,
  FaUsers,
} from "react-icons/fa";

const responsibilities = [
  {
    icon: <FaNetworkWired className="text-blue-500" />,
    title: "운영 체계와 공지 채널 정비",
    tags: ["Operations", "Communication"],
    description:
      "중앙 공지는 Discord를 원본으로 유지하면서 한국외대 구성원에게는 카카오톡으로도 같은 내용을 전달해 공지 누락을 줄이고, 운영진·파트별 역할과 전달 기준을 정리했습니다.",
  },
  {
    icon: <FaUsers className="text-purple-500" />,
    title: "신규 부원 온보딩과 세션 운영",
    tags: ["Onboarding", "Education"],
    description:
      "교내 OT를 진행하고 첫 세션에서 Git·GitHub와 바이브 코딩을 다뤘습니다. 신규 부원이 이후 스터디와 프로젝트에 자연스럽게 참여할 수 있도록 활동 흐름과 기본 협업 방식을 안내했습니다.",
  },
  {
    icon: <FaSeedling className="text-green-500" />,
    title: "참여 가능한 의사결정 구조",
    tags: ["Alignment", "Async"],
    description:
      "전원이 동시에 모이기 어려울 때는 핵심 인원이 초안을 만들고 단체 채팅에서 비동기로 의견을 받은 뒤, 꼭 필요한 안건만 짧은 전체회의로 다루는 방식으로 운영 속도와 참여 기회를 함께 확보합니다.",
  },
];

export default function UMC11thDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <FaCrown className="text-3xl text-amber-500 shrink-0" />
          <h2 className="text-3xl font-bold text-gray-900">
            UMC 11th HUFS President
          </h2>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.09 ~</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 활동 개요
          </h3>
          <div className="flex flex-col gap-4">
            <p className="text-lg">
              대학생 연합 IT 동아리 UMC 11기에서{" "}
              <strong>한국외대 회장</strong>을 맡아 캠퍼스 운영을 총괄하고
              있습니다. 9기 Web 챌린저와 10기 Web 파트장으로 쌓은 경험을
              바탕으로, 이번에는 한 파트를 넘어 모든 구성원이 함께 성장할 수
              있는 운영 방식을 고민하고 실행합니다.
            </p>
            <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
              <p className="text-sm text-amber-900 leading-relaxed">
                회장의 역할을 정답을 제시하는 사람이 아니라, 각 파트와 구성원이
                좋은 결정을 내릴 수 있도록{" "}
                <strong>방향과 환경을 만드는 사람</strong>으로 정의하고
                있습니다.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-3">
            💡 주요 역할 & 운영 방향
          </h3>
          <div className="grid grid-cols-1 gap-5">
            {responsibilities.map(({ icon, title, tags, description }) => (
              <article
                key={title}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-3">
                  <h4 className="flex items-center gap-2 font-bold text-lg text-gray-900">
                    {icon}
                    {title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-purple-500 pl-3">
            🚀 현재의 고민
          </h3>
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">
            <ul className="space-y-3 text-sm text-purple-900">
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                모든 사람이 같은 회의에 참석하는 것보다, 모두에게 의견을 낼
                기회가 있었는지와 결정 과정이 기록으로 남는지를 중요하게
                생각합니다.
              </li>
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                전체 공지가 필요한 문제와 개인에게 전달해야 할 피드백을 구분해,
                구성원이 공개적으로 지적받는 느낌 없이 기준을 명확하게
                전달하려고 합니다.
              </li>
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                단기적인 행사 완수뿐 아니라 다음 기수에도 이어질 수 있는 운영
                기준과 문화를 남기는 것을 목표로 합니다.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
