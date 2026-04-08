import { notFound } from "next/navigation";
import Image from "next/image";
import platforms from "../../../../data/platforms.json";

// 这是为了在构建时生成所有已知的静态页面，提升 SEO
export function generateStaticParams() {
  return platforms.map((platform) => ({
    slug: platform.slug,
  }));
}

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const platform = platforms.find((p) => p.slug === resolvedParams.slug);

  if (!platform) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      {/* 平台头部信息 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="flex items-center mb-6 md:mb-0">
            <Image
              src={platform.logo}
              alt={platform.name}
              width={80}
              height={80}
              className="rounded-xl mr-6"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{platform.name}</h1>
              <p className="text-gray-500">{platform.description}</p>
            </div>
          </div>
          <a
            href={platform.apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
          >
            马上借款
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-500 mb-1">最高额度</p>
            <p className="text-2xl font-bold text-red-500">{platform.max_amount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">年化利率(起)</p>
            <p className="text-xl font-bold text-gray-900">{platform.interest_rate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">审批速度</p>
            <p className="text-xl font-bold text-gray-900">{platform.speed}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">还款方式</p>
            <p className="text-xl font-bold text-green-500">{platform.payment_method}</p>
          </div>
        </div>
      </div>

      {/* 详细内容区 */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-3">申请条件</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>{platform.requirements}</li>
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold mb-4 border-l-4 border-blue-600 pl-3">产品特点</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {platform.details.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-4">平台标签</h3>
            <div className="flex flex-wrap gap-2">
              {platform.tags.map((tag) => (
                <span key={tag} className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm border border-blue-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
