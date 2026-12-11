import { FaArrowDown, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import logoBefore from "../../../../assets/Activities/UMC11/logo-before.png";
import logoAfter from "../../../../assets/Activities/UMC11/logo-after.png";
import recruit1 from "../../../../assets/Activities/UMC11/recruit-1.jpg";
import recruit2 from "../../../../assets/Activities/UMC11/recruit-2.jpg";
import recruit3 from "../../../../assets/Activities/UMC11/recruit-3.jpg";
import session1 from "../../../../assets/Activities/UMC11/session2-1.jpg";
import session2 from "../../../../assets/Activities/UMC11/session2-2.jpg";
import session3 from "../../../../assets/Activities/UMC11/session2-3.jpg";
import session4 from "../../../../assets/Activities/UMC11/session2-4.jpg";

const summary = [
  ["운영진", "6명"],
  ["교내 세션", "3회"],
  ["수달지부 참가자", "약 100명"],
  ["수달지부 프로젝트팀", "13개 팀"],
];

const sections = [
  ["operations", "캠퍼스 운영"],
  ["pm-days", "PM 데이"],
  ["sessions", "교내 세션"],
  ["recruiting", "리크루팅"],
  ["timeline", "활동 일정"],
];

const timeline = [
  {
    date: "2026.08",
    title: "로고 리뉴얼 · 리크루팅",
    description:
      "외대 UMC 로고를 리뉴얼하고 11기 모집 홍보물을 제작했습니다. 서류 모집(08.17 ~ 08.28) 뒤 추가모집(08.30 ~ 09.05)까지 진행했습니다.",
  },
  {
    date: "09.11",
    title: "교내 OT",
    description:
      "11기 활동 일정과 파트별 활동 방식을 소개하고 신규 부원과 처음 만났습니다.",
    onboarding: true,
  },
  {
    date: "09.14",
    title: "1차 세션 · Git 협업",
    description:
      "Git과 GitHub 기본 사용법을 실습할 수 있도록 구성했습니다. 진행은 다른 운영진이 맡았습니다.",
    sessionRole: "직접 기획",
    onboarding: true,
  },
  {
    date: "09.28",
    title: "2차 세션 · 다직군 협업",
    description:
      "기획·디자인·개발의 협업을 주제로 세션과 실습을 설계하고, 3개 팀의 실습과 결과 공유를 직접 이끌었습니다.",
    sessionRole: "직접 기획·진행",
    onboarding: true,
  },
  {
    date: "10.31",
    title: "세미 PM 데이 기획·진행",
    description:
      "PM과 디자이너가 본 매칭 전에 서로의 기획을 공유할 수 있도록 수요조사와 로테이션 피드백을 준비하고 행사를 진행했습니다.",
  },
  {
    date: "11.02",
    title: "3차 세션 · AI로 MVP 구체화",
    description:
      "AI로 MVP를 구체화하는 방법을 주제로 세션을 구성했습니다. 진행은 다른 운영진이 맡았습니다.",
    sessionRole: "직접 기획",
    onboarding: true,
  },
  {
    date: "11.28",
    title: "본 PM 데이 기획·진행",
    description:
      "한성대 회장에게 장소 협조를 직접 요청해 대관을 조율하고, 한성대학교에서 약 100명이 참석한 본행사를 진행했습니다.",
  },
  {
    date: "2027.01",
    title: "5개 대학 공동 해커톤",
    description:
      "동국대·동덕여대·숭실대·단국대·한국외대가 공동 주관하는 해커톤을 기획하고 있습니다.",
    upcoming: true,
  },
];

const onboardingEvents = timeline.filter(({ onboarding }) => onboarding);

const operations = [
  [
    "운영진 업무 조율",
    "6명 운영진의 역할을 행사 기획, 회계, 챌린저 관리로 나누고 업무를 조율했습니다.",
  ],
  [
    "학교 행정",
    "동아리 등록, 행사허가원, 활동보고서 등 학교 행정을 담당했습니다.",
  ],
  [
    "공지와 의사결정",
    "중앙 공지는 Discord를 기준으로 두고 교내 구성원에게는 카카오톡으로도 전달했습니다. 함께 모이기 어려울 때는 안건 초안을 공유해 운영진 의견을 모으고, 함께 논의가 필요한 안건은 전체회의에서 다뤘습니다.",
  ],
];

const recruitImages = [
  [recruit1, "11기 모집 일정 안내"],
  [recruit2, "11기 활동 정보 안내"],
  [recruit3, "추가 모집 일정 안내"],
];

const agreements = [
  [
    "문제와 목적",
    "기능을 늘리기 전에 누구의 어떤 문제를 해결하려는지 먼저 확인",
  ],
  ["역할과 책임", "각 파트가 무엇을 결정하고 언제 서로 확인해야 하는지 정리"],
  [
    "기록과 연결",
    "Notion·Figma·GitHub를 연결해 결정과 변경이 팀 안에 남는 흐름",
  ],
];

const miniProjectSteps = [
  ["User Story", "누가 왜 쓰는가"],
  ["AC", "어디까지가 완료인가"],
  ["Wireframe", "어떤 흐름으로 보이는가"],
  ["Issue", "누가 무엇을 만드는가"],
];

const sessionImages = [
  [session1, "2차 세션 현장"],
  [session2, "좋은 협업을 위해 맞춘 세 가지"],
  [session3, "팀별 미니 프로젝트"],
  [session4, "팀별 결과 공유"],
];

const pmDayPlanning = [
  {
    title: "세미 PM 데이",
    date: "10.31 · 중앙대학교 서울캠퍼스",
    items: [
      {
        role: "피드백 방식 설계",
        detail: "PM과 디자이너가 피칭 후 소그룹에서 20분씩 세 차례 의견을 나누도록 진행 방식을 짜고, 라운드마다 다양한 참가자가 만나도록 조를 편성했습니다.",
      },
      {
        role: "참여 수요 파악",
        detail: "본 매칭 전에 PM과 디자이너가 서로의 기획과 협업 방식을 알아볼 수 있도록 참여 수요조사와 행사 안내문을 작성했습니다.",
      },
    ],
  },
  {
    title: "본 PM 데이",
    date: "11.28 · 한성대학교",
    items: [
      {
        role: "발표 순서와 활동 조 편성",
        detail: "지부 전체 참가 신청을 안내하고, PM 발표를 3부로 나눠 순서를 정했습니다. 오전 아이디어 구체화 활동의 조 편성도 맡았습니다.",
      },
      {
        role: "발표 자료와 질의응답 준비",
        detail: "발표 자료와 서비스 한 줄 소개를 미리 제출받아 공유하는 절차를 정하고, 세부 일정과 Slido 질의응답 방식을 참가자에게 안내했습니다.",
      },
      {
        role: "행사 장소 변경 조율",
        detail: "중앙대에서 행사를 열기 어려워지자 한성대 회장에게 장소 협조를 직접 요청했습니다. 강의실 수와 수용 인원을 조율해 본행사와 소그룹 활동 공간을 확보했고, 한성대학교에서 약 100명이 참석한 행사를 성공적으로 마무리했습니다.",
      },
    ],
  },
];

const headingClass =
  "mb-5 border-l-4 border-purple-500 pl-3 text-xl font-bold leading-snug tracking-tight text-gray-950";
const subHeadingClass = "text-lg font-bold leading-snug text-gray-950";

function BulletList({ items }: { items: { role: string; detail: string }[] }) {
  return (
    <ul className="space-y-4 leading-relaxed text-gray-600">
      {items.map(({ role, detail }) => (
        <li key={role} className="flex gap-2">
          <FaCheckCircle
            aria-hidden="true"
            className="mt-1 shrink-0 text-xs text-purple-500"
          />
          <div>
            <strong className="block font-semibold text-gray-950">{role}</strong>
            <p className="mt-1">{detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CardImage({ src, caption }: { src: string; caption: string }) {
  return (
    <figure>
      <img
        src={src}
        alt={caption}
        className="w-full rounded-xl border border-gray-200"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="mt-2 text-xs text-gray-500">{caption}</figcaption>
    </figure>
  );
}

export default function UMC11thDetail() {
  return (
    <article className="@container animate-fade-in-up break-keep pb-4 text-gray-700">
      <header>
        <p className="text-sm font-semibold tabular-nums text-purple-700">
          2026.09 ~ 2027.02
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 @lg:text-4xl">
          한국외대 UMC 11기 회장
        </h2>
        <p className="mt-4 max-w-prose leading-relaxed">
          대학생 연합 IT 동아리 UMC에서 9기 Web 챌린저와 10기 Web 파트장을 거쳐
          한국외대 회장에 선출됐습니다. <strong>교내 운영과 신입 부원 선발</strong>을
          총괄합니다. 교내 세션 3회를 기획했고 수달지부 PM 데이의 기획과
          진행을 맡았습니다.
        </p>
        <p className="mt-4 text-sm text-gray-600">
          <span className="font-semibold text-gray-800">UMC 11기 전체</span>
          {" · 약 22개 대학"}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-purple-100 bg-purple-100 @lg:grid-cols-4">
          {summary.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col-reverse gap-1 bg-purple-50 px-4 py-3 @lg:py-4"
            >
              <dt className="text-sm font-medium text-gray-600">{label}</dt>
              <dd className="text-xl font-bold tracking-tight text-purple-950 @lg:text-2xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <nav
        aria-label="회장 활동 목차"
        className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 border-y border-gray-200 py-2"
      >
        {sections.map(([id, label]) => (
          <a
            key={id}
            href={`#umc11-${id}`}
            className="flex items-center gap-1.5 rounded py-2 text-sm font-semibold text-gray-700 transition-colors hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-purple-500"
          >
            {label}
            <FaArrowDown
              aria-hidden="true"
              className="text-[10px] text-purple-600"
            />
          </a>
        ))}
      </nav>

      <div className="mt-8 flex flex-col gap-10 leading-relaxed @lg:gap-12">
        <section id="umc11-operations" className="scroll-mt-24">
          <h3 className={headingClass}>캠퍼스 운영</h3>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {operations.map(([label, description]) => (
              <div
                key={label}
                className="grid gap-1.5 py-3 @lg:grid-cols-[7.5rem_minmax(0,1fr)] @lg:gap-4 @lg:py-4"
              >
                <dt className="font-bold text-gray-950">{label}</dt>
                <dd className="text-gray-600">{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="umc11-pm-days" className="scroll-mt-24">
          <h3 className={headingClass}>수달지부 PM 데이 기획·진행</h3>
          <p className="mb-4 text-gray-700">
            <strong className="text-gray-900">
              세미 PM 데이와 본 PM 데이를 모두 직접 기획하고 진행
            </strong>했습니다.
            행사 안내용 Notion 페이지를 제작해 일정과 진행 방식을 정리했습니다.
            4개 대학이 참여하는 수달지부에서 13개 프로젝트 팀 편성을 위해
            학교별 인원도 조율했습니다.
          </p>
          <div className="grid gap-3 @xl:grid-cols-2">
            {pmDayPlanning.map(({ title, date, items }) => (
              <div
                key={title}
                className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-purple-400 @lg:p-5"
              >
                <header className="mb-4 border-b border-gray-200 pb-3">
                  <h4 className={subHeadingClass}>{title}</h4>
                  <p className="mt-1 text-sm font-semibold text-purple-700">{date}</p>
                </header>
                <BulletList items={items} />
              </div>
            ))}
          </div>
        </section>

        <section id="umc11-sessions" className="scroll-mt-24">
          <h3 className={headingClass}>온보딩 · 세션</h3>
          <div className="flex flex-col gap-6">
            <div className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-purple-400 @lg:p-5">
              <h4 className={subHeadingClass}>
                신규 부원 OT와 교내 세션 3회
              </h4>
              <p className="mt-2 text-gray-600">
                <strong className="text-gray-900">
                  교내 세션 3회를 모두 직접 기획
                </strong>했습니다.
                1·3차는 다른 운영진이 진행했고, 2차는 직접 진행했습니다.
              </p>
              <ol className="mt-3 divide-y divide-gray-100">
                {onboardingEvents.map(({ date, title, sessionRole }) => (
                  <li
                    key={date}
                    className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2 py-2 text-sm"
                  >
                    <span className="font-medium tabular-nums text-gray-600">
                      {date}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-gray-900">{title}</span>
                      {sessionRole && (
                        <span className="text-xs font-semibold text-purple-700">
                          {sessionRole}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-2 border-t border-gray-200 pt-3 text-gray-600">
                최종 기획안을 Notion에 정리해 운영진에게 공유했습니다. 세션이
                끝난 뒤에는 참가자들이 내용을 다시 볼 수 있도록 아카이브를
                만들었습니다.
              </p>
            </div>

            <div className="rounded-xl border border-purple-100 bg-purple-50/60 p-4 transition-colors hover:border-purple-400 @lg:p-6">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-purple-700">
                  2차 세션 · 09.28 · 직접 기획·진행
                </span>
              </div>
              <h4 className={subHeadingClass}>
                좋은 프로젝트와 좋은 팀은 어떻게 협업할까
              </h4>
              <p className="mt-2 text-gray-600">
                <strong className="text-gray-900">
                  기획·디자인·개발 협업 워크숍을 설계하고 진행했습니다.
                </strong>{" "}
                좋은 프로젝트를 판단하는 기준과 각 직군의 역할을 설명하고,
                Notion·Figma·GitHub를 연결해 기획을 구현 과제로 옮기는 방법을
                실습으로 안내했습니다.
              </p>

              <h5 className="mb-3 mt-6 border-t border-purple-200 pt-4 font-bold text-gray-950">
                좋은 협업을 위해 함께 맞춘 세 가지
              </h5>
              <dl className="grid gap-2 @xl:grid-cols-3">
                {agreements.map(([title, description]) => (
                  <div
                    key={title}
                    className="rounded-lg border border-gray-200 bg-white p-3"
                  >
                    <dt className="font-semibold text-gray-900">{title}</dt>
                    <dd className="mt-1 text-sm text-gray-700">
                      {description}
                    </dd>
                  </div>
                ))}
              </dl>

              <h5 className="mb-3 mt-6 border-t border-purple-200 pt-4 font-bold text-gray-950">
                팀별 미니 프로젝트 · 3개 팀, 1시간
              </h5>
              <ol className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
                {miniProjectSteps.map(([title, description], index) => (
                  <li
                    key={title}
                    className="rounded-lg border border-gray-200 bg-white p-3"
                  >
                    <p className="text-sm font-semibold text-gray-900">
                      {index + 1}. {title}
                    </p>
                    <p className="mt-1 text-xs text-gray-600">{description}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-gray-600">
                팀원의 회의 참여를 돕는 웹 기능을 실습 과제로 정했습니다.
                3개 팀이 직군별로 역할을 나눠 User Story부터 구현 이슈까지
                구체화하도록 실습을 이끌고, 만든 화면과 설계 의도를 팀별로
                공유하는 시간도 진행했습니다.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 @xl:grid-cols-4">
                {sessionImages.map(([src, caption]) => (
                  <CardImage key={caption} src={src} caption={caption} />
                ))}
              </div>
              <p className="mt-3 text-right text-xs text-gray-600">
                세션 후 제작한 회고 카드
              </p>
            </div>
          </div>
        </section>

        <section id="umc11-recruiting" className="scroll-mt-24">
          <h3 className={headingClass}>리크루팅</h3>
          <div className="divide-y divide-gray-200">
            <div className="pb-5">
              <h4 className={subHeadingClass}>서류·면접 운영</h4>
              <p className="mt-2 text-gray-600">
                파트별 서류 검토와 면접을 맡을 운영진을 배정하고, 면접에서 함께
                쓸 공통 질문을 작성했습니다. 지원자와 면접관의 가능 시간을
                Notion에서 취합해 면접 일정을 조율했습니다.
              </p>
            </div>

            <div className="py-5">
              <h4 className={subHeadingClass}>외대 UMC 로고 리뉴얼</h4>
              <div className="mt-3 flex items-center gap-4">
                <figure className="flex-1">
                  <img
                    src={logoBefore}
                    alt="리뉴얼 전 한국외대 UMC 로고"
                    className="mx-auto aspect-square w-full max-w-[200px] rounded-xl border border-gray-200 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="mt-2 text-center text-xs text-gray-500">
                    이전 로고
                  </figcaption>
                </figure>
                <FaArrowRight
                  aria-hidden="true"
                  className="shrink-0 text-gray-400"
                />
                <figure className="flex-1">
                  <img
                    src={logoAfter}
                    alt="리뉴얼한 한국외대 UMC 로고"
                    className="mx-auto aspect-square w-full max-w-[200px] rounded-xl border border-gray-200 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="mt-2 text-center text-xs text-gray-500">
                    11기 로고
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="pt-5">
              <h4 className={subHeadingClass}>모집 홍보물 제작 · 추가모집</h4>
              <p className="mb-4 mt-2 text-gray-600">
                모집 일정과 활동 정보를 카드 형태로 만들어 안내했고, 서류 모집이
                끝난 뒤 추가모집을 한 차례 더 진행했습니다.
              </p>
              <div className="grid grid-cols-2 gap-3 @lg:grid-cols-3">
                {recruitImages.map(([src, caption]) => (
                  <CardImage key={caption} src={src} caption={caption} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="umc11-timeline" className="scroll-mt-24">
          <h3 className={headingClass}>활동 일정</h3>
          <ol className="divide-y divide-gray-200 border-y border-gray-200">
            {timeline.map(({ date, title, description, sessionRole, upcoming }) => (
              <li
                key={title}
                className="grid gap-1.5 py-3 @lg:grid-cols-[5rem_minmax(0,1fr)] @lg:gap-4"
              >
                <span className="text-sm font-semibold tabular-nums text-purple-700">
                  {date}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="font-bold text-gray-950">{title}</h4>
                    {sessionRole && (
                      <span className="text-xs font-semibold text-purple-700">
                        {sessionRole}
                      </span>
                    )}
                    {upcoming && (
                      <span className="text-xs font-semibold text-gray-600">
                        기획 중
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-700">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
