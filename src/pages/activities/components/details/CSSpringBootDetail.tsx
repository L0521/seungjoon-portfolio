import { FaCheckCircle, FaLeaf, FaExternalLinkAlt } from "react-icons/fa";

export default function CSSpringBootDetail() {
  return (
    <div className="animate-fade-in-up flex flex-col gap-8">
      {/* 타이틀 영역 */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3 mb-1">
          <FaLeaf className="text-3xl text-green-500 shrink-0" />
          <h2 className="text-3xl font-bold text-gray-900">
            Spring Boot Study 1기
          </h2>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">
            Period
          </span>
          <p className="text-sm text-gray-500">2026.03 ~ 2026.06</p>
          <a
            href="https://untitled-coding.tistory.com/19"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 text-xs font-bold rounded-lg border border-green-200 transition-colors"
          >
            <FaExternalLinkAlt className="text-[10px]" />
            블로그 보기
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-12 text-gray-700 leading-relaxed break-keep">
        {/* 활동 개요 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mb-6 border-l-4 border-blue-500 pl-3">
            📌 활동 개요
          </h3>

          <div className="flex flex-col gap-4">
            <p className="text-lg text-gray-700">
              UMC에서 파생된 학술 모임에서 주관하는{" "}
              <strong>Spring Boot 스터디</strong>에 참여하여 백엔드 개발의
              기초를 다졌습니다. Java 언어에 대한 이해와 Spring Framework의 핵심
              원리를 학습하여 풀스택 개발자로 성장하기 위한 토대를
              마련하였습니다.
            </p>

            <div className="bg-green-50 p-5 rounded-xl border border-green-100">
              <p className="text-green-800 text-sm leading-relaxed">
                객체 지향 설계와 Spring의{" "}
                <strong>Dependency Injection, AOP</strong> 등 핵심 개념을 실습
                위주로 공부했습니다.
              </p>
              <p className="text-green-800 text-sm leading-relaxed mt-2">
                학습한 내용은 <strong>하랑</strong> 백엔드에 적용했습니다.
              </p>
            </div>
          </div>
        </div>

        {/* 주요 학습 내용 */}
        <div>
          <h3 className="flex items-center text-xl font-bold text-gray-900 mt-4 mb-6 border-l-4 border-yellow-500 pl-3">
            💡 주요 학습 내용
          </h3>

          <div className="grid grid-cols-1 gap-5">
            {/* Study 1: Java & Object Oriented */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  ☕ Java Deep Dive
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Java
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    OOP
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                JVM의 동작 원리, 멀티 스레드, 제네릭 등 Java의 핵심 기능과 객체
                지향 5대 원칙(SOLID) 심층 학습 및 적용
              </p>
            </div>

            {/* Study 2: Spring Boot Core */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  ⚙️ Spring Core Concept
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    DI/IoC
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    MVC
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                Spring Boot의 자동 설정 원리, Bean 생명주기 제어, REST API 설계
                및 JPA를 활용한 데이터 접근 기술 기반 백엔드 시스템 구축 경험
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  계층형 아키텍처(Controller-Service-Repository) 실습
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  API 명세서 작성 및 예외 처리 전략 수립
                </li>
              </ul>
            </div>

            {/* Study 3: Database Optimization (6, 7주차 내용) */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  🗄️ Database Tuning & JPA Optimization
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    JPA
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    MySQL
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                JPA 연관관계에서 발생하는 N+1 문제를 Fetch Join으로 해결하고,
                트랜잭션 관리를 통한 데이터 무결성 보장 및 인덱스(Index) 설정을
                통한 조회 성능 최적화 경험
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  연관 관계 Lazy Loading 환경에서의 N+1 문제 원인 파악 및 Fetch
                  Join 해결
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  @Transactional 기반의 예외 처리 전략 수립 및 데이터 비정상
                  흐름 롤백 검증
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  대용량 조회 성능 향상을 위한 데이터베이스 인덱스 설계 및 실행
                  계획 분석
                </li>
              </ul>
            </div>

            {/* Study 4: Performance & External Integration (8주차 내용) */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  ⚡ High-Performance Architecture & API Client
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Redis
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Cache
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                외부 API 통신 시 발생하는 네트워크 지연(Latency) 최소화를 위한
                연결 최적화 및 Redis 캐시 시스템 도입을 통한 대규모 트래픽 대비
                응답 속도 개선
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  RestTemplate 기반 외부 오픈 API 연동 및 Connection Pool,
                  Timeout 방어막 구축
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  @Cacheable 어노테이션과 Redis를 연동한 대규모 트래픽 대비
                  Cache Hit/Miss 구조 설계
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  메모리 관리 및 데이터 정합성을 위한 캐시 수명(TTL,
                  Time-To-Live) 제어 및 JSON 직렬화
                </li>
              </ul>
            </div>

            {/* Study 5: Test Automation & Containerization (9주차 내용) */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-yellow-400 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">
                  🧪 Test Automation & DevOps Virtualization
                </h4>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    TDD
                  </span>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold">
                    Docker
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                자동화된 테스트 코드 구축을 통한 비즈니스 로직 안정성 확보 및
                Docker 컨테이너 가상화를 통한 일관된 애플리케이션 배포 환경 설계
              </p>
              <ul className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg space-y-1">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  Mockito 프레임워크를 활용한 서비스/컨트롤러 계층별 가짜
                  객체(Mock) 단위 테스트 구현
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  @SpringBootTest 기반의 API 전체 흐름 검증 통합 테스트 및
                  트랜잭션 롤백 테스트 수행
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                  Dockerfile 설계를 통한 서버 컨테이너 이미지 빌드 및 가상
                  인트워크 기반 인프라 연동
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 배운 점 & 성장 포인트 */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4 flex items-center gap-2 border-l-4 border-purple-500 pl-3">
            🚀 Growth Point
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 1. 인프라 시야 */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🏗️</div>
              <h4 className="font-bold text-gray-900 mb-1">
                프론트엔드를 넘은 서버 사이드 시야
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                단순히 API를 호출하는 입장에서 벗어나, 데이터를 가공하고 DB와
                소통하는 <strong>전체적인 백엔드 아키텍처와 데이터 흐름</strong>
                을 이해하는 시야를 갖추게 되었습니다.
              </p>
            </div>

            {/* 2. 문서 학습 (기존 내용 디테일 업그레이드) */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">📔</div>
              <h4 className="font-bold text-gray-900 mb-1">
                공식 문서 기반의 주도적 학습 습관
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                블로그에 의존하기보다 Spring, JPA, Docker 등의{" "}
                <strong>공식 문서를 직접 참고</strong>하며, 사용되는 기술의
                정확한 배경과 내부 동작 원리를 탐구하는 자기주도적 학습 습관을
                길렀습니다.
              </p>
            </div>

            {/* 3. 성능 & 테스트 (신규 추가) */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">⚡</div>
              <h4 className="font-bold text-gray-900 mb-1">
                성능 최적화와 안정성(Test) 우선주의
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                JPA N+1 문제 해결, Redis 캐시 도입 등을 통해{" "}
                <strong>대규모 트래픽 성능 최적화</strong>를 고민하고, 단위/통합
                테스트 코드를 작성하며 기능의 안정성을 가장 우선으로 두는 습관을
                들였습니다.
              </p>
            </div>

            {/* 4. 트러블슈팅 (신규 추가 - 도커 에러 해결 경험 녹임) */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="text-2xl mb-2">🔍</div>
              <h4 className="font-bold text-gray-900 mb-1">
                지속적인 디버깅과 트러블슈팅 역량
              </h4>
              <p className="text-gray-600 text-xs leading-relaxed break-keep">
                도커(Docker) 도입 시 겪었던 플랫폼 아키텍처 충돌, 자바 버전
                불일치, 가상 네트워크(host.docker.internal) DB 연결 오류 등{" "}
                <strong>다양한 인프라 에러를 추적하고 해결</strong>하는 능력을
                키웠습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
