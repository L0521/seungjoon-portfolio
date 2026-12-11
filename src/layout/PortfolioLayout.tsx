import {
  matchPath,
  Outlet,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { Suspense, useLayoutEffect, useRef } from "react";
import Nav from "./Nav";
import Contact from "./Contact";
import profileImg from "../assets/profile.webp";

export default function PortfolioLayout() {
  const { pathname, key, state } = useLocation();
  const navigationType = useNavigationType();
  const scrollRef = useRef<HTMLDivElement>(null);
  const historyPositions = useRef(new Map<string, number>());

  const listPath =
    matchPath("/projects", pathname)?.pattern.path ??
    matchPath("/activities", pathname)?.pattern.path;
  const listEntryKey = listPath ? key : undefined;
  const returnEntryKey = typeof state?.listEntryKey === "string" ? state.listEntryKey : undefined;
  const restoreEntryKey = listPath
    ? navigationType === "POP" ? key : returnEntryKey
    : undefined;

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const top = restoreEntryKey ? historyPositions.current.get(restoreEntryKey) ?? 0 : 0;

    // 데스크톱은 본문, 모바일은 창 전체가 스크롤된다.
    container.scrollTo({ top, behavior: "instant" });
    window.scrollTo({ top, behavior: "instant" });

    if (!listEntryKey) return;

    const rememberPosition = () => {
      const position = container.scrollTop || window.scrollY;
      historyPositions.current.set(listEntryKey, position);
    };
    rememberPosition();
    container.addEventListener("scroll", rememberPosition, { passive: true });
    window.addEventListener("scroll", rememberPosition, { passive: true });
    return () => {
      container.removeEventListener("scroll", rememberPosition);
      window.removeEventListener("scroll", rememberPosition);
    };
  }, [pathname, listEntryKey, restoreEntryKey]);

  return (
    // 모바일은 흰 본문이 화면 끝까지 차고, md 이상에서만 회색 배경 위에 카드로 띄운다
    <div className="flex justify-center items-stretch md:items-center min-h-screen bg-white md:bg-[#f3f4f6] md:px-4 md:h-screen md:overflow-hidden">
      <div className="flex flex-col-reverse md:flex-row w-full max-w-6xl md:h-[85vh] bg-white md:rounded-3xl md:shadow-2xl md:overflow-hidden md:border md:border-gray-100">
        {/* --- 왼쪽 영역 사이드바 ---
            창 높이가 낮으면 사진이 먼저 줄어들어 메뉴와 연락처가 잘리지 않는다.
            그래도 모자랄 만큼 낮은 창에서는 사이드바 안에서 스크롤된다. */}
        <div className="w-full md:w-[340px] shrink-0 flex flex-col p-6 md:p-10 bg-gray-50 h-auto md:h-full hidden md:flex md:overflow-y-auto border-r border-gray-100">
          <div className="relative w-full aspect-[3/4] min-h-40 shrink bg-gray-300 rounded-2xl overflow-hidden shadow-sm border border-gray-200 mb-6 md:mb-8 select-none animate-fade-in">
            <img
              src={profileImg}
              alt="Profile"
              className="w-full h-full object-cover"
              fetchPriority="high"
              decoding="sync"
            />
            <div className="absolute inset-0 bg-black/25 pointer-events-none" aria-hidden="true" />
          </div>
          <div className="hidden md:flex shrink-0 flex-col pt-2 pb-6">
            <Nav />
          </div>

          {/* mt-auto: 남는 높이는 메뉴와 연락처 사이로 보낸다 */}
          <div className="mt-auto shrink-0 pt-6 border-t border-gray-200 border-dashed">
            <h3 className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest text-center select-none">
              Contact
            </h3>
            <Contact />
          </div>
        </div>

        {/* --- 오른쪽 영역 본문 --- */}
        <div
          ref={scrollRef}
          className="flex-1 h-full md:overflow-y-auto bg-white scroll-smooth custom-scrollbar"
        >
          <div className="max-w-[760px] mx-auto min-h-full flex flex-col">
            {/* 1. 모바일 네비게이션 바 */}
            <div className="flex md:hidden justify-center origin-bottom w-full px-6 pt-10 pb-4 mb-4 border-b border-gray-100">
              <Nav />
            </div>

            {/* 2. 메인 콘텐츠 영역 */}
            <div className="flex-1 flex flex-col">
              <Suspense
                fallback={
                  <div className="flex flex-1 items-center justify-center py-20">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                }
              >
                <Outlet />
              </Suspense>
            </div>

            {/* 3. 모바일 공용 하단 레이아웃 */}
            <div className="flex md:hidden flex-col bg-gray-50 border-t border-gray-100 mt-auto rounded-t-3xl border-gray-200">
              <div className="flex items-center justify-between gap-6 px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                    <img
                      src={profileImg}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/20 pointer-events-none" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 leading-tight">
                      SeungJoon Lee
                    </h4>
                    <p className="text-[11px] text-gray-500">Developer</p>
                  </div>
                </div>
                <div className="flex-1 max-w-[280px]">
                  <Contact isCompact={true} hideCopyright={true} />
                </div>
              </div>
              <div className="pb-6 text-center select-none border-t border-gray-100 pt-2 bg-gray-50/50">
                <p className="text-[10px] text-gray-400 font-medium tracking-tight">
                  © 2026. SeungJoon Lee. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
