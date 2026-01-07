'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* 배경 그라디언트 */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at 70% 30%, #e11d48 0%, transparent 50%),
                       radial-gradient(ellipse at 30% 70%, #fbbf24 0%, transparent 40%)`,
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      />

      {/* 그리드 패턴 */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px),
                           linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 텍스트 영역 */}
          <div className="space-y-8">
            {/* 작은 태그라인 */}
            <div className="fade-in-up stagger-1">
              <span className="inline-block px-4 py-2 border border-[#e11d48] text-[#e11d48] text-sm font-medium tracking-wider uppercase">
                시민운동가 · 데이터 기반 활동가
              </span>
            </div>

            {/* 메인 타이틀 */}
            <div className="fade-in-up stagger-2">
              <h1 className="heading-ko text-6xl md:text-7xl lg:text-8xl text-white mb-4">
                박용환
              </h1>
              <p className="heading-display text-3xl md:text-4xl lg:text-5xl text-[#a3a3a3] italic">
                Park Yonghwan
              </p>
            </div>

            {/* 슬로건 */}
            <div className="fade-in-up stagger-3">
              <p className="text-xl md:text-2xl text-[#d4d4d4] leading-relaxed max-w-xl">
                <span className="highlight-red">원칙</span>과{' '}
                <span className="highlight-red">데이터</span>로<br />
                변화를 만드는 시민운동가
              </p>
            </div>

            {/* 주요 활동 키워드 */}
            <div className="fade-in-up stagger-4 flex flex-wrap gap-3">
              {['용인블루 대표', '비범국 공동대표', '저서: 양에 집중하라'].map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-[#171717] border border-[#404040] text-sm text-[#d4d4d4] hover:border-[#e11d48] hover:text-[#e11d48] transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA 버튼 */}
            <div className="fade-in-up stagger-5 flex gap-4">
              <a
                href="#about"
                className="inline-flex items-center px-8 py-4 bg-[#e11d48] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#be123c] transition-colors"
              >
                더 알아보기
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#activities"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
              >
                활동 보기
              </a>
            </div>
          </div>

          {/* 이미지/비주얼 영역 */}
          <div className="relative fade-in-up stagger-3">
            {/* 프로필 이미지 컨테이너 */}
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              {/* 배경 도형 */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#e11d48] transform rotate-3" />
              <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-[#fbbf24] transform -rotate-3" />

              {/* 이미지 */}
              <div className="relative w-full h-full bg-[#262626] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-500"
                  style={{
                    backgroundImage: `url('/profile.jpg')`,
                    backgroundPosition: 'center top',
                  }}
                />
                {/* 플레이스홀더 (이미지 없을 때) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-[#404040]">
                    <div className="text-9xl font-black">朴</div>
                    <div className="text-xl tracking-widest mt-4">用煥</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 숫자 강조 */}
            <div className="absolute -bottom-8 -right-8 text-right">
              <div className="stat-number opacity-20">1970</div>
            </div>
          </div>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-[#a3a3a3] animate-bounce">
        <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
