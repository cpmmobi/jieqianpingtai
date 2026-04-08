import platforms from "../../../data/platforms.json";
import Image from "next/image";
import Link from "next/link";

export default function PlatformsPage() {
  return (
    <main className="container mx-auto px-4 py-12 max-w-6xl flex flex-col md:flex-row gap-8">
      {/* 左侧筛选器 */}
      <aside className="w-full md:w-1/4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
        <h2 className="text-xl font-bold mb-6 text-gray-900">智能筛选</h2>
        
        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">借款额度</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>1万以内 (小额极速)</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>1-5万 (日常周转)</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>5万以上 (大额经营)</span>
            </label>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">平台特色</h3>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>新人免息</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>不查征信</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="rounded text-blue-600" />
              <span>秒批下款</span>
            </label>
          </div>
        </div>

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          应用筛选
        </button>
      </aside>

      {/* 右侧列表 */}
      <section className="w-full md:w-3/4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">全部借款平台 ({platforms.length})</h1>
          <select className="border-gray-200 rounded-lg text-sm text-gray-600 py-2 px-4 outline-none focus:ring-2 focus:ring-blue-500">
            <option>默认排序 (推荐)</option>
            <option>通过率从高到低</option>
            <option>额度从高到低</option>
            <option>利率从低到高</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map((platform) => (
            <div key={platform.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <Image src={platform.logo} alt={platform.name} width={48} height={48} className="rounded-lg mr-4" />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{platform.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{platform.speed}</p>
                  </div>
                </div>
                <div className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs font-semibold">
                  还款方式 {platform.payment_method}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-center bg-gray-50 p-3 rounded-lg">
                <div>
                  <p className="text-xs text-gray-500">最高额度(元)</p>
                  <p className="text-lg font-bold text-red-500">{platform.max_amount}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">年化利率(起)</p>
                  <p className="text-lg font-bold text-gray-900">{platform.interest_rate}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <a 
                  href={platform.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  去借钱
                </a>
                <Link 
                  href={`/platforms/${platform.slug}`}
                  className="flex-1 text-center bg-white text-blue-600 border border-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  看评测
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}