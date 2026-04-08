import React from 'react';
import knowledgeData from '../../../data/knowledge.json';
import ClientKnowledgeList from './ClientKnowledgeList';

export const metadata = {
  title: '金融百科专区 - 借钱平台网',
  description: '为您提供全面的贷款平台、银行卡问答、信用卡问答等贷款相关金融知识，帮助您建立理性借款观念。',
};

export default function KnowledgePage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-slate-50 pb-20">
      {/* Hero Section */}
      <section className="relative w-full bg-slate-900 pt-16 pb-24 text-center text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl tracking-tight">金融百科专区</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
            汇集权威的贷款平台、信用卡分期、银行卡与还款知识，帮您防范金融风险，明明白白借款。
          </p>
        </div>
      </section>

      {/* Client List Section with Tabs */}
      <ClientKnowledgeList data={knowledgeData} />
    </main>
  );
}