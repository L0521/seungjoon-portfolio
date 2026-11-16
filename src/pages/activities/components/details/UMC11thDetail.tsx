import {
  FaCheckCircle,
  FaCrown,
  FaHandshake,
  FaNetworkWired,
  FaUsers,
} from "react-icons/fa";

const responsibilities = [
  {
    icon: <FaNetworkWired className="text-blue-500" />,
    title: "운영",
    tags: ["Operations", "Administration"],
    items: [
      "운영진 6명과 행사기획·회계·챌린저 관리로 역할 분담",
      "동아리 등록, 행사허가원, 활동보고서 등 학교 행정 담당",
      "중앙 공지는 Discord를 기준으로 두고, 교내 구성원에게는 카카오톡으로도 함께 전달",
      "전원이 모이기 어려운 안건은 초안을 공유해 비동기로 의견을 받고, 필요한 안건만 전체회의에서 결정",
    ],
  },
  {
    icon: <FaUsers className="text-purple-500" />,
    title: "리크루팅 · 온보딩",
    tags: ["Recruiting", "Onboarding"],
    items: [
      "11기 모집 홍보물 제작과 추가모집 진행",
      "외대 UMC 로고 리뉴얼",
      "OT와 신규 부원 세션 3회 운영 (Git 협업 / 다직군 협업 / AI로 MVP 구체화), 2회차 직접 진행",
    ],
  },
  {
    icon: <FaHandshake className="text-green-500" />,
    title: "대외",
    tags: ["Collaboration", "Hackathon"],
    items: [
      "4개 대학 연합 지부 참가자 약 100명, 13개 팀 편성을 위한 학교별 인원 조율",
      "5개 대학(동국대·동덕여대·숭실대·단국대·한국외대) 공동 주관 해커톤(2027.01) 기획 중",
    ],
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
          <p className="text-sm text-gray-500">2026.09 ~ 2027.02</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 활동 개요
          </h3>
          <p className="text-lg">
            대학생 연합 IT 동아리 UMC 11기에서 정회원 25명의 투표로{" "}
            <strong>한국외대 회장</strong>에 선출되어 캠퍼스 운영을 총괄하고
            있습니다. 9기 Web 챌린저, 10기 Web 파트장에 이어 이번 기수에는
            운영 전반을 맡았습니다.
          </p>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-3">
            💡 주요 역할
          </h3>
          <div className="grid grid-cols-1 gap-5">
            {responsibilities.map(({ icon, title, tags, items }) => (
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
                <ul className="space-y-2 text-sm text-gray-600">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <FaCheckCircle className="mt-1 shrink-0 text-xs text-gray-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
