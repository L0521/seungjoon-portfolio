import {
  FaBug,
  FaCheckCircle,
  FaCodeBranch,
  FaDatabase,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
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
import plimapLogo from "../../../../assets/Projects/Plimap/logo-white.svg";
import onboarding1 from "../../../../assets/Projects/Plimap/onboarding-1.webp";
import onboarding2 from "../../../../assets/Projects/Plimap/onboarding-2.webp";
import onboarding3 from "../../../../assets/Projects/Plimap/onboarding-3.webp";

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
  [
    "지도 핀 조회",
    "지도에 보이는 범위를 기준으로 서버에서 핀과 클러스터를 불러왔습니다.",
  ],
  [
    "위치 권한과 갱신",
    "앱이 다시 열렸을 때 위치 갱신이 이어지도록 권한 요청과 위치 감시를 관리했습니다.",
  ],
  [
    "핀 말풍선",
    "커스텀 말풍선을 구현하고, 선택한 핀이 화면 밖으로 나가면 말풍선을 숨겼습니다.",
  ],
  [
    "카드에서 지도로 이동",
    "내 PLIMAP 카드에서 해당 핀으로 이동하고, 뒤로 가면 원래 탭으로 돌아오게 했습니다.",
  ],
  [
    "설정과 계정",
    "마케팅 동의 API를 연동하고, 회원 탈퇴 시 기기에 저장된 세션을 정리하도록 구현했습니다.",
  ],
  [
    "출시 전 QA",
    "지도 QA에서 확인한 이슈(MP-10·11·18)를 수정하고 다시 확인했습니다.",
  ],
];

