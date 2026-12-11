import { FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import mainImg from "../../../../assets/Projects/Harang/main.png";

export default function HarangDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-4">
      {/* 타이틀 영역 */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-3xl font-bold text-gray-900">하랑</h2>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.01 ~ 2026.05</p>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        {/* 프로젝트 개요 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            프로젝트 개요
          </h3>

          <p className="text-lg text-gray-700">
            <strong>1365 자원봉사 포털</strong>을 바탕으로 디자이너와 협업했습니다.
            전달받은 디자인을 React로 옮겨 봉사 신청 사이트의 메인 화면을
            구현했고, 2026년 5월 화면 구현 단계에서 프로젝트를 마무리했습니다.
          </p>
        </div>

        {/* 구현 화면 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-5 border-l-4 border-blue-500 pl-3">
            구현 화면
          </h3>

          <figure>
            <div className="max-h-[480px] overflow-y-auto rounded-2xl border border-gray-200 bg-white">
              <img
                src={mainImg}
                alt="하랑 메인 페이지"
                className="w-full"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-gray-600">
              스크롤하면 메인 화면 전체를 볼 수 있습니다.
            </figcaption>
          </figure>
        </div>

        {/* 기술 스택 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            사용 기술
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Tech 1: React */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-blue-400 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <FaReact className="text-3xl text-blue-400" />
                <h4 className="font-bold text-gray-900">React & TypeScript</h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                디자인을 화면 구성에 맞게 컴포넌트로 나누어 구현했습니다.
              </p>
            </div>

            {/* Tech 2: Tailwind */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-sky-400 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <SiTailwindcss className="text-3xl text-sky-400" />
                <h4 className="font-bold text-gray-900">Tailwind CSS</h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                디자인의 색상과 간격, 화면 배치를 코드로 옮기는 데 사용했습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
