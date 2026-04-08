import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import OnlineUsers from "@/components/OnlineUsers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "借钱平台网 - 智能严选合规贷款平台",
  description: "借钱平台网为您提供精选正规持牌贷款平台、全面的贷款知识百科及实用的金融贷款工具。息费透明，银行级加密，保障您的资金与信息安全。",
  keywords: ["借钱", "贷款超市", "贷款知识", "贷款工具", "持牌机构", "正规贷款"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        
        {/* Top Security Banner */}
        <div className="bg-slate-900 text-slate-400 text-xs py-2 border-b border-slate-800">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              <span>全国防范非法集资宣传：警惕高息诱惑，远离非法集资，保护个人信息安全。</span>
            </div>
            <div className="hidden md:block">
              <OnlineUsers />
            </div>
          </div>
        </div>

        {/* Main Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-700 rounded text-white flex items-center justify-center font-bold text-xl shadow-inner">
                ￥
              </div>
              <span className="text-2xl font-bold text-slate-900 tracking-tight">借钱平台<span className="text-blue-700">网</span></span>
            </Link>
            <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600 h-full">
              <Link href="/" className="flex items-center hover:text-blue-700 transition-colors border-b-2 border-transparent hover:border-blue-700">严选平台</Link>
              <Link href="/knowledge" className="flex items-center hover:text-blue-700 transition-colors border-b-2 border-transparent hover:border-blue-700">金融百科</Link>
              <Link href="/tools" className="flex items-center hover:text-blue-700 transition-colors border-b-2 border-transparent hover:border-blue-700">计算工具</Link>
            </nav>
            <button className="md:hidden text-slate-600 p-2">
              {/* Mobile menu icon */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {children}
        </div>

        {/* Footer */}
        <footer className="w-full bg-slate-900 pt-16 pb-8 mt-auto text-slate-400 text-sm">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="col-span-1 md:col-span-2">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-slate-800 rounded text-slate-300 flex items-center justify-center font-bold text-sm">
                    ￥
                  </div>
                  <span className="text-xl font-bold text-white tracking-tight">借钱平台网</span>
                </Link>
                <p className="text-slate-400 leading-relaxed max-w-sm">
                  智能严选合规持牌金融机构，为您提供额度高、利息低、下款快的正规网贷平台比对服务，解决资金周转难题。
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">关于我们</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/about" className="hover:text-amber-400 transition-colors">
                      平台简介
                    </Link>
                  </li>
                  <li>
                    <Link href="/cooperation" className="hover:text-amber-400 transition-colors">
                      商务合作
                    </Link>
                  </li>
                  <li>
                    <Link href="/disclaimer" className="hover:text-amber-400 transition-colors">
                      免责声明
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">安全保障</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>持牌金融机构</li>
                  <li className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>银行级数据加密</li>
                  <li className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>透明息费标准</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-slate-800 pt-8 text-center text-xs">
              <p className="mb-2 text-slate-500">
                温馨提示：贷款有风险，借款需谨慎，请根据个人能力合理借款。切勿轻信“内部渠道”、“无需资质”等虚假宣传。<br/>
                本站仅提供正规贷款平台的信息展示与比对，不直接提供借款服务，不向用户收取任何费用。
              </p>
              <p>&copy; {new Date().getFullYear()} 借钱平台网. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}