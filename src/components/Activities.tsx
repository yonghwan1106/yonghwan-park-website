'use client';

import { useEffect, useRef, useState } from 'react';

const activities = [
  {
    category: '시민단체',
    title: '용인블루',
    role: '대표',
    period: '2020 - 현재',
    description: '용인 지역의 재정 투명성과 정책 대안을 데이터로 제시하는 시민단체',
    achievements: [
      { number: '1.12억', unit: '원', label: '업무추진비 분석' },
      { number: '15.9억', unit: '원', label: '광고비 내역 분석' },
      { number: '10', unit: '개월', label: '집중 조사 기간' },
    ],
    highlights: [
      '용인시의회 업무추진비 방만 운영 실태 폭로',
      '경기남부광역철도 "시민의 대차대조표" 보고서 발간',
      '공익제보 채널 운영 및 제보자 보호',
    ],
    color: '#e11d48',
  },
  {
    category: '전국 운동',
    title: '비범국',
    role: '공동대표',
    period: '2018 - 2022',
    description: '비리사립유치원 범죄수익환수 국민운동본부',
    achievements: [
      { number: '147', unit: '억원', label: '비리 규모 고발' },
      { number: '전국', unit: '', label: '활동 범위' },
      { number: '수년', unit: '', label: '지속 활동' },
    ],
    highlights: [
      '파주·용인 소재 유치원 147억 원대 회계 비리 고발',
      '검찰 무혐의 처분에 대한 공개 비판',
      '공익제보자 보호법 개선 촉구',
    ],
    color: '#fbbf24',
  },
  {
    category: '언론 활동',
    title: '한겨레 기고',
    role: '칼럼니스트',
    period: '2006 - 현재',
    description: '"왜냐면" 코너 정기 기고를 통한 사회 비평',
    achievements: [
      { number: '20', unit: '년+', label: '기고 기간' },
      { number: '다양', unit: '', label: '주제 영역' },
      { number: '일관', unit: '', label: '가치관' },
    ],
    highlights: [
      '권력 비판 및 감시 (확증 편향의 위험성)',
      '사회적 약자와의 연대 (명동 재개발 상인)',
      '평화주의 및 반제국주의적 시각',
    ],
    color: '#22c55e',
  },
  {
    category: '선거 캠프',
    title: '부승찬 캠프',
    role: '선거사무장',
    period: '2024',
    description: '제22대 국회의원 선거 더불어민주당 부승찬 후보 캠프',
    achievements: [
      { number: '당선', unit: '', label: '선거 결과' },
      { number: '용인병', unit: '', label: '선거구' },
      { number: '총괄', unit: '', label: '역할' },
    ],
    highlights: [
      '캠프 전략, 조직, 인사, 일상 운영 총괄',
      '제도권 정치 운영 방식 학습',
      '주류 정당 내 네트워크 구축',
    ],
    color: '#3b82f6',
  },
];

export default function Activities() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
    <section id="activities" ref={sectionRef} className="py-32 bg-[#171717] relative overflow-hidden">
      {/* 배경 그리드 */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px),
                           linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* 섹션 헤더 */}
        <div className="mb-24 scroll-animate opacity-0 translate-y-10 transition-all duration-700">
          <span className="text-[#e11d48] text-sm font-bold tracking-widest uppercase">Activities</span>
          <h2 className="heading-ko text-5xl md:text-6xl lg:text-7xl text-white mt-4">
            활동
          </h2>
          <p className="text-xl text-[#a3a3a3] mt-6 max-w-2xl">
            데이터로 무장하고, 원칙으로 행동하며, 시민과 함께 변화를 만들어갑니다.
          </p>
          <div className="w-24 h-1 bg-[#e11d48] mt-8" />
        </div>

        {/* 활동 카드 그리드 */}
        <div className="grid md:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <div
              key={index}
              className={`scroll-animate opacity-0 translate-y-10 transition-all duration-700 group`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="h-full p-8 bg-[#0a0a0a] border border-[#404040] hover:border-opacity-100 transition-all duration-500 relative overflow-hidden"
                style={{
                  borderColor: hoveredIndex === index ? activity.color : '#404040',
                }}
              >
                {/* 배경 그라데이션 */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 opacity-10 blur-3xl transition-opacity duration-500"
                  style={{
                    background: activity.color,
                    opacity: hoveredIndex === index ? 0.2 : 0.05,
                  }}
                />

                {/* 카테고리 뱃지 */}
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="px-3 py-1 text-xs font-bold tracking-wider uppercase"
                    style={{ backgroundColor: activity.color, color: '#0a0a0a' }}
                  >
                    {activity.category}
                  </span>
                  <span className="text-[#a3a3a3] text-sm">{activity.period}</span>
                </div>

                {/* 제목 */}
                <h3 className="heading-ko text-3xl md:text-4xl text-white mb-2 group-hover:translate-x-2 transition-transform">
                  {activity.title}
                </h3>
                <p className="text-[#a3a3a3] text-lg mb-4">{activity.role}</p>
                <p className="text-[#d4d4d4] mb-8">{activity.description}</p>

                {/* 성과 숫자 */}
                <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-[#171717]">
                  {activity.achievements.map((achievement, aIndex) => (
                    <div key={aIndex} className="text-center">
                      <div className="text-2xl md:text-3xl font-black text-white">
                        {achievement.number}
                        <span className="text-lg" style={{ color: activity.color }}>{achievement.unit}</span>
                      </div>
                      <div className="text-xs text-[#a3a3a3] mt-1">{achievement.label}</div>
                    </div>
                  ))}
                </div>

                {/* 주요 활동 */}
                <ul className="space-y-3">
                  {activity.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3 text-sm text-[#d4d4d4]">
                      <span
                        className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: activity.color }}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 추가 통계 */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 scroll-animate opacity-0 translate-y-10 transition-all duration-700 delay-500">
          {[
            { number: '20+', label: '활동 년수' },
            { number: '147억', label: '고발 비리 규모' },
            { number: '1.12억', label: '분석 예산' },
            { number: '1', label: '당선 캠프' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 border border-[#404040] hover:border-[#e11d48] transition-colors">
              <div className="stat-number text-5xl md:text-6xl">{stat.number}</div>
              <div className="text-[#a3a3a3] text-sm mt-2 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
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
