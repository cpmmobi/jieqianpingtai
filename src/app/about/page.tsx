import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '平台简介 - 借钱平台网',
  description: '借钱平台网成立于2017年，是国内领先的创新型金融科技信息服务聚合平台，为您提供精准、高效的信贷产品匹配服务。',
};

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl min-h-[70vh]">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4 flex items-center gap-3">
          <span className="w-1.5 h-8 bg-blue-600 rounded-full inline-block"></span>
          平台简介
        </h1>
        
        <div className="prose prose-blue max-w-none text-slate-700 space-y-6 leading-relaxed text-lg">
          <p>
            <strong>借钱平台网（创立于2017年）</strong>是中国领先的创新型金融科技信息服务聚合平台。自成立以来，我们始终秉持“科技让金融更普惠”的初心，依托先进的大数据分析与人工智能算法，致力于打破传统金融信息壁垒，为海量个人用户与小微企业提供精准、高效、安全的信贷产品匹配服务。
          </p>
          <p>
            作为行业前沿的独立第三方中立机构，我们深耕金融信息聚合领域多年，已与国内数十家正规持牌金融机构及知名消费金融平台建立了深度的战略合作关系。通过多维度的风控模型与智能推荐引擎，我们帮助用户在繁杂的金融市场中，快速筛选出额度高、利息低、下款快的合规信贷产品，有效解决资金周转难题。
          </p>
          <p>
            我们坚守客观、公正的立场，<strong>不触碰资金，不干预审批</strong>。借钱平台网纯粹作为一个信息交互的桥梁，以最高标准的数据加密技术保障用户隐私安全，力求打造一个透明、合规、纯净的金融服务信息生态闭环。
          </p>
          <p>
            未来，借钱平台网将继续以用户价值为核心，不断迭代产品技术，优化服务体验，做您身边最值得信赖的金融信息服务智库。
          </p>
        </div>
      </div>
    </main>
  );
}
