import Navigation from '@/components/Navigation'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen w-full pt-16 md:pt-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-700">
            {/* Placeholder for hero image */}
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <h2 className="text-5xl md:text-7xl font-light mb-4">摄影作品集</h2>
                <p className="text-xl md:text-2xl font-light tracking-wide">Photography Portfolio</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Works Section */}
        <section className="py-20 px-4 md:px-12 bg-white">
          <h3 className="text-3xl font-light mb-12 text-center">精选作品</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="mt-4">
                  <h4 className="text-lg font-light">作品标题 {item}</h4>
                  <p className="text-sm text-gray-600 mt-1">作品描述</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
