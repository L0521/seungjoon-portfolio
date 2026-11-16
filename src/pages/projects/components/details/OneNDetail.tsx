import {
  FaCheckCircle,
  FaExternalLinkAlt,
  FaGithub,
  FaReceipt,
  FaRoute,
  FaShieldAlt,
} from "react-icons/fa";
import { SiMysql, SiReact, SiSpringboot, SiTypescript } from "react-icons/si";

const contributions = [
  {
    icon: <FaRoute className="text-blue-500" />,
    title: "모바일 중심 프론트엔드 기반 구축",
    tags: ["React Router", "Tailwind CSS"],
    description:
      "모바일 우선 레이아웃과 디자인 토큰, 라우팅 구조를 구성하고 로그인·회원가입부터 여행방, 참여자, 영수증 등록·상세 화면까지 핵심 플로우를 구현했습니다.",
  },
  {
    icon: <FaShieldAlt className="text-green-500" />,
    title: "JWT 인증 흐름 구현",
    tags: ["Spring Security", "JWT"],
    description:
      "Access Token과 DB에 저장되는 Refresh Token의 발급·회전 구조를 설계하고 회원가입, 로그인, 재발급, 로그아웃, 중복 확인, 내 정보 API와 단위 테스트를 작성했습니다.",
  },
  {
    icon: <FaReceipt className="text-orange-500" />,
    title: "여행방·영수증 도메인 API 개발",
    tags: ["REST API", "JUnit"],
    description:
      "여행방 생성·초대·참여·퇴장과 영수증 등록·조회·수정·삭제 API를 구현하고, 여행 상태와 참여자 권한을 검증하는 서비스 로직을 테스트로 확인했습니다.",
  },
];

export default function OneNDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-bold text-gray-900">n분의1</h2>
          <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700">
            Full Stack
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.07 ~ 2026.09</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 프로젝트 개요
          </h3>
          <div className="flex flex-col gap-4">
            <p className="text-lg">
              <strong>n분의1</strong>은 여행 중 발생한 영수증을 등록하고 각
              항목의 부담자를 지정해 복잡한 공동 경비를 정산하는 서비스입니다.
              프론트엔드 화면과 API 연동부터 Spring Boot 백엔드의 인증·여행방·
              영수증 도메인까지 직접 구현했습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                ["6", "인증 API"],
                ["8", "여행방 API"],
                ["7", "영수증 API"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center"
                >
                  <p className="text-2xl font-black text-blue-700">{value}</p>
                  <p className="text-xs font-semibold text-blue-800">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-3">
            💡 담당 영역
          </h3>
          <div className="grid grid-cols-1 gap-5">
            {contributions.map(({ icon, title, tags, description }) => (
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
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-green-500 pl-3">
            🛠 기술 스택
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: <SiReact className="text-3xl text-cyan-500" />,
                title: "React",
                body: "모바일 화면과 사용자 플로우를 컴포넌트 단위로 구성했습니다.",
              },
              {
                icon: <SiTypescript className="text-3xl text-blue-600" />,
                title: "TypeScript",
                body: "API 응답과 화면 상태를 명시적인 타입으로 관리했습니다.",
              },
              {
                icon: <SiSpringboot className="text-3xl text-green-600" />,
                title: "Spring Boot",
                body: "인증과 여행 정산 도메인의 REST API 및 테스트를 구현했습니다.",
              },
              {
                icon: <SiMysql className="text-3xl text-sky-700" />,
                title: "MySQL & JPA",
                body: "사용자·여행·영수증 관계를 영속화하고 도메인 규칙을 적용했습니다.",
              },
            ].map(({ icon, title, body }) => (
              <div
                key={title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  {icon}
                  <h4 className="font-bold text-gray-900">{title}</h4>
                </div>
                <p className="text-sm text-gray-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-purple-500 pl-3">
            🚀 Growth Point
          </h3>
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">
            <ul className="space-y-3 text-sm text-purple-900">
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                하나의 사용자 흐름을 화면, API 계약, 도메인 검증까지 연결하며
                풀스택 관점으로 설계했습니다.
              </li>
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                인증 토큰의 발급과 재발급, 만료 및 로그아웃까지 전체 생명주기를
                구현했습니다.
              </li>
              <li className="flex gap-2">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                정상 흐름뿐 아니라 여행 상태와 참여자 권한 같은 예외 조건을
                서비스 계층 테스트로 검증했습니다.
              </li>
            </ul>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://github.com/AIFinance-springteam/Frontend"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex justify-center items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-700 transition-all shadow-md font-bold"
          >
            <FaGithub className="text-xl" /> Frontend
            <FaExternalLinkAlt className="text-xs opacity-50" />
          </a>
          <a
            href="https://github.com/AIFinance-springteam/Backend"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex justify-center items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl border border-gray-300 hover:bg-gray-50 transition-all shadow-md font-bold"
          >
            <FaGithub className="text-xl" /> Backend
            <FaExternalLinkAlt className="text-xs opacity-50" />
          </a>
        </div>
      </div>
    </div>
  );
}
