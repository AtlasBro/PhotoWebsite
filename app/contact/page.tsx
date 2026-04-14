import Navigation from '@/components/Navigation'

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12 max-w-2xl">
          <h1 className="text-4xl font-light mb-12">联系我</h1>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-light mb-6">取得联系</h2>
              <p className="text-gray-700 mb-8">
                如果您对我的作品感兴趣，或有合作意向，欢迎通过以下方式联系我。
              </p>
            </div>

            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-sm text-gray-500 mb-2">邮箱</h3>
                <p className="text-lg">your@email.com</p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-sm text-gray-500 mb-2">微信</h3>
                <p className="text-lg">YourWeChat</p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-sm text-gray-500 mb-2">Instagram</h3>
                <p className="text-lg">@yourinstagram</p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-sm text-gray-500 mb-2">地址</h3>
                <p className="text-lg">中国，城市名</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
