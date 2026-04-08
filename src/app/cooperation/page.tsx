import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '商务合作 - 借钱平台网',
  description: '借钱平台网凭借海量的精准流量与卓越的转化效率，诚邀各类持牌金融机构共谋发展，为您提供定制化的获客解决方案。',
};

export default function CooperationPage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl min-h-[70vh]">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4 flex items-center gap-3">
          <span className="w-1.5 h-8 bg-blue-600 rounded-full inline-block"></span>
          商务合作
        </h1>
        
        <div className="prose prose-blue max-w-none text-slate-700 space-y-6 leading-relaxed text-lg">
          <p>
            <strong>借钱平台网</strong>凭借海量的精准自然流量、深度的用户洞察能力以及卓越的转化效率，现已成为众多正规持牌金融机构信赖的首选增长引擎。
          </p>
          <p>
            我们拥有多维度的场景渗透网络和业内领先的大数据匹配模型，能够为合作伙伴提供定制化的获客解决方案、高曝光度的品牌建设以及精准的营销转化服务。我们的流量来源广泛且质量极高，覆盖全国各地有真实资金周转需求的优质用户群体。
          </p>
          <p>
            我们秉持“开放共赢、合规同行”的商业理念，始终坚持以结果为导向的合作模式。在此，我们诚邀各类<strong>商业银行、消费金融公司、小额贷款公司</strong>及其他具备正规资质的持牌金融机构携手，共谋发展。
          </p>

          <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">联系方式</h3>
            <p className="text-slate-700 mb-6">
              为了确保沟通效率与信息安全，我们的商务合作对接目前仅支持企业邮箱联系。
            </p>
            <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-blue-100 shadow-sm inline-flex">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:hezuo@jieqianpingtai.com" className="text-blue-700 font-bold text-xl hover:underline">
                hezuo@jieqianpingtai.com
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              * 发送邮件时，请在邮件正文中附上贵司的资质证明（如金融许可证或营业执照副本）、产品介绍及具体的合作诉求。我们的商务拓展专家团队将在收到邮件后的1-2个工作日内与您取得联系，推进深度合作评估。
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
