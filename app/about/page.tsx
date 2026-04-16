import Navigation from '@/components/Navigation'

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12 max-w-4xl">
          <h1 className="text-4xl font-light mb-12">About me</h1>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-300 to-gray-500 mb-6" />
            </div>

            <div className="space-y-6">
              <div>
                {/* <h2 className="text-2xl font-light mb-4">摄影师简介</h2> */}
                <p className="text-gray-700 leading-relaxed">
                  I photograph my thoughts.
                </p>
              </div>

              {/* <div>
                <h3 className="text-xl font-light mb-3">专业领域</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 风光摄影</li>
                  <li>• 人文纪实</li>
                  <li>• 商业摄影</li>
                  <li>• 艺术创作</li>
                </ul>
              </div> */}

              {/* <div>
                <h3 className="text-xl font-light mb-3">联系方式</h3>
                <p className="text-gray-700">Email: your@email.com</p>
                <p className="text-gray-700">微信: YourWeChat</p>
              </div> */}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
