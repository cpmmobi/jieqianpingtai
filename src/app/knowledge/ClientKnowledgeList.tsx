"use client";

import React, { useState } from 'react';
import Link from 'next/link';

interface KnowledgeItem {
  id: string;
  type: string;
  category: string;
  question: string;
  answer: string;
  source_url: string;
}

export default function ClientKnowledgeList({ data }: { data: KnowledgeItem[] }) {
  const [activeTab, setActiveTab] = useState<string>('all');

  // Extract unique categories
  const categories = [
    { id: 'all', name: '全部问答' },
    ...Array.from(new Set(data.map(item => item.category))).map(cat => {
      const type = data.find(item => item.category === cat)?.type || 'other';
      return { id: type, name: cat };
    })
  ];

  const filteredData = activeTab === 'all' 
    ? data 
    : data.filter(item => item.type === activeTab);

  return (
    <section className="container mx-auto px-4 py-12 max-w-5xl -mt-8 relative z-20">
      
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-5 py-2.5 text-sm font-bold rounded-xl transition-all ${
              activeTab === cat.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-10">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            精选问答专区
          </h2>
          <span className="text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
            当前展示 {filteredData.length} 条内容
          </span>
        </div>
        
        <div className="space-y-8">
          {filteredData.length > 0 ? filteredData.map((item, index) => (
            <div key={item.id} className="group relative">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-sm border border-blue-100 shadow-sm mt-0.5">
                  Q
                </div>
                <div className="flex-1">
                  <Link href={`/knowledge/${item.id}`} className="inline-block">
                    <h3 className="text-[17px] font-bold text-slate-800 mb-2 leading-relaxed group-hover:text-blue-600 transition-colors">
                      {item.question}
                    </h3>
                  </Link>
                  <div className="flex gap-2 mb-4">
                    <span className="text-[11px] bg-slate-50 border border-slate-100 text-slate-500 px-2 py-0.5 rounded-sm">
                      {item.category}
                    </span>
                  </div>
                  
                  <Link href={`/knowledge/${item.id}`} className="block relative bg-slate-50 rounded-xl p-5 border border-slate-100 text-slate-600 text-sm md:text-base leading-relaxed hover:bg-blue-50/50 hover:border-blue-100 transition-all cursor-pointer">
                    <div className="absolute -left-3 top-4 w-0 h-0 border-y-[6px] border-y-transparent border-r-[12px] border-r-slate-50 group-hover:border-r-blue-50/50"></div>
                    <div className="absolute -left-[13px] top-4 w-0 h-0 border-y-[6px] border-y-transparent border-r-[12px] border-r-slate-100 -z-10 group-hover:border-r-blue-100"></div>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs mt-0.5">
                        A
                      </div>
                      <div className="whitespace-pre-wrap flex-1 pt-0.5 line-clamp-3">
                        {item.answer || '点击查看详情...'}
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
              {index < filteredData.length - 1 && (
                <div className="mt-8 border-b border-dashed border-slate-200"></div>
              )}
            </div>
          )) : (
            <div className="py-12 text-center text-slate-500">
              暂无该分类下的问答数据
            </div>
          )}
        </div>
      </div>
    </section>
  );
}