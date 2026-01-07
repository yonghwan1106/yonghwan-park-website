'use client';

const navLinks = [
  { label: '소개', href: '#about' },
  { label: '활동', href: '#activities' },
  { label: '비전', href: '#vision' },
  { label: '연락처', href: '#contact' },
];

const socialLinks = [
  {
    name: '용인블루',
    url: 'https://council.yongin.go.kr',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
  },
  {
    name: '한겨레',
    url: 'https://www.hani.co.kr',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0a0a0a] border-t border-[#262626]">
      {/* 메인 푸터 */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* 로고 & 소개 */}
          <div className="lg:col-span-1">
            <h3 className="heading-ko text-4xl text-white mb-4">박용환</h3>
            <p className="text-[#a3a3a3] mb-6 leading-relaxed">
              원칙과 데이터로 변화를 만드는 시민운동가.<br />
              용인블루 대표 · 비범국 공동대표
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-[#171717] border border-[#404040] text-[#a3a3a3] hover:border-[#e11d48] hover:text-[#e11d48] transition-colors"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 네비게이션 */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">바로가기</h4>
            <ul className="space-y-4">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#a3a3a3] hover:text-[#e11d48] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-[#e11d48]" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 연락처 */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">연락처</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-[#171717] border border-[#404040]">
                  <svg className="w-5 h-5 text-[#e11d48]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#a3a3a3] text-sm">이메일</p>
                  <p className="text-white">contact@yonginblue.org</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-[#171717] border border-[#404040]">
                  <svg className="w-5 h-5 text-[#e11d48]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#a3a3a3] text-sm">활동 지역</p>
                  <p className="text-white">경기도 용인시</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 저작권 */}
      <div className="border-t border-[#262626]">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#a3a3a3] text-sm">
              © {currentYear} 박용환. All rights reserved.
            </p>
            <p className="text-[#404040] text-xs">
              원칙 · 데이터 · 실행
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
