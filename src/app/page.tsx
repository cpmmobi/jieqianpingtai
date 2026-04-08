"use client";

import Image from "next/image";
import platforms from "../../data/platforms.json";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center bg-slate-50">
      {/* Hero Section */}
      <section className="relative w-full bg-slate-900 pt-20 pb-24 text-center text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl tracking-tight">
            智能严选 <span className="text-amber-400">合规</span> 借款平台
          </h1>
          <p className="mb-8 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light">
            通过多维度数据模型筛选，为您推荐额度高、利息低、下款快的正规网贷产品，解决您的资金周转难题。
          </p>
          
          <div className="flex justify-center space-x-4 mb-10 relative">
            <button 
              onClick={() => {
                const el = document.getElementById('popular-platforms');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="relative rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 font-bold text-slate-900 shadow-lg shadow-amber-500/30 transition-all hover:scale-105 hover:shadow-amber-500/40 trae-browser-inspect-draggable"
            >
              获取专属推荐额度
              {/* 小手引导动画 */}
              <div className="absolute -bottom-8 -right-4 w-12 h-12 animate-bounce z-50">
                <Image 
                  src="/pointer-hand.png" 
                  alt="点击获取额度" 
                  width={48} 
                  height={48} 
                  className="object-contain" 
                  unoptimized
                />
              </div>
            </button>
          </div>

          <div className="flex justify-center flex-wrap gap-x-8 gap-y-4 text-sm text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              银保监会持牌
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              银行级数据加密
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              最快3分钟放款
            </span>
          </div>
        </div>
      </section>

      {/* Platform List Section */}
      <section id="popular-platforms" className="container mx-auto px-4 py-16 max-w-5xl -mt-8 relative z-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
            热门信贷产品
          </h2>
          <span className="text-sm text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">数据每日更新</span>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {platforms.map((platform) => (
            <div key={platform.id} className="group flex flex-col md:flex-row bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden">
              
              {/* Product Brand Info */}
              <div className="flex items-center md:w-1/4 mb-6 md:mb-0 relative z-10">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-slate-100 mr-4 flex-shrink-0 flex items-center justify-center overflow-hidden p-1">
                  <Image src={platform.logo} alt={platform.name} width={48} height={48} className="object-contain" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{platform.name}</h3>
                  <div className="flex gap-1.5 mt-1.5 flex-wrap">
                    {platform.tags.map(tag => (
                      <span key={tag} className="text-[11px] bg-slate-50 border border-slate-100 text-slate-500 px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Core Financial Data */}
              <div className="flex flex-col md:flex-row md:w-7/12 justify-between items-start md:items-center mb-6 md:mb-0 gap-6 md:gap-0 px-2 md:px-8 border-y md:border-y-0 md:border-x border-slate-100 py-4 md:py-0 relative z-10">
                <div className="w-full md:w-1/3 text-center md:text-left">
                  <p className="text-xs text-slate-500 mb-1">最高额度 (元)</p>
                  <p className="text-3xl font-bold text-rose-600 tracking-tight font-sans">
                    {platform.max_amount}
                  </p>
                </div>
                <div className="w-full md:w-1/3 text-center md:text-left relative md:after:content-[''] md:after:absolute md:after:left-0 md:after:top-1 md:after:bottom-1 md:after:w-px md:after:bg-slate-100 pl-0 md:pl-6">
                  <p className="text-xs text-slate-500 mb-1">年化利率起</p>
                  <p className="text-xl font-bold text-slate-800">{platform.interest_rate}</p>
                </div>
                <div className="w-full md:w-1/3 text-center md:text-left relative md:after:content-[''] md:after:absolute md:after:left-0 md:after:top-1 md:after:bottom-1 md:after:w-px md:after:bg-slate-100 pl-0 md:pl-6">
                  <p className="text-xs text-slate-500 mb-1">审批速度</p>
                  <p className="text-base font-semibold text-emerald-600">{platform.speed}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:w-2/12 justify-center items-center md:items-end gap-3 pl-0 md:pl-6 relative z-10">
                <a 
                  href={platform.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-blue-600 text-white py-2.5 rounded-lg font-bold shadow-md shadow-blue-600/20 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 transition-all active:scale-95"
                >
                  立即申请
                </a>
                <Link href={`/platforms/${platform.slug}`} className="text-xs text-slate-400 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  产品详情
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}