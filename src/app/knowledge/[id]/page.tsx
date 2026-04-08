import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import knowledgeData from '../../../../data/knowledge.json';

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return knowledgeData.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const item = knowledgeData.find((q) => q.id === id);
  if (!item) return { title: '未找到内容' };
  
  return {
    title: `${item.question} - 金融百科 - 借钱平台网`,
    description: item.answer.slice(0, 100) + '...',
  };
}

export default async function KnowledgeDetailPage({ params }: Props) {
  const { id } = await params;
  const item = knowledgeData.find((q) => q.id === id);
  
  if (!item) {
    notFound();
  }

  // Get some related questions from the same category
  const relatedQuestions = knowledgeData
    .filter((q) => q.category === item.category && q.id !== item.id)
    .slice(0, 5);

  return (
    <main className="flex flex-1 flex-col items-center bg-slate-50 pb-20">
      {/* Header Section */}
      <section className="w-full bg-slate-900 pt-12 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <div className="mb-6">
            <Link href="/knowledge" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-sm font-medium transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              返回百科专区
            </Link>
          </div>
          
          <div className="flex gap-2 mb-4">
            <span className="text-xs font-medium text-slate-900 bg-amber-400 px-3 py-1 rounded-sm">
              {item.category}
            </span>
            <span className="text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700 px-3 py-1 rounded-sm">
              问答详情
            </span>
          </div>
          
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
            {item.question}
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container mx-auto px-4 max-w-4xl -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Answer Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
                  A
                </div>
                <h2 className="text-xl font-bold text-slate-900">解答内容</h2>
              </div>
              
              <div className="prose prose-slate prose-lg max-w-none prose-headings:font-semibold prose-a:text-blue-600">
                {(item.answer || '暂无详细解答内容。').split('\n').map((paragraph, index) => (
                  paragraph.trim() ? <p key={index}>{paragraph}</p> : <br key={index} />
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span>本内容仅供参考，不构成具体金融建议</span>
                </div>
              </div>
            </div>
            
            {/* Disclaimer / Safety Alert */}
            <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5 flex items-start gap-4">
              <div className="text-amber-500 mt-0.5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-sm mb-1">风险提示</h4>
                <p className="text-amber-800 text-sm leading-relaxed">
                  借款有风险，贷款需谨慎。请根据个人能力合理借款，理性消费，避免逾期。相关数据及内容仅供参考。
                </p>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                相关问答推荐
              </h3>
              
              <div className="space-y-4">
                {relatedQuestions.length > 0 ? (
                  relatedQuestions.map((q) => (
                    <Link key={q.id} href={`/knowledge/${q.id}`} className="block group">
                      <div className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-2 leading-relaxed">
                        {q.question}
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {q.category}
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-sm text-slate-500">暂无相关推荐</div>
                )}
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-100">
                <Link href="/knowledge" className="block w-full text-center bg-slate-50 hover:bg-slate-100 text-slate-600 text-sm font-medium py-2.5 rounded-lg transition-colors">
                  查看更多百科知识
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}