const contributions = [
  {
    icon: <SiGooglemaps className="text-2xl text-red-500" />,
    title: "지도 초기 설정과 카메라 이동",
    tags: ["Google Maps", "Vector Map", "Geolocation"],
    items: [
      "Google Maps SDK 초기 설정과 커스텀 지도 스타일 적용",
      "Map ID 기반 벡터 지도를 도입해 회전·기울기 등 카메라 기능 활성화",
      "현재 위치 마커와 줌 버튼을 만들고, 선택한 위치로 이동하는 flyTo 구현",
    ],
  },
  {
    icon: <FaMapMarkerAlt className="text-2xl text-emerald-500" />,
    title: "핀·클러스터 상호작용",
    tags: ["Custom Overlay", "Cluster", "Bottom Sheet"],
    items: [
      "목업 핀에서 실제 지도 핀·클러스터 데이터로 전환",
      "선택한 핀을 확대하고 말풍선을 별도 오버레이로 표시",
      "핀을 누르면 지도가 최대 줌으로 이동하고, 이동이 끝난 뒤 상세 바텀시트 열기",
    ],
  },
  {
    icon: <FaDatabase className="text-2xl text-blue-500" />,
    title: "지도 API 연동과 화면 상태",
    tags: ["TanStack Query", "REST API", "UX State"],
    items: [
      "지도 핀과 저장 장소·인기 장소 API를 TanStack Query로 연동",
      "로딩 중, 요청 실패, 위치 미확인, 검색 결과 없음에 맞는 안내와 재시도 추가",
      "신고·로그아웃·회원 탈퇴 API 연동",
    ],
  },
  {
    icon: <FaMobileAlt className="text-2xl text-purple-500" />,
    title: "모바일 웹과 PWA",
    tags: ["PWA", "iOS", "Safe Area"],
    items: [
      "PWA 설치 환경과 매니페스트·서비스 워커 구성",
      "iOS 동적 viewport와 safe-area를 반영해 바텀시트 위치·높이 보정",
      "OAuth 리다이렉트 문제와 모바일 터치·화면 멈춤 문제 수정",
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

const screenPreviews = [
  {
    src: onboarding1,
    title: "주변 음악 찾기",
    description: "지도에서 주변 음악 핀을 볼 수 있습니다.",
  },
  {
    src: onboarding2,
    title: "핀 상세",
    description: "핀을 누르면 음악과 장소 정보가 열립니다.",
  },
  {
    src: onboarding3,
    title: "음악 핀 등록",
    description: "장소와 곡을 고르고 재생 구간과 감정 태그를 붙입니다.",
  },
];

export default function PlimapDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-bold text-gray-900">PLIMAP</h2>
          <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">
            프론트엔드 · 웹·앱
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
            프로젝트 개요
          </h3>
          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              <p className="text-lg">
                PLIMAP에서는 장소에 어울리는 곡을 지도에 핀으로 남기고, 주변
                핀에서 다른 사람이 고른 곡을 찾아볼 수 있습니다.
              </p>
              <p>
                <strong>웹과 앱의 지도 화면을 맡았습니다.</strong> 웹에서는
                Google Maps를 붙이고 임시 핀을 실제 API 데이터로 바꿨습니다.
                핀을 누르면 지도 이동이 끝난 뒤 음악과 장소 정보가 열리도록
                했고, 저장·인기 장소도 연결했습니다. 지금은 지도 기능을 React
                Native 앱에 옮기면서 설정·계정 연동과 출시 전 QA도 담당하고
                있습니다.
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
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            주요 서비스 화면
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {screenPreviews.map(({ src, title, description }) => (
              <figure
                key={title}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                {/* 한 줄 배치(모바일)는 높이를 고정하고, 3열 배치(md 이상)는 이미지 비율대로
                    높이를 잡아 박스 아래에 빈 영역이 남지 않게 한다 */}
                <div className="flex h-80 items-start justify-center overflow-hidden bg-[#08090b] px-3 pt-5 sm:h-96 md:h-auto">
                  <img
                    src={src}
                    alt={`PLIMAP ${title} 화면`}
                    width={1206}
                    height={1641}
                    className="h-full w-full object-contain object-top md:h-auto"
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
          <p className="mt-3 text-right text-xs text-gray-600">
            PLIMAP 웹 온보딩 이미지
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
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            웹에서 맡은 기능
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {contributions.map(({ icon, title, tags, items }) => (
              <article
                key={title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-blue-400"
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
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            React Native 앱에서 맡은 기능
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {appImplementations.map(([title, description]) => (
              <div
                key={title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-400"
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
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            기술 선택과 활용
          </h3>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiGooglemaps className="text-3xl text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Google Maps Platform
                  </h4>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                기본 핀으로 구현하기 어려운 확대와 말풍선 표시에는 OverlayView를
                썼습니다. 지도 회전과 기울기 조절에는 벡터 Map ID를
                사용했습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiReactquery className="text-3xl text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">TanStack Query</h4>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                지도 범위와 사용자 위치를 기준으로 조회 결과를 캐시했습니다.
                응답을 기다릴 때와 요청에 실패했을 때 표시하는 화면을
                구분했습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiReact className="text-3xl text-cyan-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    React + TypeScript
                  </h4>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                지도 인스턴스는 ref로 관리하고, UI에 필요한 상태는 훅으로
                분리했습니다. 지도 이벤트가 React 상태를 반복해서 바꾸는 문제는
                아래 트러블슈팅에 정리했습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <SiPwa className="text-3xl text-purple-600" />
                <div>
                  <h4 className="font-bold text-gray-900">PWA + Mobile Web</h4>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                웹을 홈 화면에 설치할 수 있도록 매니페스트와 서비스 워커를
                구성했습니다. iOS에서는 브라우저 주소창 높이와 화면 하단 여백에
                맞춰 바텀시트 위치를 조정했습니다.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            지도 구조 리팩터링
          </h3>
          <p className="mb-4">
            처음에는 <code>MapViewer</code> 하나에서 지도를 만들고, 위치를
            갱신하고, 핀과 카메라 이벤트까지 처리했습니다. 지도 동작을 수정할 때
            함께 확인해야 하는 코드가 많아져 아래처럼 훅을 나눴습니다.
          </p>
          <dl className="divide-y divide-gray-200 rounded-xl border border-gray-200 px-4 sm:px-5">
            {[
              ["useGoogleMap", "지도 생성과 카메라 이동"],
              ["useCurrentLocationMarker", "현재 위치 마커와 재중심"],
              ["usePlaceMarkers", "검색 장소 마커"],
              ["useMapPinOverlays", "음악 핀 선택과 오버레이"],
            ].map(([name, description]) => (
              <div
                key={name}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
              >
                <dt className="font-mono text-sm font-semibold wrap-anywhere text-gray-900">
                  {name}
                </dt>
                <dd className="text-sm text-gray-600">{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            주요 기술 스택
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
          <h3 className="mb-6 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            트러블 슈팅 (Troubleshooting)
          </h3>
          <div className="flex flex-col gap-6">
            {troubleshooting.map(
              ({ platform, title, problem, solution }, index) => (
                <article
                  key={title}
                  className="rounded-xl border border-gray-100 bg-gray-50/50 p-6 transition-all hover:border-red-200"
                >
                  <header className="mb-3 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                    <span className="col-start-1 row-start-1 justify-self-start rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                      Issue {index + 1}
                    </span>
                    <h4 className="col-span-2 row-start-2 font-bold text-gray-900 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                      {title}
                    </h4>
                    <span className="col-start-2 row-start-1 flex items-center gap-1.5 justify-self-end py-1 text-xs font-medium text-gray-600 sm:col-start-3">
                      {platform === "App" ? (
                        <FaMobileAlt aria-hidden="true" />
                      ) : (
                        <FaGlobe aria-hidden="true" />
                      )}
                      {platform}
                    </span>
                  </header>
                  <div className="space-y-3 text-sm md:text-base">
                    <p className="text-gray-600">
                      <span className="mr-2 rounded bg-red-50 font-bold text-red-500">
                        Problem
                      </span>
                      {problem}
                    </p>
                    <div className="rounded-lg border-l-4 border-blue-500 bg-gray-50 p-3">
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
          <h3 className="mb-7 flex items-center border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
            팀 작업에서 맡은 일
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              [
                <FaCodeBranch key="branch" className="text-indigo-500" />,
                "지도·API 변경 병합",
                "병렬 작업에서 지도와 API 변경이 충돌했을 때 두 브랜치의 동작을 비교하고 중복 로직을 정리했습니다. 병합한 뒤 기존 기능이 동작하는지도 확인했습니다.",
              ],
              [
                <FaSyncAlt key="sync" className="text-blue-500" />,
                "공통 컴포넌트 수정",
                "현재 위치로 돌아가는 버튼에도 기존 flyTo를 사용했습니다. 바텀시트 동작은 필요한 화면에서만 바꿀 수 있도록 옵션을 추가했습니다.",
              ],
              [
                <FaBug key="bug" className="text-orange-500" />,
                "실행 환경 확인",
                "코드에서 원인을 찾기 어려울 때 브라우저 이벤트와 서비스 워커, CI 환경 변수를 확인해 어느 조건에서 문제가 생기는지 좁혔습니다.",
              ],
            ].map(([icon, title, description]) => (
              <article
                key={String(title)}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-400"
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
