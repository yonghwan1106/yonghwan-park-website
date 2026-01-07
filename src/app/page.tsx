import Hero from '@/components/Hero';
import About from '@/components/About';
import Activities from '@/components/Activities';
import Vision from '@/components/Vision';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* 그레인 텍스처 오버레이 */}
      <div className="grain-overlay" />

      {/* 네비게이션 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#262626]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* 로고 */}
            <a href="#" className="text-white font-black text-xl tracking-tight">
              朴<span className="text-[#e11d48]">.</span>
            </a>

            {/* 네비게이션 링크 */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: '소개', href: '#about' },
                { label: '활동', href: '#activities' },
                { label: '비전', href: '#vision' },
                { label: '연락처', href: '#contact' },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm text-[#a3a3a3] hover:text-white transition-colors uppercase tracking-wider"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* 모바일 메뉴 버튼 */}
            <button className="md:hidden text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* 메인 콘텐츠 */}
      <main>
        <Hero />
        <About />
        <Activities />
        <Vision />
      </main>

      {/* 푸터 */}
      <Footer />
    </>
  );
}
