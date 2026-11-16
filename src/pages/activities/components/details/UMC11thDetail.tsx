import { FaArrowRight, FaCheckCircle, FaUsersCog } from "react-icons/fa";
import logoBefore from "../../../../assets/Activities/UMC11/logo-before.png";
import logoAfter from "../../../../assets/Activities/UMC11/logo-after.png";
import recruit1 from "../../../../assets/Activities/UMC11/recruit-1.jpg";
import recruit2 from "../../../../assets/Activities/UMC11/recruit-2.jpg";
import recruit3 from "../../../../assets/Activities/UMC11/recruit-3.jpg";
import otReview from "../../../../assets/Activities/UMC11/ot-review.jpg";
import session1 from "../../../../assets/Activities/UMC11/session2-1.jpg";
import session2 from "../../../../assets/Activities/UMC11/session2-2.jpg";
import session3 from "../../../../assets/Activities/UMC11/session2-3.jpg";
import session4 from "../../../../assets/Activities/UMC11/session2-4.jpg";

const summary = [
  ["운영진", "6명"],
  ["교내 세션", "3회"],
  ["연합 지부", "4개 대학 · 약 100명"],
  ["공동 해커톤", "5개 대학 · 2027.01"],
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
  },
  {
    date: "09.14",
    title: "1차 세션 · Git 협업",
    description: "Git과 GitHub 기본 사용법을 실습했습니다.",
  },
  {
    date: "09.28",
    title: "2차 세션 · 다직군 협업",
    description:
      "직접 진행했습니다. 기획·디자인·개발이 한 흐름으로 협업하는 방법을 다뤘습니다.",
    mine: true,
  },
  {
    date: "11.02",
    title: "3차 세션 · AI로 MVP 구체화",
    description: "AI를 활용해 MVP를 구체화하는 방법을 다뤘습니다.",
  },
  {
    date: "2027.01",
    title: "5개 대학 공동 해커톤",
    description:
      "동국대·동덕여대·숭실대·단국대·한국외대가 공동 주관하는 해커톤을 기획하고 있습니다.",
    upcoming: true,
  },
];

const operations = [
  "운영진 6명과 행사기획·회계·챌린저 관리로 역할 분담",
  "동아리 등록, 행사허가원, 활동보고서 등 학교 행정 담당",
  "중앙 공지는 Discord를 기준으로 두고, 교내 구성원에게는 카카오톡으로도 함께 전달",
  "전원이 모이기 어려운 안건은 초안을 공유해 비동기로 의견을 받고, 필요한 안건만 전체회의에서 결정",
];

const recruitImages = [
  [recruit1, "11기 모집 일정 안내"],
  [recruit2, "11기 활동 정보 안내"],
  [recruit3, "추가 모집 일정 안내"],
];

const agreements = [
  ["문제와 목적", "기능을 늘리기 전에 누구의 어떤 문제를 해결하려는지 먼저 확인"],
  ["역할과 책임", "각 파트가 무엇을 결정하고 언제 서로 확인해야 하는지 정리"],
  ["기록과 연결", "Notion·Figma·GitHub를 연결해 결정과 변경이 팀 안에 남는 흐름"],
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
  [session4, "팀 발표"],
];

const external = [
  "4개 대학 연합 지부 참가자 약 100명, 13개 팀 편성을 위한 학교별 인원 조율",
  "5개 대학(동국대·동덕여대·숭실대·단국대·한국외대) 공동 주관 해커톤(2027.01) 기획 중",
];

const headingClass =
  "flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3";
