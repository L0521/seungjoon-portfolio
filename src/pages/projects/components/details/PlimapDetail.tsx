import {
  FaBug,
  FaCheckCircle,
  FaCodeBranch,
  FaDatabase,
  FaExternalLinkAlt,
  FaGithub,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaSyncAlt,
} from "react-icons/fa";
import {
  SiAxios,
  SiGooglemaps,
  SiJest,
  SiPwa,
  SiReact,
  SiReactquery,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

// 앱 화면 이미지는 src/assets/Projects/Plimap/app-*.png 로 추가하면 자동으로 표시됩니다.
const appScreens = Object.entries(
  import.meta.glob<string>("../../../../assets/Projects/Plimap/app-*.png", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

const progressSteps = [
  ["2026.08", "UMC 10기 데모데이(부산)에서 웹 시연"],
  ["2026.09", "교내 학생창업팀 선정"],
  ["진행 중", "React Native 앱으로 리팩토링 (지도 파트 PR 11건 병합)"],
  ["2026.12", "출시 예정"],
];

const appImplementations = [
  ["viewport 기반 핀 조회", "화면 범위에 맞춰 핀과 서버 클러스터를 조회"],
  ["위치 권한과 감시", "앱 수명주기에 맞춰 위치 권한 요청과 위치 감시를 관리"],
  [
    "커스텀 핀 말풍선",
    "핀 말풍선을 직접 구현하고, 화면 밖으로 나간 말풍선은 숨김",
  ],
  ["카드에서 지도로 이동", "내 PLIMAP 카드 → 지도 이동 후 원래 탭으로 복귀"],
  ["설정 · 계정", "마케팅 동의 API 연동, 회원 탈퇴와 로컬 세션 정리"],
  ["출시 전 QA", "지도 QA(MP-10·11·18) 수정 후 재검증"],
];

const contributions = [
  {
    icon: <SiGooglemaps className="text-2xl text-red-500" />,
    title: "지도 기반과 카메라 제어",
    tags: ["Google Maps", "Vector Map", "Geolocation"],
    items: [
      "Google Maps SDK 초기 설정과 커스텀 지도 스타일 적용",
      "Map ID 기반 벡터 지도를 도입해 회전·기울기 등 카메라 기능 활성화",
      "현재 위치 마커, 줌 제어, 부드러운 flyTo 이동을 하나의 탐색 흐름으로 연결",
    ],
  },
  {
    icon: <FaMapMarkerAlt className="text-2xl text-emerald-500" />,
    title: "핀·클러스터 상호작용",
    tags: ["Custom Overlay", "Cluster", "Bottom Sheet"],
    items: [
      "목업 핀에서 실제 지도 핀·클러스터 데이터로 전환",
      "선택 핀 확대, 말풍선 분리, 최대 줌 자동 포커스 등 커스텀 오버레이 구현",
      "핀 선택 → 카메라 이동 → 바텀시트 노출 순서를 제어해 한 번의 탭으로 탐색 연결",
    ],
  },
  {
    icon: <FaDatabase className="text-2xl text-blue-500" />,
    title: "실데이터와 화면 상태 설계",
    tags: ["TanStack Query", "REST API", "UX State"],
    items: [
      "지도 핀과 저장 장소·인기 장소 API를 TanStack Query로 연동",
      "로딩·실패·위치 미확보·빈 결과를 구분하고 재시도 동선 제공",
      "신고·로그아웃·회원 탈퇴 등 설정 화면 API까지 연결하며 서비스 흐름 보완",
    ],
  },
  {
    icon: <FaMobileAlt className="text-2xl text-purple-500" />,
    title: "모바일 웹과 PWA 안정화",
    tags: ["PWA", "iOS", "Safe Area"],
    items: [
      "PWA 설치 환경과 매니페스트·서비스 워커 구성",
      "iOS 동적 viewport와 safe-area를 반영해 바텀시트 위치·높이 보정",
      "OAuth 리다이렉트, 터치 차단, 화면 프리즈 문제 대응",
    ],
  },
];

const troubleshooting = [
  {
    platform: "App",
    title: "로그아웃·탈퇴 직후 이전 세션 요청이 새 계정 상태를 건드리는 문제",
    problem:
      "로그아웃이나 회원 탈퇴 직후 늦게 도착한 응답, 401 재시도, 토큰 재발급이 이미 바뀐 새 계정의 상태를 건드렸습니다.",
    solution:
      "세션 epoch로 요청이 어느 세션에 속하는지 식별하고, 토큰 저장소 작업을 직렬화했습니다. 토큰 재발급 Promise도 세션별로 분리했습니다.",
  },
  {
    platform: "App",
    title: "iOS에서 앱 복귀 후 위치 갱신이 멈추는 문제",
    problem: "iOS에서 앱으로 다시 돌아온 뒤 현재 위치 갱신이 중단됐습니다.",
    solution:
      "권한 요청 콜백과 위치 감시 시작을 분리하고, 전역 skipPermissionRequests 설정을 수정했습니다.",
  },
  {
    platform: "App",
    title: "목록과 지도를 오갈 때 화면이 쌓이는 문제",
    problem:
      "React Navigation 7에서 목록과 지도 화면을 왕복할 때마다 화면이 스택에 계속 쌓였습니다.",
    solution:
      "새 화면을 push하지 않고 기존 MainTabs로 pop한 뒤, 이동을 요청한 탭으로 돌아가도록 했습니다.",
  },
  {
    platform: "App",
    title: "선택 핀의 그림자가 잘리는 문제",
    problem:
      "선택된 핀의 그림자가 네이티브 마커 스냅샷 영역의 경계에서 잘려 보였습니다.",
    solution: "마커 영역을 76×84에서 88×98로 넓히고 anchor를 다시 맞췄습니다.",
  },
  {
    platform: "Web",
    title: "지도 진입 시 React #301 무한 렌더링",
    problem:
      "카메라 애니메이션이 발생시킨 zoom_changed 이벤트가 React zoom 상태를 다시 바꾸며 되먹임 루프가 생겼고, 로딩 중 사용한 fallback 빈 배열도 렌더마다 새 참조를 만들어 React #301 오류를 유발했습니다.",
    solution:
      "flyTo 실행 구간을 isFlyingRef로 표시해 이벤트 반영을 잠시 억제하고, zoom 비교에는 반올림 대신 epsilon을 적용했습니다. 빈 핀 목록은 모듈 상수 EMPTY_MAP_PINS로 고정했고, jsdom 환경에서 실제로 실행해 수정 결과를 검증했습니다.",
  },
  {
    platform: "Web",
    title: "바텀시트를 닫은 뒤 전체 화면 터치가 멈추는 문제",
    problem:
      "바텀시트가 닫힌 뒤에도 body에 pointer-events: none이 남아 지도와 버튼을 포함한 화면 전체가 터치되지 않았습니다. vaul의 modal={false} 설정이 내부 Radix Dialog까지 전달되지 않는 것이 원인이었습니다.",
    solution:
      "MutationObserver로 body 속성 변화를 감지해 pointer-events를 복구했습니다. 실제 open 의도가 있는 동안만 감시하도록 범위를 좁혀 다른 모달과의 충돌도 막았습니다.",
  },
];

const stackGroups = [
  {
    label: "WEB",
    gridClass: "sm:grid-cols-4 lg:grid-cols-7",
    items: [
      [<SiReact key="react" className="text-3xl text-cyan-500" />, "React"],
      [
        <SiTypescript key="ts" className="text-3xl text-blue-600" />,
        "TypeScript",
      ],
      [
        <SiGooglemaps key="maps" className="text-3xl text-red-500" />,
        "Google Maps",
      ],
      [
        <SiReactquery key="query" className="text-3xl text-red-500" />,
        "TanStack Query",
      ],
      [
        <SiTailwindcss key="tailwind" className="text-3xl text-cyan-500" />,
        "Tailwind CSS",
      ],
      [<SiVite key="vite" className="text-3xl text-purple-500" />, "Vite"],
      [<SiPwa key="pwa" className="text-3xl text-purple-600" />, "PWA"],
    ],
  },
  {
    label: "APP",
    gridClass: "sm:grid-cols-3 lg:grid-cols-5",
    items: [
      [
        <SiReact key="rn" className="text-3xl text-sky-500" />,
        "React Native (CLI)",
      ],
      [
        <SiTypescript key="ts" className="text-3xl text-blue-600" />,
        "TypeScript",
      ],
      [
        <FaMobileAlt key="nav" className="text-3xl text-indigo-500" />,
        "React Navigation 7",
      ],
      [
        <SiGooglemaps key="maps" className="text-3xl text-red-500" />,
        "react-native-maps",
      ],
      [
        <SiReactquery key="query" className="text-3xl text-red-500" />,
        "TanStack Query",
      ],
      [<SiAxios key="axios" className="text-3xl text-indigo-600" />, "Axios"],
      [
        <FaDatabase key="storage" className="text-3xl text-gray-500" />,
        "AsyncStorage",
      ],
      [
        <SiTailwindcss key="nativewind" className="text-3xl text-cyan-500" />,
        "NativeWind",
      ],
      [<SiJest key="jest" className="text-3xl text-red-700" />, "Jest"],
    ],
  },
];

const flowSteps = [
  ["01", "위치 확인", "현재 위치와 지도 줌을 기준으로 탐색 범위를 정합니다."],
  ["02", "핀 조회", "화면 범위에 맞는 핀 또는 클러스터 데이터를 요청합니다."],
  ["03", "핀 선택", "선택한 핀을 강조하고 카메라를 자연스럽게 이동합니다."],
  [
    "04",
    "정보 탐색",
    "이동이 끝나면 바텀시트에서 음악·장소 정보를 확인합니다.",
  ],
];

const screenPreviews = [
  {
    src: "https://raw.githubusercontent.com/UMC10th-PLIMAP/plimap-web/4ca974b05a83d1a639fd6dfac8e79db62230a8e8/src/assets/images/onboarding/tutorial-1.webp",
    title: "지도 기반 음악 탐색",
    description: "음악 핀과 클러스터를 한눈에 확인하는 메인 지도",
  },
  {
    src: "https://raw.githubusercontent.com/UMC10th-PLIMAP/plimap-web/4ca974b05a83d1a639fd6dfac8e79db62230a8e8/src/assets/images/onboarding/tutorial-2.webp",
    title: "핀 선택과 장소 정보",
    description: "카메라 포커스 이후 바텀시트로 이어지는 탐색 흐름",
  },
  {
    src: "https://raw.githubusercontent.com/UMC10th-PLIMAP/plimap-web/4ca974b05a83d1a639fd6dfac8e79db62230a8e8/src/assets/images/onboarding/tutorial-3.webp",
    title: "음악 핀 등록",
    description: "장소와 음악, 구간, 감정 태그를 조합하는 등록 화면",
  },
];

const plimapLogo =
  "https://raw.githubusercontent.com/UMC10th-PLIMAP/plimap-web/4ca974b05a83d1a639fd6dfac8e79db62230a8e8/src/assets/logo/plimap-logo.svg";

export default function PlimapDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-bold text-gray-900">PLIMAP</h2>
          <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">
            Frontend · Map (Web → App)
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.06 ~</p>
        </div>
      </div>

      <div className="flex flex-col gap-14 break-keep leading-relaxed text-gray-700">
        <section>
          <h3 className="mb-6 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            📌 프로젝트 개요
          </h3>
          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              <p className="text-lg">
                <strong>PLIMAP</strong>은 장소에 곡을 핀으로 남기고, 지도에서
                다른 사람이 남긴 곡을 발견하는 위치 기반 음악 서비스입니다. 팀
                프로젝트에서 <strong>지도 파트 프론트엔드</strong>를 맡아 웹에서
                앱까지 이어서 개발하고 있으며, 설정·계정 기능과 출시 전 QA도
                함께 담당하고 있습니다.
              </p>
              <p>
                웹에서는 Google Maps SDK 세팅과 목업 핀 구현에서 시작해 실제
                지도 API, 핀 클러스터, 저장·인기 장소까지 연결했습니다. 현재는
                같은 지도 경험을 React Native 앱으로 옮기고 있습니다.
              </p>
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                <p className="mb-3 font-bold text-blue-900">현재 진행 상황</p>
                <ol className="space-y-2 text-sm text-blue-800">
                  {progressSteps.map(([date, label]) => (
                    <li key={label} className="flex gap-3">
                      <span className="w-14 shrink-0 font-bold text-blue-600">
                        {date}
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex min-h-40 items-center justify-center rounded-2xl border border-[#242429] bg-[#0c0d0f] px-8 py-10">
              <img
                src={plimapLogo}
                alt="PLIMAP Main Logo"
                className="h-auto w-64 max-w-full object-contain"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-lime-400 pl-3 text-xl font-bold text-gray-900">
            📱 주요 서비스 화면
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {screenPreviews.map(({ src, title, description }) => (
              <figure
                key={title}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex h-80 items-start justify-center overflow-hidden bg-[#08090b] px-3 pt-5 sm:h-96 md:h-80 lg:h-96">
                  <img
                    src={src}
                    alt={`PLIMAP ${title} 화면`}
                    className="h-full w-full object-contain object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-bold text-gray-900">{title}</p>
                  <p className="mt-1 text-sm text-gray-500">{description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-right text-xs text-gray-400">
            PLIMAP 공식 온보딩 화면
          </p>
          {appScreens.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {appScreens.map((src, index) => (
                <div
                  key={src}
                  className="flex h-80 items-start justify-center overflow-hidden rounded-2xl border border-gray-200 bg-[#08090b] px-2 pt-3 shadow-sm"
                >
                  <img
                    src={src}
                    alt={`PLIMAP 앱 화면 ${index + 1}`}
                    className="h-full w-full object-contain object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-yellow-500 pl-3 text-xl font-bold text-gray-900">
            💡 담당 영역 및 주요 기여 (Web)
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {contributions.map(({ icon, title, tags, items }) => (
              <article
                key={title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yellow-300 hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                    {icon}
                  </span>
                  <h4 className="text-lg font-bold text-gray-900">{title}</h4>
                </div>
                <div className="mb-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-gray-100 px-2 py-1 text-[11px] font-bold text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ul className="space-y-2.5 text-sm text-gray-600">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <FaCheckCircle className="mt-1 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-sky-500 pl-3 text-xl font-bold text-gray-900">
            📲 앱 전환 주요 구현 (React Native)
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {appImplementations.map(([title, description]) => (
              <div
                key={title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <h4 className="flex items-center gap-2 font-bold text-gray-900">
                  <FaMobileAlt className="shrink-0 text-sky-500" />
                  {title}
                </h4>
                <p className="mt-2 text-sm text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-emerald-500 pl-3 text-xl font-bold text-gray-900">
            🧭 핵심 사용자 흐름
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            {flowSteps.map(([step, title, description], index) => (
              <div
                key={step}
                className="relative rounded-xl border border-emerald-100 bg-emerald-50/50 p-5"
              >
                <span className="text-xs font-black tracking-widest text-emerald-600">
                  STEP {step}
                </span>
                <h4 className="mt-2 font-bold text-gray-900">{title}</h4>
                <p className="mt-2 text-sm text-gray-600">{description}</p>
                {index < flowSteps.length - 1 && (
                  <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-emerald-400 md:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-purple-500 pl-3 text-xl font-bold text-gray-900">
            🛠 기술 선택과 활용
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiGooglemaps className="text-3xl text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Google Maps Platform
                  </h4>
                  <p className="text-xs font-bold text-gray-400">MAP ENGINE</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                OverlayView로 서비스 고유 핀 UI를 만들고, 벡터 Map ID와 카메라
                제어 API를 활용해 확대·회전·포커스 이동을 구현했습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiReactquery className="text-3xl text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">TanStack Query</h4>
                  <p className="text-xs font-bold text-gray-400">
                    SERVER STATE
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                지도 범위와 사용자 위치에 따라 달라지는 서버 데이터를 캐시하고,
                로딩·에러·재시도 상태를 UI에 명시적으로 연결했습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiReact className="text-3xl text-cyan-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    React + TypeScript
                  </h4>
                  <p className="text-xs font-bold text-gray-400">
                    UI ARCHITECTURE
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                지도 인스턴스처럼 명령형인 객체와 React 상태의 경계를 ref와 전용
                훅으로 분리해 이벤트 되먹임과 불필요한 렌더를 줄였습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiPwa className="text-3xl text-purple-600" />
                <div>
                  <h4 className="font-bold text-gray-900">PWA + Mobile Web</h4>
                  <p className="text-xs font-bold text-gray-400">
                    APP-LIKE EXPERIENCE
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                홈 화면 설치와 캐시를 지원하면서도 OAuth 경로를 보호하고, iOS
                safe-area와 동적 viewport에 대응해 앱에 가까운 경험을
                만들었습니다.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-cyan-500 pl-3 text-xl font-bold text-gray-900">
            🧩 지도 구조 리팩터링
          </h3>
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-inner">
            <div className="border-b border-slate-800 px-6 py-4">
              <p className="font-mono text-xs font-bold tracking-widest text-cyan-300">
                MAP FEATURE ARCHITECTURE
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-5">
                <p className="mb-3 text-xs font-bold text-red-300">BEFORE</p>
                <p className="font-mono text-sm font-bold text-white">
                  MapViewer
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  지도 생성, 위치, 핀, 카메라 이벤트가 한 컴포넌트에 모여 변경
                  영향과 디버깅 범위가 커진 구조
                </p>
              </div>
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                <p className="mb-3 text-xs font-bold text-cyan-300">AFTER</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {[
                    ["useGoogleMap", "지도 생성·카메라 이동"],
                    ["useCurrentLocationMarker", "현재 위치·재중심"],
                    ["usePlaceMarkers", "장소 검색 마커"],
                    ["useMapPinOverlays", "핀 선택·오버레이"],
                  ].map(([name, description]) => (
                    <div key={name} className="rounded-lg bg-white/5 p-3">
                      <p className="font-mono text-xs font-bold text-white">
                        {name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="px-6 pb-6 text-sm text-slate-400">
              역할별 훅으로 분리하되 새로운 추상 계층을 늘리기보다, 지도
              인스턴스와 이벤트의 소유권을 명확히 하는 데 집중했습니다.
            </p>
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-orange-500 pl-3 text-xl font-bold text-gray-900">
            📦 주요 기술 스택
          </h3>
          <div className="flex flex-col gap-6">
            {stackGroups.map(({ label, items, gridClass }) => (
              <div key={label}>
                <p className="mb-3 text-xs font-bold tracking-widest text-gray-400">
                  {label}
                </p>
                <div className={`grid grid-cols-2 gap-3 ${gridClass}`}>
                  {items.map(([icon, name]) => (
                    <div
                      key={String(name)}
                      className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm"
                    >
                      {icon}
                      <span className="text-xs font-bold text-gray-700">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-6 flex items-center border-l-4 border-red-500 pl-3 text-xl font-bold text-gray-900">
            🔥 트러블 슈팅 (Troubleshooting)
          </h3>
          <div className="flex flex-col gap-6">
            {troubleshooting.map(
              ({ platform, title, problem, solution }, index) => (
                <article
                  key={title}
                  className="rounded-xl border border-gray-100 bg-gray-50/50 p-6 transition-colors hover:border-red-200"
                >
                  <div className="mb-3 flex items-start gap-2">
                    <span className="shrink-0 rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                      Issue {index + 1}
                    </span>
                    <span
                      className={`shrink-0 rounded px-2 py-1 text-xs font-bold ${
                        platform === "App"
                          ? "bg-sky-100 text-sky-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {platform}
                    </span>
                    <h4 className="font-bold text-gray-900">{title}</h4>
                  </div>
                  <div className="space-y-3 text-sm md:text-base">
                    <p className="text-gray-600">
                      <span className="mr-2 rounded bg-red-50 font-bold text-red-500">
                        Problem
                      </span>
                      {problem}
                    </p>
                    <div className="rounded-lg border-l-4 border-blue-500 bg-white p-3 text-gray-700">
                      <span className="mr-2 rounded bg-blue-50 font-bold text-blue-600">
                        Solution
                      </span>
                      {solution}
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-indigo-500 pl-3 text-xl font-bold text-gray-900">
            🤝 협업과 운영 관점
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              [
                <FaCodeBranch key="branch" className="text-indigo-500" />,
                "충돌을 기능 단위로 검증",
                "병렬 작업에서 생긴 지도·API 충돌을 단순 채택하지 않고 양쪽 구현을 비교해 중복 로직과 회귀를 함께 정리했습니다.",
              ],
              [
                <FaSyncAlt key="sync" className="text-blue-500" />,
                "공통 흐름 재사용",
                "현재 위치 재중심에도 검증된 flyTo를 재사용하고, 공통 BottomSheet의 동작 변경은 opt-in 옵션으로 제한했습니다.",
              ],
              [
                <FaBug key="bug" className="text-orange-500" />,
                "운영 환경까지 원인 추적",
                "코드뿐 아니라 브라우저 이벤트, 서비스 워커, CI 환경 변수까지 확인해 재현 조건과 책임 경계를 좁혔습니다.",
              ],
            ].map(([icon, title, description]) => (
              <article
                key={String(title)}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-2 text-lg">
                  {icon}
                  <h4 className="text-base font-bold text-gray-900">{title}</h4>
                </div>
                <p className="text-sm text-gray-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-6 flex items-center border-l-4 border-purple-500 pl-3 text-xl font-bold text-gray-900">
            🚀 Growth Point
          </h3>
          <div className="rounded-xl border border-purple-100 bg-purple-50 p-6">
            <ul className="space-y-4 text-sm text-purple-950">
              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                <span>
                  지도 SDK의 명령형 이벤트와 React의 선언형 상태가 만나는 지점을
                  이해하고, ref·콜백·상태 동기화의 책임을 나누는 경험을
                  쌓았습니다.
                </span>
              </li>
              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                <span>
                  기능 구현을 넘어 로딩·실패·빈 결과와 모바일 safe-area, 터치
                  동작까지 점검하며 실제 사용 환경의 완성도를 높였습니다.
                </span>
              </li>
              <li className="flex gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-purple-500" />
                <span>
                  증상을 임시로 가리는 대신 브라우저 이벤트, 라이브러리 내부
                  동작, 배포 설정까지 추적해 재발 방지 지점을 찾는 디버깅 방식을
                  익혔습니다.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="https://github.com/UMC10th-PLIMAP/plimap-web"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-gray-700"
          >
            <FaGithub className="text-xl" /> GitHub (Web)
            <FaExternalLinkAlt className="text-xs opacity-50" />
          </a>
          <a
            href="https://plimap.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-blue-700"
          >
            웹 데모
            <FaExternalLinkAlt className="text-xs opacity-70" />
          </a>
        </div>
        <p className="-mt-1 text-center text-xs text-gray-400">
          GitHub는 웹 저장소이며, 앱 저장소는 비공개입니다.
        </p>
      </div>
    </div>
  );
}
