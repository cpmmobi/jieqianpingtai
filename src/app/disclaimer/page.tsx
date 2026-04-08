import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '免责声明 - 借钱平台网',
  description: '借钱平台网仅提供金融产品广告推荐，不提供借贷服务。在使用本平台前，请仔细阅读本免责声明。',
};

export default function DisclaimerPage() {
  return (
    <main className="container mx-auto px-4 py-16 max-w-4xl min-h-[70vh]">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4 flex items-center gap-3">
          <span className="w-1.5 h-8 bg-red-600 rounded-full inline-block"></span>
          免责声明
        </h1>
        
        <div className="prose prose-blue max-w-none text-slate-700 space-y-6 leading-relaxed text-lg">
          <p className="text-slate-500 italic">
            尊敬的用户，欢迎访问借钱平台网。在您使用本平台提供的各项服务之前，请务必仔细阅读并透彻理解本声明。您的访问或使用行为即视为对本声明全部内容的认可。
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. 平台中立定位</h3>
          <p>
            <strong>借钱平台网仅作为独立第三方的金融信息聚合展示与互联网广告推荐平台。</strong>我们自身不从事任何资金放贷、吸收存款、担保或理财等金融业务，亦不作为信贷资金的提供方或直接参与方。本平台所有贷款产品均由具备合法放贷资质的持牌金融机构提供。
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. 信息的准确性与时效性</h3>
          <p>
            本平台所展示的各项信贷产品信息（包括但不限于最高额度、年化利率、贷款期限、申请条件等）均来源于合作金融机构的公开渠道或官方授权提供。虽然我们已尽最大努力对信息进行严格审核，但由于金融产品的动态变化属性，实际借款条件可能随机构政策调整而变动。<strong>最终放款额度、利率及还款方式，请务必以金融机构最终的审批结果及您与其签订的正式借款合同为准。</strong>
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. 反欺诈与风险提示</h3>
          <p>
            借贷有风险，申请需谨慎。请您根据自身的实际财务状况与还款能力，理性评估借款需求，切勿过度负债。同时，我们郑重提醒您：<strong>任何机构或个人以本平台名义，在放款前要求您支付“前期手续费”、“解冻费”、“包装费”或“保证金”的行为均属电信网络诈骗。</strong>借钱平台网及正规合作机构绝不会在贷款发放前向您收取任何费用。请提高警惕，切勿轻信，以免造成财产损失。
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. 责任限制与豁免</h3>
          <p>
            用户通过本平台点击广告或跳转链接至第三方机构页面进行申请操作，该行为系用户与第三方机构之间的独立民事法律行为。因申请贷款、资质审核、放款、还款及逾期催收等产生的任何争议、纠纷或经济损失，均由提供相关服务的第三方机构独立承担法律责任。<strong>借钱平台网作为纯粹的信息推荐方，对此不承担任何直接、间接、连带或补充赔偿责任。</strong>
          </p>

          <p className="mt-12 text-sm text-slate-400 text-center border-t border-slate-100 pt-8">
            本免责声明的最终解释权归借钱平台网所有。如遇法律法规政策调整，我们将及时更新相关条款。
          </p>
        </div>
      </div>
    </main>
  );
}