const subHeadingClass = "font-bold text-gray-900 mb-3";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-gray-600">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <FaCheckCircle className="mt-1 shrink-0 text-xs text-gray-300" />
          <span>{item}</span>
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
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <FaUsersCog className="text-3xl text-purple-500 shrink-0" />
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
          <h3 className={headingClass}>활동 개요</h3>
          <p className="text-lg">
            대학생 연합 IT 동아리 UMC 11기에서 정회원 25명의 투표로{" "}
            <strong>한국외대 회장</strong>에 선출되어 캠퍼스 운영을 총괄하고
            있습니다. 9기 Web 챌린저, 10기 Web 파트장에 이어 이번 기수에는
            운영 전반을 맡았습니다.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {summary.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <dt className="text-xs font-bold text-gray-500">{label}</dt>
                <dd className="mt-1 text-sm font-bold text-gray-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h3 className={headingClass}>진행 일정</h3>
          <ol className="relative ml-1.5 border-l border-gray-200">
            {timeline.map(({ date, title, description, mine, upcoming }) => (
              <li key={title} className="relative pb-6 pl-6 last:pb-0">
                <span
                  className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
                    upcoming
                      ? "border-2 border-blue-400 bg-white"
                      : "bg-blue-500"
                  }`}
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-xs font-bold text-blue-600">
                    {date}
                  </span>
                  <h4 className="font-bold text-gray-900">{title}</h4>
                  {mine && (
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">
                      직접 진행
                    </span>
                  )}
                  {upcoming && (
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-600">
                      기획 중
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-gray-600">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h3 className={headingClass}>운영</h3>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <BulletList items={operations} />
          </div>
        </section>

        <section>
          <h3 className={headingClass}>리크루팅</h3>
          <div className="flex flex-col gap-8">
            <div>
              <h4 className={subHeadingClass}>외대 UMC 로고 리뉴얼</h4>
              <div className="flex items-center gap-4">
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
                <FaArrowRight className="shrink-0 text-gray-300" />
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

            <div>
              <h4 className={subHeadingClass}>모집 홍보물 제작 · 추가모집</h4>
              <p className="mb-4 text-sm text-gray-600">
                모집 일정과 활동 정보를 카드 형태로 만들어 안내했고, 서류 모집이
                끝난 뒤 추가모집을 한 차례 더 진행했습니다.
              </p>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {recruitImages.map(([src, caption]) => (
                  <CardImage key={caption} src={src} caption={caption} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className={headingClass}>온보딩 · 세션</h3>
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_220px]">
              <div>
                <h4 className={subHeadingClass}>교내 OT와 세션 3회</h4>
                <p className="text-sm text-gray-600">
                  OT로 11기 활동을 시작하고, 신규 부원 세션을 세 번
                  운영했습니다. Git 협업, 다직군 협업, AI로 MVP 구체화 순서로
                  진행했고 2회차는 직접 맡았습니다.
                </p>
              </div>
              <div className="mx-auto w-full max-w-[220px]">
                <CardImage src={otReview} caption="교내 OT 회고" />
              </div>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-6">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
                  2차 세션 · 09.28 · 직접 진행
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-900">
                좋은 프로젝트와 좋은 팀은 어떻게 협업할까
              </h4>
              <p className="mt-2 text-sm text-gray-600">
                좋은 프로젝트를 판단하는 기준과 PM·Designer·Developer의 역할을
                알아보고, Notion·Figma·GitHub가 하나의 협업 흐름으로 이어지는
                과정을 함께 살펴봤습니다.
              </p>

              <p className="mb-3 mt-6 text-xs font-bold text-gray-500">
                좋은 협업을 위해 함께 맞춘 세 가지
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {agreements.map(([title, description], index) => (
                  <div
                    key={title}
                    className="rounded-lg border border-gray-200 bg-white p-4"
                  >
                    <span className="text-xs font-bold text-blue-600">
                      0{index + 1}
                    </span>
                    <p className="mt-1 font-bold text-gray-900">{title}</p>
                    <p className="mt-1 text-sm text-gray-600">{description}</p>
                  </div>
                ))}
              </div>

              <p className="mb-3 mt-6 text-xs font-bold text-gray-500">
                팀별 미니 프로젝트 — 3개 팀, 1시간
              </p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {miniProjectSteps.map(([title, description], index) => (
                  <div
                    key={title}
                    className="relative rounded-lg border border-gray-200 bg-white p-4"
                  >
                    <p className="text-sm font-bold text-gray-900">{title}</p>
                    <p className="mt-1 text-xs text-gray-600">{description}</p>
                    {index < miniProjectSteps.length - 1 && (
                      <span className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-gray-400 md:block">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-gray-600">
                "회의에 팀원들이 더 빠르고 적극적으로 참여하도록 만드는 웹
                기능"을 주제로 각 팀이 역할을 나눠 위 순서로 정리했고, 만든
                화면과 함께 왜 그렇게 구현했는지를 발표했습니다.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {sessionImages.map(([src, caption]) => (
                  <CardImage key={caption} src={src} caption={caption} />
                ))}
              </div>
              <p className="mt-3 text-right text-xs text-gray-400">
                세션 후 제작한 회고 카드
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className={headingClass}>대외</h3>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <BulletList items={external} />
          </div>
        </section>
      </div>
    </div>
  );
}
