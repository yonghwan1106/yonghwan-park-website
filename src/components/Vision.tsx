'use client';

import { useEffect, useRef } from 'react';

const visionPoints = [
  {
    title: '재정 투명성',
    description: '모든 공공 예산의 집행 내역을 시민이 쉽게 접근하고 이해할 수 있도록 투명하게 공개',
    icon: '💰',
  },
  {
    title: '데이터 기반 정책',
    description: '감정이 아닌 데이터와 증거에 기반한 합리적 정책 결정 문화 정착',
    icon: '📊',
  },
  {
    title: '시민 참여',
    description: '정치인과 시민 사이의 벽을 허물고, 일상적인 정책 결정에 시민이 참여하는 구조 확립',
    icon: '🤝',
  },
  {
    title: '약자 보호',
    description: '사회적 약자와 공익제보자를 실질적으로 보호하는 제도적 장치 강화',
    icon: '🛡️',
  },
];

const roadmap = [
  { period: '단기 1-2년', goal: '용인블루 활동 지속 및 지역 현안 주도권 유지' },
  { period: '중기 2-4년', goal: '지방선거 출마를 통한 용인 지역 정치 참여' },
  { period: '장기', goal: '데이터 기반 정치의 새로운 모델 제시' },
];

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="vision" ref={sectionRef} className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* 배경 */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(ellipse at 20% 50%, #e11d48 0%, transparent 60%)`,
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* 섹션 헤더 */}
        <div className="mb-24 text-center scroll-animate opacity-0 translate-y-10 transition-all duration-700">
          <span className="text-[#e11d48] text-sm font-bold tracking-widest uppercase">Vision</span>
          <h2 className="heading-ko text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            비전
          </h2>
          <p className="text-xl text-[#a3a3a3] mt-6 max-w-2xl mx-auto">
            시민운동과 제도권 정치를 넘나들며<br />
            새로운 정치의 경로를 개척합니다.
          </p>
          <div className="w-24 h-1 bg-[#e11d48] mt-8 mx-auto" />
        </div>

        {/* 비전 포인트 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {visionPoints.map((point, index) => (
            <div
              key={index}
              className="scroll-animate opacity-0 translate-y-10 transition-all duration-700 group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="h-full p-8 bg-[#171717] border border-[#404040] hover:border-[#e11d48] transition-all duration-300 text-center">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                  {point.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{point.title}</h3>
                <p className="text-[#a3a3a3] text-sm leading-relaxed">{point.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 인용문 */}
        <div className="mb-24 scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-500">
          <div className="max-w-4xl mx-auto text-center p-12 bg-[#171717] border border-[#404040] relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-6xl text-[#e11d48]">"</div>
            <blockquote className="text-2xl md:text-3xl text-white leading-relaxed font-light">
              시스템의 구조적 결함을 드러내는 개별 전투들을 통해
              <span className="text-[#e11d48] font-normal"> 실질적인 변화</span>를 만들어낸다.
            </blockquote>
            <p className="mt-6 text-[#a3a3a3]">— 박용환의 활동 철학</p>
          </div>
        </div>

        {/* 로드맵 */}
        <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-600">
          <h3 className="heading-ko text-3xl text-white text-center mb-12">향후 전망</h3>
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-4">
            {roadmap.map((item, index) => (
              <div key={index} className="flex-1 relative">
                <div className="p-6 bg-[#171717] border border-[#404040] h-full">
                  <span className="inline-block px-3 py-1 bg-[#e11d48] text-white text-xs font-bold mb-4">
                    {item.period}
                  </span>
                  <p className="text-[#d4d4d4]">{item.goal}</p>
                </div>
                {index < roadmap.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-[#404040] text-2xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-700">
          <p className="text-xl text-[#a3a3a3] mb-8">
            함께 변화를 만들어갈 준비가 되셨나요?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-12 py-5 bg-[#e11d48] text-white font-bold text-lg uppercase tracking-wider hover:bg-[#be123c] transition-colors"
          >
            연락하기
            <svg className="ml-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
