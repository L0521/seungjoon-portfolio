import { useEffect, useRef, useState } from "react";
import { CAREERS, TECH_STACK } from "../../data/about.data";
import { getTechColor } from "../../data/techColors";

const TABS = ["소개", "경력", "스택"];

const KEYWORDS = [
  {
    label: "Main Focus",
    items: ["React", "TypeScript", "Spring Boot"],
    chipClass: null,
  },
  {
    label: "Experience",
    items: ["Python", "C / C++", "Swift", "C#", "Arduino"],
    chipClass: null,
  },
  {
    label: "Strength",
    items: ["Leadership", "Communication", "Teamwork", "Responsibility"],
    chipClass: "bg-blue-50 text-blue-700",
  },
];

function IntroPanel() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
        안녕하세요, <br />
        코드 너머를 생각하는 개발자
        <span className="text-blue-600"> 이승준</span>
        입니다.
      </h1>

      <div className="flex flex-col gap-6 text-lg text-gray-600 leading-relaxed">
        <p>
          혼자가 아닌{" "}
          <span className="font-bold text-gray-900">
            함께 만드는 서비스의 가치
          </span>
          를 가장 중요시합니다. 여러 경험을 통해 기술적인 문제만큼 사람 사이의
          흐름을 읽는 것도 중요하다는 걸 배웠습니다.
        </p>
        <p>
          수학을 전공하며 문제를 구조적으로 바라보는 습관이 생겼고, 그 시각이
          코드를 구현할 때도 이어집니다. 왜 이 구조인가를 먼저 고민하며,
          유지보수와 확장성을 고려한 설계를 추구합니다.
        </p>
        <p>
          단순한 기술적 성장을 넘어, 팀 전체의 흐름을 더 좋게 만드는{" "}
          <span className="bg-blue-50 text-blue-700 px-1 rounded font-semibold">
            '함께 일하고 싶은 동료'
          </span>
          를 지향합니다. 책임감 있게 맡은 바를 꼼꼼하게 완수하여, 팀에 긍정적인
          에너지를 더하겠습니다.
        </p>
      </div>

      {/* 키워드 — 소개 탭에서만 표시 */}
      <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
        {KEYWORDS.map(({ label, items, chipClass }) => (
          <div
            key={label}
            className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
          >
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider min-w-[100px]">
              {label}
            </span>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${chipClass ?? getTechColor(item)}`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 경력 — 세로 타임라인. 진행 중인 항목은 파란 점과 날짜로 표시
function CareerPanel() {
  return (
    <ol className="relative ml-1.5 border-l border-gray-200">
      {CAREERS.map((item) => (
        <li key={item.title} className="relative pb-4 pl-6 last:pb-0">
          <span
            className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
              item.active ? "bg-blue-500" : "bg-gray-300"
            }`}
          />
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
            <span
              className={`whitespace-nowrap text-xs sm:min-w-[130px] ${
                item.active ? "font-medium text-blue-600" : "text-gray-500"
              }`}
            >
              {item.period}
            </span>
            <span className="text-sm font-medium leading-snug text-gray-800">
              {item.title}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}

// 스택 — 소개 탭의 키워드와 같은 칩 형태. 색은 기술별로 techColors에서 가져온다
function StackPanel() {
  return (
    <div className="flex flex-col gap-3">
      {TECH_STACK.map((group) => (
        <div
          key={group.label}
          className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3"
        >
          <span className="text-sm font-bold text-gray-500 uppercase tracking-wider sm:min-w-[140px] sm:pt-1">
            {group.label}
          </span>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className={`px-3 py-1 rounded-full text-sm font-medium ${getTechColor(item)}`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const PANELS = [IntroPanel, CareerPanel, StackPanel];

const MOBILE_QUERY = "(max-width: 767px)";

export default function AboutMe() {
  const [page, setPage] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  // 탭을 눌러 이동하는 중에는 지나가는 패널로 탭이 깜빡이지 않게 목표 패널을 기억한다
  const targetRef = useRef<number | null>(null);

  // 스와이프(가로 스크롤) 위치 → 가장 가까운 패널을 활성 탭으로
  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const left = scroller.scrollLeft;
    let nearest = 0;
    panelRefs.current.forEach((panel, i) => {
      const best = panelRefs.current[nearest];
      if (panel && best && Math.abs(panel.offsetLeft - left) < Math.abs(best.offsetLeft - left)) {
        nearest = i;
      }
    });
    if (targetRef.current !== null) {
      if (nearest !== targetRef.current) return;
      targetRef.current = null;
    }
    setPage(nearest);
  };

  // 탭 클릭 → 해당 패널로 밀어서 이동
  const goTo = (i: number) => {
    const scroller = scrollerRef.current;
    const panel = panelRefs.current[i];
    if (!scroller || !panel) return;
    targetRef.current = i;
    setPage(i);
    scroller.scrollTo({ left: panel.offsetLeft, behavior: "smooth" });
  };

  // 모바일에서는 보이는 패널 높이에 맞춰 영역 높이를 바꿔, 짧은 탭 아래에 빈 공간이 남지 않게 한다.
  // md 이상에서는 가장 긴 패널 높이를 유지해 탭을 바꿔도 탭 줄 위치가 움직이지 않는다.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const panel = panelRefs.current[page];
    if (!scroller || !panel) return;
    const mq = window.matchMedia(MOBILE_QUERY);
    const sync = () => {
      scroller.style.height = mq.matches ? `${panel.offsetHeight}px` : "";
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(panel);
    mq.addEventListener("change", sync);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, [page]);

  return (
    <div className="animate-fade-in-up flex flex-col md:px-12 pb-12 pt-6 md:pt-12 gap-8 break-keep select-none">
      {/* 탭 — 소개 / 경력 / 스택 */}
      <div
        role="tablist"
        aria-label="About 섹션"
        className="inline-flex self-start gap-1 rounded-full bg-gray-100 p-1"
      >
        {TABS.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={page === i}
            onClick={() => goTo(i)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
              page === i
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 패널 — 가로로 나란히 두고 좌우로 밀어 넘긴다(스크롤 스냅). 스크롤바는 숨긴다. */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex items-start gap-8 overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain transition-[height] duration-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PANELS.map((Panel, i) => (
          <div
            key={i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            role="tabpanel"
            aria-label={TABS[i]}
            aria-hidden={page !== i}
            className="w-full shrink-0 snap-start snap-always"
          >
            <Panel />
          </div>
        ))}
      </div>
    </div>
  );
}
