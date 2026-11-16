import { useState } from "react";
import { CAREERS, TECH_STACK } from "../../data/about.data";

const PAGE_COUNT = 3;

export default function AboutMe() {
  const [page, setPage] = useState(0);

  return (
    <div className="flex flex-col md:px-12 pb-12 pt-6 md:pt-12 gap-8 break-keep select-none">
      {/* 페이지 전환 영역 — min-h로 높이 고정 */}
      <div
        key={page}
        className="flex flex-col gap-8 min-h-[280px] md:min-h-[340px]"
      >
        {/* 제목 — 1페이지에만 표시 */}
        {page === 0 && (
          <div className="animate-fade-in-up" style={{ animationDelay: "0ms" }}>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              안녕하세요, <br />
              코드 너머를 생각하는 개발자
              <span className="text-blue-600"> 이승준</span>
              입니다.
            </h1>
          </div>
        )}

        {/* 본문 */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: page === 0 ? "150ms" : "0ms" }}
        >
          {page === 0 ? (
            <div className="flex flex-col gap-6 text-lg text-gray-600 leading-relaxed">
              <p>
                혼자가 아닌{" "}
                <span className="font-bold text-gray-900">
                  함께 만드는 서비스의 가치
                </span>
                를 가장 중요시합니다. 여러 경험을 통해 기술적인 문제만큼 사람
                사이의 흐름을 읽는 것도 중요하다는 걸 배웠습니다.
              </p>
              <p>
                수학을 전공하며 문제를 구조적으로 바라보는 습관이 생겼고, 그
                시각이 코드를 구현할 때도 이어집니다.{" "}
                <span className="font-bold text-gray-900">왜 이 구조인가</span>
                를 먼저 고민하며, 유지보수와 확장성을 고려한 설계를 추구합니다.
              </p>
              <p>
                단순한 기술적 성장을 넘어, 팀 전체의 흐름을 더 좋게 만드는{" "}
                <span className="bg-blue-50 text-blue-700 px-1 rounded font-semibold">
                  '함께 일하고 싶은 동료'
                </span>
                를 지향합니다. 책임감 있게 맡은 바를 꼼꼼하게 완수하여, 팀에
                <span className="font-bold text-gray-900">
                  {" "}
                  긍정적인 에너지
                </span>
                를 더하겠습니다.
              </p>
            </div>
          ) : page === 1 ? (
            <div className="flex flex-col gap-3">
              {CAREERS.map((item, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <span
                    className="whitespace-nowrap text-xs min-w-[140px]"
                    style={{ color: item.active ? "#2563eb" : "#9ca3af" }}
                  >
                    {item.period}
                  </span>
                  <span className="text-sm text-gray-800 font-medium leading-snug">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {TECH_STACK.map((group) => (
                <div key={group.label} className="flex gap-4 items-baseline">
                  <span
                    className="whitespace-nowrap text-xs min-w-[140px]"
                    style={{ color: group.primary ? "#2563eb" : "#9ca3af" }}
                  >
                    {group.label}
                  </span>
                  <span className="text-sm text-gray-800 font-medium leading-snug">
                    {group.items.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 키워드 + 점 고정 섹션 */}
      <div
        className="flex flex-col gap-3 pt-6 border-t border-gray-200 animate-fade-in-up"
        style={{ animationDelay: "300ms" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-wider min-w-[100px]">
            Main Focus
          </span>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
              React
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
              TypeScript
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
              Spring Boot
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-wider min-w-[100px]">
            Experience
          </span>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
              Python
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
              C / C++
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
              Swift
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
              C#
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
              Arduino
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-wider min-w-[100px]">
            Strength
          </span>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              Leadership
            </span>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              Communication
            </span>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              Teamwork
            </span>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              Responsibility
            </span>
          </div>
        </div>

        {/* 페이지 네비게이션 dots — 키워드 섹션 맨 아래 */}
        <button
          onClick={() => setPage((p) => (p + 1) % PAGE_COUNT)}
          aria-label={`다음 페이지 (${page + 1}/${PAGE_COUNT})`}
          className="flex justify-center items-center gap-1 pt-5 cursor-pointer focus:outline-none self-center"
        >
          {Array.from({ length: PAGE_COUNT }, (_, i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full transition-all duration-300 block"
              style={{
                background: page === i ? "#2563eb" : "transparent",
                border: page === i ? "none" : "2px solid #93c5fd",
              }}
            />
          ))}
        </button>
      </div>
    </div>
  );
}
