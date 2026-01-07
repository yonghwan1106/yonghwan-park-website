'use client';

import { useEffect, useRef, useState } from 'react';

const timeline = [
  {
    period: '진보정당 활동기',
    years: '2000s - 2010s',
    title: '이념적 기반 구축',
    description: '사회당 당대표 비서실장, 진보신당 대외협력위원장으로 활동하며 진보 정치의 핵심 가치를 체화',
    highlights: ['사회당 당대표 비서실장', '진보신당 대외협력위원장', '한국기독청년학생연합회 대표'],
    icon: '🔥',
  },
  {
    period: '시민운동 주도기',
    years: '2015 - 2023',
    title: '데이터 기반 시민운동',
    description: '비범국 공동대표, 용인블루 대표로서 데이터에 기반한 체계적 시민운동 전개',
    highlights: ['비범국 공동대표: 147억 원대 비리 유치원 고발', '용인블루 대표: 1억 1,200만 원 업무추진비 분석', '경기남부광역철도 시민의 대차대조표 발간'],
    icon: '📊',
  },
  {
    period: '제도권 정치 참여기',
    years: '2024 - 현재',
    title: '운영 전문가로의 진화',
    description: '부승찬 후보 캠프 선거사무장으로 제도권 정치의 작동 방식을 내부에서 학습',
    highlights: ['제22대 국회의원 선거 부승찬 후보 캠프 선거사무장', '용인성복초등학교 운영위원', '지역 현안 전문가'],
    icon: '🏛️',
  },
];

const coreValues = [
  { title: '원칙', desc: '일관된 진보적 이념', icon: '⚖️' },
  { title: '데이터', desc: '체계적 증거 기반', icon: '📈' },
  { title: '실행', desc: '목표 지향적 활동', icon: '🎯' },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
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
    <section id="about" ref={sectionRef} className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* 배경 요소 */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="heading-display text-[40vw] leading-none text-white">朴</div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* 섹션 헤더 */}
        <div className="mb-24 scroll-animate opacity-0 translate-y-10 transition-all duration-700">
          <span className="text-[#e11d48] text-sm font-bold tracking-widest uppercase">About</span>
          <h2 className="heading-ko text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            이념가에서<br />
            <span className="text-[#a3a3a3]">행동가로</span>
          </h2>
          <div className="w-24 h-1 bg-[#e11d48] mt-8" />
        </div>

        {/* 철학 소개 */}
        <div className="grid lg:grid-cols-2 gap-16 mb-32">
          <div className="scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-200">
            <blockquote className="text-2xl md:text-3xl text-[#d4d4d4] leading-relaxed font-light italic border-l-4 border-[#e11d48] pl-8">
              "위대한 성과와 탁월함은 막대한 양의 노력이 누적된 결과,
              <span className="text-white font-normal not-italic"> 점진적 과부하</span>의 산물이다."
            </blockquote>
            <p className="mt-6 text-[#a3a3a3]">
              — 저서 『양에 집중하라』 (2016) 中
            </p>
          </div>

          {/* 핵심 가치 카드 */}
          <div className="grid grid-cols-3 gap-4 scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-300">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group p-6 bg-[#171717] border border-[#404040] hover:border-[#e11d48] transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-[#a3a3a3]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 타임라인 연결선 */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-[#404040] transform lg:-translate-x-1/2" />

          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative flex flex-col lg:flex-row items-start lg:items-center mb-24 scroll-animate opacity-0 translate-y-10 transition-all duration-700`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* 왼쪽/오른쪽 배치 */}
              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:order-2'}`}>
                <span className="inline-block px-3 py-1 bg-[#e11d48] text-white text-xs font-bold tracking-wider uppercase mb-4">
                  {item.period}
                </span>
                <p className="text-[#a3a3a3] text-sm mb-2">{item.years}</p>
                <h3 className="heading-ko text-3xl md:text-4xl text-white mb-4">{item.title}</h3>
                <p className="text-[#d4d4d4] mb-6">{item.description}</p>
                <ul className={`space-y-2 ${index % 2 === 0 ? 'lg:ml-auto' : ''}`}>
                  {item.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-center gap-2 text-sm text-[#a3a3a3]">
                      <span className={`w-1.5 h-1.5 bg-[#e11d48] ${index % 2 === 0 ? 'lg:order-2 lg:ml-2 lg:mr-0' : 'mr-2'}`} />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 중앙 아이콘 */}
              <div className="absolute left-0 lg:left-1/2 transform lg:-translate-x-1/2 -translate-y-2 lg:translate-y-0">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-[#e11d48] scale-110 shadow-lg shadow-[#e11d48]/50'
                    : 'bg-[#262626] border-2 border-[#404040]'
                }`}>
                  {item.icon}
                </div>
              </div>

              {/* 반대편 공간 */}
              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:order-2' : ''}`} />
            </div>
          ))}
        </div>

        {/* 학력 */}
        <div className="mt-24 grid md:grid-cols-2 gap-8 scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-500">
          <div className="p-8 bg-[#171717] border border-[#404040]">
            <h4 className="text-[#e11d48] text-sm font-bold tracking-widest uppercase mb-4">학력</h4>
            <ul className="space-y-4">
              <li className="flex justify-between items-start">
                <div>
                  <p className="text-white font-medium">경희대학교</p>
                  <p className="text-[#a3a3a3] text-sm">수학과</p>
                </div>
              </li>
              <li className="flex justify-between items-start">
                <div>
                  <p className="text-white font-medium">한양대학교 공학대학원</p>
                  <p className="text-[#a3a3a3] text-sm">프로젝트 관리 전공</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-8 bg-[#171717] border border-[#404040]">
            <h4 className="text-[#e11d48] text-sm font-bold tracking-widest uppercase mb-4">저서</h4>
            <div className="flex gap-6">
              <div className="w-20 h-28 bg-[#262626] flex items-center justify-center text-4xl">
                📚
              </div>
              <div>
                <p className="text-white font-bold text-lg">양에 집중하라</p>
                <p className="text-[#a3a3a3] text-sm mt-1">2016년 출간</p>
                <p className="text-[#d4d4d4] text-sm mt-4">
                  점진적 과부하의 힘으로 탁월함에 이르는 방법론
                </p>
              </div>
            </div>
          </div>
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
