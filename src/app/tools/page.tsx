"use client";

import React, { useState } from 'react';

// === 1. 综合贷款计算器组件 ===
const LoanCalculator = () => {
  const [amount, setAmount] = useState<number | ''>(100000);
  const [rate, setRate] = useState<number | ''>(4.5);
  const [months, setMonths] = useState<number | ''>(12);
  const [method, setMethod] = useState<'equal_installment' | 'equal_principal'>('equal_installment');

  const calculate = () => {
    if (!amount || !rate || !months) return null;
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 100 / 12;
    const term = Number(months);

    if (method === 'equal_installment') {
      const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalRepayment = monthlyPayment * term;
      const totalInterest = totalRepayment - principal;
      return {
        monthlyPayment: monthlyPayment.toFixed(2),
        totalInterest: totalInterest.toFixed(2),
        totalRepayment: totalRepayment.toFixed(2),
        firstMonthPayment: monthlyPayment.toFixed(2),
      };
    } else {
      const monthlyPrincipal = principal / term;
      const firstMonthPayment = monthlyPrincipal + principal * monthlyRate;
      const totalInterest = (principal * monthlyRate * (term + 1)) / 2;
      const totalRepayment = principal + totalInterest;
      return {
        monthlyPayment: '逐月递减',
        totalInterest: totalInterest.toFixed(2),
        totalRepayment: totalRepayment.toFixed(2),
        firstMonthPayment: firstMonthPayment.toFixed(2),
      };
    }
  };

  const result = calculate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-7 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">贷款金额</label>
          <div className="relative">
            <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={amount} onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))} placeholder="请输入贷款金额" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">元</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">年化利率</label>
          <div className="relative">
            <input type="number" step="0.01" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={rate} onChange={(e) => setRate(e.target.value === '' ? '' : Number(e.target.value))} placeholder="请输入年化利率" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">%</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">贷款期限</label>
          <div className="relative">
            <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={months} onChange={(e) => setMonths(e.target.value === '' ? '' : Number(e.target.value))} placeholder="请输入贷款期限" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">个月</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3">还款方式</label>
          <div className="flex gap-4">
            <label className={`flex-1 flex items-center justify-center gap-2 py-3 border rounded-xl cursor-pointer transition-all ${method === 'equal_installment' ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}>
              <input type="radio" className="hidden" checked={method === 'equal_installment'} onChange={() => setMethod('equal_installment')} />
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === 'equal_installment' ? 'border-blue-600' : 'border-slate-400'}`}>
                {method === 'equal_installment' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
              </div>
              <span className="font-medium text-sm">等额本息</span>
            </label>
            <label className={`flex-1 flex items-center justify-center gap-2 py-3 border rounded-xl cursor-pointer transition-all ${method === 'equal_principal' ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}>
              <input type="radio" className="hidden" checked={method === 'equal_principal'} onChange={() => setMethod('equal_principal')} />
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === 'equal_principal' ? 'border-blue-600' : 'border-slate-400'}`}>
                {method === 'equal_principal' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
              </div>
              <span className="font-medium text-sm">等额本金</span>
            </label>
          </div>
          <div className="mt-3 p-3 bg-slate-50 rounded-lg text-xs text-slate-500 leading-relaxed border border-slate-100">
            <span className="font-semibold text-slate-700">等额本息：</span>每月还款额固定，适合收入稳定的借款人。<br/>
            <span className="font-semibold text-slate-700">等额本金：</span>每月还本金固定，利息随本金减少而递减，总利息较少，但前期还款压力大。
          </div>
        </div>
      </div>

      <div className="md:col-span-5 relative">
        <div className="sticky top-24 bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/20 overflow-hidden h-full md:h-auto flex flex-col justify-center">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-amber-500 rounded-full blur-3xl opacity-10"></div>
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2 relative z-10">
            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            试算结果预估
          </h3>
          {result ? (
            <div className="space-y-6 relative z-10">
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                <p className="text-sm text-slate-400 mb-2">每月还款 (元)</p>
                <p className="text-3xl font-bold text-amber-400 font-sans tracking-tight">{result.monthlyPayment}</p>
                {method === 'equal_principal' && (
                  <p className="text-xs text-slate-400 mt-2 bg-slate-800 inline-block px-2 py-1 rounded">首月还款 {result.firstMonthPayment} 元，之后逐月递减</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 mb-1">预估总利息 (元)</p>
                  <p className="text-lg font-bold text-rose-400 font-sans">{result.totalInterest}</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 mb-1">累计还款总额 (元)</p>
                  <p className="text-lg font-bold text-white font-sans">{result.totalRepayment}</p>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 text-center mt-4">* 此结果仅供参考，实际还款以金融机构出具的账单为准</div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 py-12 relative z-10 min-h-[200px]">
              <svg className="w-12 h-12 mb-3 text-slate-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <p>请输入完整贷款信息</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// === 2. 提前还款计算器组件 ===
const PrepaymentCalculator = () => {
  const [amount, setAmount] = useState<number | ''>(1000000);
  const [rate, setRate] = useState<number | ''>(4.5);
  const [months, setMonths] = useState<number | ''>(360);
  const [paidMonths, setPaidMonths] = useState<number | ''>(36);
  const [prepayAmount, setPrepayAmount] = useState<number | ''>(100000);
  const [method, setMethod] = useState<'reduce_term' | 'reduce_payment'>('reduce_payment');

  const calculate = () => {
    if (!amount || !rate || !months || !paidMonths || !prepayAmount) return null;
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 100 / 12;
    const term = Number(months);
    const paid = Number(paidMonths);
    const prepay = Number(prepayAmount);

    if (paid >= term) return null; // 已还期数不能大于等于总期数

    // 简单按等额本息计算剩余本金 (粗略估算用于工具展示)
    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    
    // 已经产生的利息和已还本金
    let remainingPrincipal = principal;
    for(let i=0; i<paid; i++) {
        let interest = remainingPrincipal * monthlyRate;
        let principalPaid = monthlyPayment - interest;
        remainingPrincipal -= principalPaid;
    }

    if (prepay >= remainingPrincipal) {
      return { type: 'full', savedInterest: '一次性还清', remainingPrincipal: remainingPrincipal.toFixed(2) };
    }

    const newRemainingPrincipal = remainingPrincipal - prepay;
    let newMonthlyPayment = 0;
    let newTerm = term - paid;
    let savedInterest = 0;
    
    // 原计划总利息
    const originalTotalInterest = monthlyPayment * term - principal;
    // 原计划剩余利息
    const originalRemainingInterest = monthlyPayment * (term - paid) - remainingPrincipal;

    if (method === 'reduce_payment') {
      // 缩短月供，期限不变
      newMonthlyPayment = (newRemainingPrincipal * monthlyRate * Math.pow(1 + monthlyRate, newTerm)) / (Math.pow(1 + monthlyRate, newTerm) - 1);
      const newRemainingInterest = newMonthlyPayment * newTerm - newRemainingPrincipal;
      savedInterest = originalRemainingInterest - newRemainingInterest;
      
      return {
        type: 'partial',
        savedInterest: savedInterest.toFixed(2),
        newMonthlyPayment: newMonthlyPayment.toFixed(2),
        newTerm: newTerm,
        oldMonthlyPayment: monthlyPayment.toFixed(2)
      };
    } else {
      // 缩短期限，月供基本不变 (近似计算)
      // 根据公式: n = log(A / (A - P*r)) / log(1+r)
      const A = monthlyPayment;
      const P = newRemainingPrincipal;
      const r = monthlyRate;
      
      if (A <= P * r) return null; // 月供不足以支付利息，无法计算
      
      const newTermFloat = Math.log(A / (A - P * r)) / Math.log(1 + r);
      newTerm = Math.ceil(newTermFloat); // 向上取整月数
      
      // 实际新的总利息 (按新期限和原月供近似)
      const newRemainingInterest = (monthlyPayment * (newTerm - 1)) + (P * Math.pow(1+r, newTerm-1) - monthlyPayment * ((Math.pow(1+r, newTerm-1) - 1)/r)) * (1+r) - P;
      // 简化计算利息差
      savedInterest = originalRemainingInterest - (monthlyPayment * newTerm - newRemainingPrincipal);

      return {
        type: 'partial',
        savedInterest: savedInterest > 0 ? savedInterest.toFixed(2) : '0.00',
        newMonthlyPayment: monthlyPayment.toFixed(2),
        newTerm: newTerm,
        oldTerm: term - paid
      };
    }
  };

  const result = calculate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-7 space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">原贷款金额</label>
              <div className="relative">
                <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={amount} onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))} />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">元</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">原贷款期限</label>
              <div className="relative">
                <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={months} onChange={(e) => setMonths(e.target.value === '' ? '' : Number(e.target.value))} />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">月</span>
              </div>
            </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">年化利率</label>
              <div className="relative">
                <input type="number" step="0.01" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={rate} onChange={(e) => setRate(e.target.value === '' ? '' : Number(e.target.value))} />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">%</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">已还期数</label>
              <div className="relative">
                <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={paidMonths} onChange={(e) => setPaidMonths(e.target.value === '' ? '' : Number(e.target.value))} />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">月</span>
              </div>
            </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">部分提前还款金额</label>
          <div className="relative">
            <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium text-rose-600 bg-rose-50 focus:bg-white" value={prepayAmount} onChange={(e) => setPrepayAmount(e.target.value === '' ? '' : Number(e.target.value))} placeholder="准备提前还多少钱" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-500 font-medium">元</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3">处理方式 (默认等额本息计算)</label>
          <div className="flex gap-4">
            <label className={`flex-1 flex items-center justify-center gap-2 py-3 border rounded-xl cursor-pointer transition-all ${method === 'reduce_payment' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}>
              <input type="radio" className="hidden" checked={method === 'reduce_payment'} onChange={() => setMethod('reduce_payment')} />
              <span className="font-medium text-sm">期限不变，减少月供</span>
            </label>
            <label className={`flex-1 flex items-center justify-center gap-2 py-3 border rounded-xl cursor-pointer transition-all ${method === 'reduce_term' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}>
              <input type="radio" className="hidden" checked={method === 'reduce_term'} onChange={() => setMethod('reduce_term')} />
              <span className="font-medium text-sm">月供不变，缩短期限</span>
            </label>
          </div>
        </div>
      </div>

      <div className="md:col-span-5 relative">
        <div className="sticky top-24 bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/20 overflow-hidden h-full md:h-auto flex flex-col justify-center">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-600 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-10"></div>
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2 relative z-10">
            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            提前还款效果预估
          </h3>
          {result ? (
            <div className="space-y-6 relative z-10">
              {result.type === 'full' ? (
                <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 backdrop-blur-sm text-center">
                    <p className="text-emerald-400 font-bold text-xl mb-2">剩余本金约为 {result.remainingPrincipal} 元</p>
                    <p className="text-slate-300">您的提前还款金额已足以一次性结清该贷款。</p>
                </div>
              ) : (
                <>
                  <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                    <p className="text-sm text-slate-400 mb-2">预估节省利息 (元)</p>
                    <p className="text-3xl font-bold text-emerald-400 font-sans tracking-tight">{result.savedInterest}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                      <p className="text-xs text-slate-400 mb-1">新月供 (元)</p>
                      <p className="text-lg font-bold text-white font-sans">{result.newMonthlyPayment}</p>
                      {method === 'reduce_payment' && result.oldMonthlyPayment && (
                        <p className="text-[10px] text-slate-500 mt-1 line-through">原 {result.oldMonthlyPayment}</p>
                      )}
                    </div>
                    <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                      <p className="text-xs text-slate-400 mb-1">剩余还款期数</p>
                      <p className="text-lg font-bold text-white font-sans">{result.newTerm} 个月</p>
                      {method === 'reduce_term' && result.oldTerm && (
                        <p className="text-[10px] text-slate-500 mt-1 line-through">原 {result.oldTerm} 个月</p>
                      )}
                    </div>
                  </div>
                </>
              )}
              <div className="text-[10px] text-slate-500 text-center mt-4">* 粗略试算，实际节省利息以银行提前还款试算单为准</div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 py-12 relative z-10 min-h-[200px]">
              <p>请输入原贷款及提前还款信息</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// === 3. 信用卡分期计算器组件 ===
const CreditCardCalculator = () => {
  const [amount, setAmount] = useState<number | ''>(10000);
  const [rate, setRate] = useState<number | ''>(0.6); // 每月手续费率
  const [months, setMonths] = useState<number | ''>(12);

  const calculate = () => {
    if (!amount || !rate || !months) return null;
    const principal = Number(amount);
    const monthlyFeeRate = Number(rate) / 100;
    const term = Number(months);

    // 信用卡分期通常是等本等息（每期本金 = 总额/期数，每期手续费 = 总额*月费率）
    const monthlyPrincipal = principal / term;
    const monthlyFee = principal * monthlyFeeRate;
    const monthlyPayment = monthlyPrincipal + monthlyFee;
    
    const totalFee = monthlyFee * term;
    const totalRepayment = principal + totalFee;
    
    // 实际年化利率 IRR 粗略估算公式: 年化 ≈ 月费率 * 12 * 24 / (期数 + 1)
    // 这里用一个经验公式展示，真实的 IRR 需要迭代计算
    const approximateIRR = (monthlyFeeRate * 12 * 24 / (term + 1)) * 100;

    return {
      monthlyPayment: monthlyPayment.toFixed(2),
      monthlyFee: monthlyFee.toFixed(2),
      totalFee: totalFee.toFixed(2),
      totalRepayment: totalRepayment.toFixed(2),
      approximateIRR: approximateIRR.toFixed(2)
    };
  };

  const result = calculate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-7 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">分期总金额</label>
          <div className="relative">
            <input type="number" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={amount} onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))} placeholder="请输入分期金额" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">元</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">分期期数</label>
          <div className="relative">
            <select className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white appearance-none" value={months} onChange={(e) => setMonths(Number(e.target.value))}>
              <option value="3">3期</option>
              <option value="6">6期</option>
              <option value="12">12期</option>
              <option value="24">24期</option>
              <option value="36">36期</option>
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium pointer-events-none">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">单期手续费率</label>
          <div className="relative">
            <input type="number" step="0.01" className="w-full pl-4 pr-12 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all text-slate-900 font-medium bg-slate-50 focus:bg-white" value={rate} onChange={(e) => setRate(e.target.value === '' ? '' : Number(e.target.value))} placeholder="如: 0.6" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">%</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">注：信用卡分期通常按每期收取固定比例手续费计算。</p>
        </div>
      </div>

      <div className="md:col-span-5 relative">
        <div className="sticky top-24 bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/20 overflow-hidden h-full md:h-auto flex flex-col justify-center">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-rose-500 rounded-full blur-3xl opacity-10"></div>
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2 relative z-10">
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
            分期成本分析
          </h3>
          {result ? (
            <div className="space-y-6 relative z-10">
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 backdrop-blur-sm">
                <p className="text-sm text-slate-400 mb-2">每期应还总额 (元)</p>
                <p className="text-3xl font-bold text-purple-400 font-sans tracking-tight">{result.monthlyPayment}</p>
                <p className="text-xs text-slate-400 mt-2">含本金 + 每期手续费 {result.monthlyFee} 元</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 mb-1">总手续费 (元)</p>
                  <p className="text-lg font-bold text-rose-400 font-sans">{result.totalFee}</p>
                </div>
                <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
                  <p className="text-xs text-slate-400 mb-1">折算实际年化</p>
                  <p className="text-lg font-bold text-white font-sans">约 {result.approximateIRR}%</p>
                </div>
              </div>
              <div className="text-[10px] text-rose-400/80 bg-rose-900/20 p-2 rounded border border-rose-900/30">
                注意：信用卡分期表面费率看似很低，但由于本金在逐月减少，而手续费一直按总额收取，实际年化利率远高于表面费率！
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 py-12 relative z-10 min-h-[200px]">
              <p>请输入分期金额及费率</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// === 主页面入口 ===
export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'loan' | 'prepay' | 'credit'>('loan');

  return (
    <main className="flex flex-1 flex-col items-center bg-slate-50 pb-20">
      {/* Hero Section */}
      <section className="relative w-full bg-slate-900 pt-16 pb-20 text-center text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl tracking-tight">金融计算工具箱</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
            提供房贷、提前还款、信用卡分期等多种金融计算工具，看清真实成本，明明白白借款。
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-4 py-8 max-w-5xl -mt-12 relative z-20">
        
        {/* Tool Navigation Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar mb-6 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
            <button 
                onClick={() => setActiveTab('loan')}
                className={`flex-1 min-w-[120px] py-3 px-4 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'loan' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'}`}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                综合贷款计算
            </button>
            <button 
                onClick={() => setActiveTab('prepay')}
                className={`flex-1 min-w-[120px] py-3 px-4 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'prepay' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600'}`}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                提前还款计算
            </button>
            <button 
                onClick={() => setActiveTab('credit')}
                className={`flex-1 min-w-[120px] py-3 px-4 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'credit' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50 hover:text-purple-600'}`}
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                信用卡分期测算
            </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-10">
            {activeTab === 'loan' && <LoanCalculator />}
            {activeTab === 'prepay' && <PrepaymentCalculator />}
            {activeTab === 'credit' && <CreditCardCalculator />}
          </div>
        </div>
      </section>
    </main>
  );
}