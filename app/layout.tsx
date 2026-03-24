import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BizBot - 5분 만에 AI 직원을 고용하세요",
  description: "소상공인을 위한 AI 챗봇 빌더. 코딩 없이 카카오톡·웹사이트에 AI 직원을 배치하세요.",
};

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <span className="text-xl font-bold text-gray-900">
              Biz<span className="text-emerald-500">Bot</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/builder" className="text-gray-600 hover:text-emerald-600 transition font-medium">
              챗봇 만들기
            </Link>
            <Link href="/demo" className="text-gray-600 hover:text-emerald-600 transition font-medium">
              데모
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-emerald-600 transition font-medium">
              가격
            </Link>
            <button className="bg-emerald-500 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-600 transition">
              로그인
            </button>
          </div>
          <button className="md:hidden text-gray-600 text-2xl">☰</button>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🤖</span>
              <span className="text-xl font-bold text-white">
                Biz<span className="text-emerald-400">Bot</span>
              </span>
            </div>
            <p className="text-sm">소상공인을 위한 AI 챗봇 빌더</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">서비스</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/builder" className="hover:text-emerald-400 transition">챗봇 만들기</Link></li>
              <li><Link href="/demo" className="hover:text-emerald-400 transition">데모 체험</Link></li>
              <li><Link href="/pricing" className="hover:text-emerald-400 transition">요금제</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">지원</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-emerald-400 transition cursor-pointer">고객센터</span></li>
              <li><span className="hover:text-emerald-400 transition cursor-pointer">이용약관</span></li>
              <li><span className="hover:text-emerald-400 transition cursor-pointer">개인정보처리방침</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">연락처</h4>
            <ul className="space-y-2 text-sm">
              <li>📧 support@bizbot.kr</li>
              <li>📞 02-1234-5678</li>
              <li>🏢 서울특별시 강남구</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          © 2026 BizBot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
