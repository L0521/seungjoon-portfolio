import { FaExternalLinkAlt, FaGithub, FaReact } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiSupabase } from "react-icons/si";

function PhoneMockup() {
  const rows = [
    { label: "⏰ 지금부터", value: "2시간", accent: true },
    { label: "👥 누구랑", value: "혼자", accent: false },
    { label: "💭 기분", value: "지침", accent: false },
  ];

  return (
    <div className="flex justify-center py-10 bg-gray-950 rounded-2xl">
      <div
        className="relative overflow-hidden shadow-2xl"
        style={{
          width: 200,
          height: 420,
          background: "#1C1917",
          borderRadius: "2.5rem",
          border: "4px solid #374151",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 72,
            height: 18,
            background: "#1C1917",
            borderRadius: "0 0 12px 12px",
            zIndex: 10,
          }}
        />

        <div
          className="h-full w-full flex flex-col"
          style={{ background: "#0D0A07" }}
        >
          <div
            className="flex justify-between"
            style={{
              padding: "18px 18px 0",
              color: "#4A3F38",
              fontSize: 9,
              fontWeight: 700,
            }}
          >
            <span>22:14</span>
            <span>100%</span>
          </div>

          <div
            style={{
              padding: "20px 18px 0",
              color: "#8A7A6E",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            화요일 저녁
          </div>

          <div style={{ padding: "10px 18px 0", flex: 1 }}>
            <p
              style={{
                color: "#F2EDE6",
                fontSize: 42,
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-2px",
              }}
            >
              오늘{"\n"}뭐<span style={{ color: "#FF5A1F" }}>할까?</span>
            </p>
          </div>

          <div style={{ padding: "0 18px 8px" }}>
            {rows.map((row, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <span
                  style={{ color: "#8A7A6E", fontSize: 10, fontWeight: 600 }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: row.accent ? "#FF5A1F" : "#F2EDE6",
                  }}
                >
                  {row.value} ›
                </span>
              </div>
            ))}
          </div>

          <div style={{ padding: "8px 18px 24px" }}>
            <div
              style={{
                background: "#FF5A1F",
                borderRadius: 100,
                padding: "13px",
                textAlign: "center",
                color: "#fff",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              추천 받기
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const techStack = [
  {
    icon: <FaReact className="text-3xl text-cyan-400" />,
    name: "React Native + Expo",
    borderColor: "hover:border-cyan-400",
    desc: "단일 코드베이스로 iOS·Android 동시 개발이 가능해 1인 개발 생산성을 극대화했습니다. Expo Router로 파일 기반 라우팅을 구성해 Next.js와 유사한 개발 경험을 이식했습니다.",
  },
  {
    icon: <SiTypescript className="text-3xl text-blue-500" />,
    name: "TypeScript + Zustand",
    borderColor: "hover:border-blue-400",
    desc: "TypeScript strict mode로 런타임 에러를 사전 방지하고, Zustand(클라이언트 상태)와 TanStack Query(서버 상태)의 역할을 분리해 Props Drilling 없는 전역 상태를 구현했습니다.",
  },
  {
    icon: <SiSupabase className="text-3xl text-emerald-500" />,
    name: "Supabase (PostgreSQL)",
    borderColor: "hover:border-emerald-400",
    desc: "BaaS로 DB·Auth·Storage를 서버 없이 운영해 1인 개발 부담을 최소화했습니다. Row Level Security와 DB 트리거로 서버리스 환경에서도 보안과 비즈니스 로직을 처리했습니다.",
  },
  {
    icon: <SiTailwindcss className="text-3xl text-sky-400" />,
    name: "NativeWind (Tailwind on RN)",
    borderColor: "hover:border-sky-400",
    desc: "React Native에서 Tailwind 문법을 그대로 사용해 웹 개발 경험을 이식했습니다. CSS Custom Properties와 조합해 className 토글 한 줄로 전체 앱 다크·라이트 모드 전환을 구현했습니다.",
  },
];

const challenges = [
  {
    title: "카카오 API 약관 준수 — 하이브리드 데이터 아키텍처",
    desc: "카카오 로컬 API는 응답 데이터의 DB 저장을 금지합니다. 활동 정보는 Supabase에 자체 보관하고 장소 정보만 API 실시간 호출로 처리하는 하이브리드 구조를 설계해 약관을 준수하면서 장소 추천 기능을 구현했습니다.",
  },
  {
    title: "규칙 기반 점수 산정 추천 알고리즘",
    desc: "관심 카테고리 가중치(+30), 시간대 보너스(+0~15), 반복 패널티(−20)를 조합한 점수 기반 매칭 시스템을 구현했습니다. 동일 카테고리 3연속 노출을 방지하는 후처리 로직으로 추천 다양성을 보장했습니다.",
  },
  {
    title: "PostgreSQL 트리거 기반 스트릭 자동 계산",
    desc: "연속 기록(스트릭) 계산을 클라이언트가 아닌 DB 트리거에 위임해 race condition 없이 날짜 기반 연속 여부를 자동 판단하고 갱신하도록 구현했습니다.",
  },
  {
    title: "1인 운영 가능한 UGC 모더레이션 구조",
    desc: "3회 신고 시 자동 숨김 처리 트리거와 분당 1건 rate limit을 DB 레벨에서 처리해 별도 관리 인프라 없이 사용자 생성 콘텐츠 모더레이션이 가능한 구조를 설계했습니다.",
  },
];

export default function KkeutmwoDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      {/* 타이틀 */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-3xl font-bold text-gray-900">끝뭐</h2>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.05 ~ </p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        {/* 프로젝트 개요 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 프로젝트 개요
          </h3>
          <div className="flex flex-col gap-4">
            <p className="text-lg text-gray-700">
              <strong>"오늘 끝나고 뭐할까?"</strong>라는 일상의{" "}
              <strong>결정 피로</strong>를 해소하는 시간 기반 활동 추천
              앱입니다. 기획·디자인·개발 전 과정을 혼자 진행한{" "}
              <strong>1인 풀스택 프로젝트</strong>로, React Native와 Supabase를
              활용해 iOS·Android 동시 출시를 목표로 개발 중입니다.
            </p>
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
              <p className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                🎯 Key Goals
              </p>
              <ul className="list-disc list-inside text-blue-800 text-sm space-y-1">
                <li>시간·기분·동행 3가지 입력만으로 30초 안에 활동 5개 추천</li>
                <li>
                  카카오 API 약관을 준수하는 하이브리드 데이터 아키텍처 설계
                </li>
                <li>1인 운영 가능한 UGC(활동 팁·후기) 커뮤니티 구조 구현</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 현재 진행 상황 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-2 border-l-4 border-orange-400 pl-3">
            📱 현재 진행 상황
          </h3>
          <p className="text-sm text-gray-500 mb-5">
            디자인 시스템 확정 및 핵심 화면 개발 진행 중
          </p>
          <PhoneMockup />
          <p className="text-xs text-gray-400 text-center mt-2">
            메인 화면 — 시간·동행·기분 입력 후 활동 추천
          </p>
        </div>

        {/* 기술 스택 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-green-500 pl-3">
            🛠 사용 기술 및 선정 이유
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {techStack.map((tech, i) => (
              <div
                key={i}
                className={`bg-white p-5 rounded-xl border border-gray-200 shadow-sm ${tech.borderColor} transition-colors`}
              >
                <div className="flex items-center gap-3 mb-3">
                  {tech.icon}
                  <h4 className="font-bold text-gray-900">{tech.name}</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 주요 해결 과제 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-purple-500 pl-3">
            🔑 주요 해결 과제
          </h3>
          <div className="flex flex-col gap-3">
            {challenges.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 p-5 rounded-xl border border-gray-200"
              >
                <p className="font-bold text-gray-900 mb-2 text-sm">
                  ▸ {item.title}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 링크 */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex-1 flex justify-center items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-700 transition-all shadow-md hover:shadow-lg font-bold">
            <FaGithub className="text-xl" /> 코드 바로가기
            <FaExternalLinkAlt className="text-xs opacity-50" />
          </button>
          <button className="flex-1 flex justify-center items-center gap-2 px-6 py-3 bg-white text-gray-600 rounded-xl border border-gray-300 hover:bg-gray-50 transition-all shadow-md hover:shadow-lg font-semibold">
            📂 프로젝트 회고록
            <FaExternalLinkAlt className="text-xs opacity-50" />
          </button>
        </div>
      </div>
    </div>
  );
}
