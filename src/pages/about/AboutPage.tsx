import { useEffect, useRef, useState } from "react";
import TechChip from "../../components/TechChip";
import { CAREERS, TECH_STACK } from "../../data/about.data";

const TABS = ["Intro", "Career", "Stack"];
// 탭 한 칸의 폭(px). 버튼의 w-[76px]과 같은 값이어야 한다
const SEG = 76;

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
                  className={`px-3 py-1 rounded-full text-sm font-medium ${chipClass ?? "bg-gray-100 text-gray-700"}`}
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
    <div className="flex flex-col gap-6">
      <section aria-labelledby="about-certifications" className="border-b border-gray-200 pb-5">
        <h2 id="about-certifications" className="text-sm font-bold text-gray-600">
          자격증
        </h2>
        <p className="mt-2 font-semibold text-gray-900">SQL 개발자 (SQLD)</p>
        <p className="mt-0.5 text-sm text-gray-600">
          한국데이터산업진흥원 · <time dateTime="2026-12-04">2026.12.04</time> 취득
        </p>
      </section>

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
    </div>
  );
}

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
              <TechChip key={item} name={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const PANELS = [IntroPanel, CareerPanel, StackPanel];

const MOBILE_QUERY = "(max-width: 767px)";
const clamp = (n: number) => Math.min(Math.max(n, 0), TABS.length - 1);

export default function AboutMe() {
  const [page, setPage] = useState(0);
  // 탭 바를 끄는 동안 손가락 아래에 있는 칸 (글자 색만 미리 바꾼다)
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  // 모바일에서 탭 바가 화면 위에 붙어 떠 있는 상태인지
  const [stuck, setStuck] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tablistRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const posRef = useRef(0);
  // 탭으로 이동하는 중에는 지나가는 패널로 탭이 깜빡이지 않게 목표 패널을 기억한다
  const targetRef = useRef<number | null>(null);
  const dragRef = useRef<{ startX: number; startPos: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  // 흰 알약(선택 표시)을 pos(0~2, 소수 가능) 위치로 옮긴다
  const moveThumb = (pos: number, animate: boolean) => {
    posRef.current = pos;
    const thumb = thumbRef.current;
    if (!thumb) return;
    thumb.style.transition = animate ? "transform 300ms ease" : "none";
    thumb.style.transform = `translateX(${pos * SEG}px)`;
  };

  // 본문을 좌우로 밀면 알약이 손가락을 따라 움직이고, 가장 가까운 패널이 활성 탭이 된다
  const handleScroll = () => {
    const scroller = scrollerRef.current;
    const [first, second] = panelRefs.current;
    if (!scroller || !first || !second) return;
    const stride = second.offsetLeft - first.offsetLeft;
    const left = scroller.scrollLeft;

    if (targetRef.current !== null) {
      const target = panelRefs.current[targetRef.current];
      if (target && Math.abs(target.offsetLeft - left) > 1) return;
      targetRef.current = null;
    }
    const pos = clamp(left / stride);
    moveThumb(pos, false);
    setPage(Math.round(pos));
  };

  // 탭 클릭·탭 바 스와이프·방향키 → 해당 패널로 이동
  const goTo = (i: number) => {
    const scroller = scrollerRef.current;
    const panel = panelRefs.current[i];
    if (!scroller || !panel) return;
    targetRef.current = i;
    setPage(i);
    moveThumb(i, true);
    scroller.scrollTo({ left: panel.offsetLeft, behavior: "smooth" });

    // 모바일에서 탭 바가 떠 있는(아래로 내려 읽던) 상태라면 새 패널의 첫 줄부터 보이게 올린다
    if (stuck && window.matchMedia(MOBILE_QUERY).matches) {
      const top = scroller.getBoundingClientRect().top + window.scrollY - 72;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // --- 탭 바 스와이프 ---
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false;
    dragRef.current = { startX: e.clientX, startPos: posRef.current, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return; // 살짝 흔들린 건 탭(클릭)으로 본다
      drag.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const pos = clamp(drag.startPos + dx / SEG);
    moveThumb(pos, false);
    setDragIndex(Math.round(pos));
  };
  const onPointerEnd = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    suppressClickRef.current = true; // 끌기가 끝난 뒤 따라오는 클릭은 무시
    setDragIndex(null);
    goTo(Math.round(posRef.current));
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = clamp(page + (e.key === "ArrowRight" ? 1 : -1));
    goTo(next);
    tablistRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  // 화면 폭이 바뀌면(폰 회전, 창 크기 조절) 패널 폭도 바뀌어 위치가 어긋나므로 보고 있던 패널에 다시 맞춘다
  // (posRef는 알약 위치라 항상 보고 있던/가려던 패널 번호를 담고 있다)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    let lastWidth = scroller.clientWidth;
    const ro = new ResizeObserver(() => {
      if (scroller.clientWidth === lastWidth) return;
      lastWidth = scroller.clientWidth;
      const index = Math.round(posRef.current);
      const panel = panelRefs.current[index];
      const thumb = thumbRef.current;
      if (!panel) return;
      targetRef.current = null;
      scroller.scrollTo({ left: panel.offsetLeft, behavior: "instant" });
      if (thumb) {
        thumb.style.transition = "none";
        thumb.style.transform = `translateX(${index * SEG}px)`;
      }
    });
    ro.observe(scroller);
    return () => ro.disconnect();
  }, []);

  // 탭 바가 화면 위(top-3)에 붙으면 그림자를 켜서 떠 있는 내비게이션처럼 보이게 한다
  useEffect(() => {
    const el = tablistRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setStuck(entry.intersectionRatio < 1),
      { rootMargin: "-13px 0px 0px 0px", threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
      {/* 탭 — Intro / Career / Stack
          흰 알약을 손가락으로 끌어 옮길 수 있다. 모바일에서는 스크롤해도 화면 위에 떠 있다. */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label="About 섹션"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
        className={`relative z-20 inline-flex self-center md:self-start rounded-full p-1 touch-pan-y transition-[background-color,box-shadow] duration-300 max-md:sticky max-md:top-3 ${
          stuck
            ? "max-md:bg-white/95 max-md:shadow-lg max-md:ring-1 max-md:ring-black/5 max-md:backdrop-blur-md md:bg-gray-100"
            : "bg-gray-100"
        }`}
      >
        <span
          ref={thumbRef}
          aria-hidden="true"
          className={`absolute left-1 top-1 bottom-1 w-[76px] rounded-full shadow-sm ${
            stuck ? "max-md:bg-gray-100 md:bg-white" : "bg-white"
          }`}
        />
        {TABS.map((label, i) => {
          const current = (dragIndex ?? page) === i;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={page === i}
              tabIndex={page === i ? 0 : -1}
              onClick={() => {
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                goTo(i);
              }}
              className={`relative w-[76px] py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
                current ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* 패널 — 가로로 나란히 두고 좌우로 밀어 넘긴다(스크롤 스냅). 스크롤바는 숨긴다. */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="relative flex items-start gap-8 overflow-x-auto overflow-y-hidden snap-x snap-mandatory overscroll-x-contain transition-[height] duration-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
