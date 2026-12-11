import { FaCheckCircle, FaChalkboardTeacher } from "react-icons/fa";
import completionPdf from "../../../../assets/Activities/UMC/umc10-completion.pdf";
import appreciationPdf from "../../../../assets/Activities/UMC/umc10-web-leader-appreciation.pdf";
import ActivityDocuments from "../ActivityDocuments";

export default function UMC10thDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-8">
      {/* 타이틀 영역 */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <FaChalkboardTeacher className="text-3xl text-blue-500 shrink-0" />
          <h2 className="text-3xl font-bold text-gray-900">
            UMC 10th Web Part Leader
          </h2>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.03 ~ 2026.08</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        {/* 활동 개요 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            활동 개요
          </h3>

          <div className="flex flex-col gap-4">
            <p className="text-lg text-gray-700">
              대학생 연합 IT 동아리{" "}
              <strong>한국외대 UMC 10기 Web 파트장</strong>
              으로 임명되어 활동했습니다. 이전 기수의 경험을 바탕으로, 신입
              챌린저들의 워크북 학습을 지도하고 매주 정기 세션을 통해 React,
              TypeScript 등 프론트엔드 핵심 기술 스택의 기초를 다질 수 있도록
              코드 리뷰와 피드백을 제공했습니다.
            </p>

            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
              <p className="text-blue-800 text-sm leading-relaxed">
                스터디에서 다룬 React 개념을 팀 프로젝트에 적용할 수 있도록
                코드 리뷰와 협업 가이드를 제공했습니다.
              </p>
            </div>
          </div>
        </div>

        {/* 주요 역할 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mt-4 mb-6 border-l-4 border-blue-500 pl-3">
            주요 역할 & 책임
          </h3>

          <div className="grid grid-cols-1 gap-5">
            {/* Role 1: Curriculum Management */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  🎓 커리큘럼 리딩{" "}
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Workbook
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Mentoring
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                매주 진행되는 Web 파트 스터디에서 주요 개념(React, Hooks, Global
                State)에 대한 심화 설명을 진행하고 피드백을 제공합니다.
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  워크북 과제의 코드를 리뷰하고 개선 방향을 제안
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  스터디에서 챌린저들이 막힌 부분을 함께 검토
                </li>
              </ul>
            </div>

            {/* Role 2: Project Collaboration */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  🤝 연합 프로젝트 대비 가이드 리딩
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Project Setup
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Collaboration
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                추후 진행될 타 대학 연합 팀 프로젝트에서 파트원들이 주도적으로
                서비스를 빌드할 수 있도록 실전 중심의 환경을 구축하고
                멘토링합니다.
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  협업을 위한 <strong>Git/GitHub 브랜치 전략</strong> 및{" "}
                  <strong>이슈 관리</strong> 가이드 제공
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  백엔드와의 원활한 협업(API 연동 등)을 위한{" "}
                  <strong>프론트엔드 아키텍처</strong>
                  설계 조언
                </li>
              </ul>
            </div>

            {/* Role 3:  */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  🛎️ 파트 리크루팅 및 운영 관리
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Recruiting
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Management
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                UMC 10기 Web 파트의 성공적인 운영을 위해 모집 단계부터 참여하고,
                파트 내 유대감 형성을 위한 전반적인 활동을 매니징합니다.
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  신입 챌린저 선발을 위한{" "}
                  <strong>서류(자기소개서/포트폴리오) 평가 및 검토</strong> 참여
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-yellow-500 text-xs" />
                  파트원의 스터디 참여와 팀 프로젝트 준비 지원
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 배운 점 & 성장 포인트 */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4 flex items-center gap-2 border-l-4 border-blue-500 pl-3">
            Growth Point
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Point 1 */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🏔️</div>
              <h4 className="font-bold text-gray-900 mb-1">
                책임감 있는 매니지먼트
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                파트 전체의 성장을 관리하며 리더로서의 <strong>책임감</strong>과
                일정을 조율하는 능력을 키웠습니다.
              </p>
            </div>

            {/* Point 2 */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🧠</div>
              <h4 className="font-bold text-gray-900 mb-1">
                설명하며 완성하는 지식
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                남에게 지식을 전달하기 위해 더 깊게 공부하며, 스스로의{" "}
                <strong>기술적 기초</strong>를 더욱 견고히 다졌습니다.
              </p>
            </div>

            {/* Point 3 */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">💡</div>
              <h4 className="font-bold text-gray-900 mb-1">
                실전 협업을 고려한 멘토링
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                단순히 스터디 진도를 나가는 게 아닌, 파트원들이 연합 프로젝트에
                바로 적응할 수 있도록 실전 중심의 가이드를 제공했습니다.
              </p>
            </div>
          </div>
        </div>

        <ActivityDocuments
          documents={[
            { href: completionPdf, label: "UMC 10기 수료증" },
            { href: appreciationPdf, label: "UMC 10기 Web 파트장 공로장" },
          ]}
        />
      </div>
    </div>
  );
}
