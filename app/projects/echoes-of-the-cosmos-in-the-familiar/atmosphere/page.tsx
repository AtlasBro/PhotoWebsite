import Navigation from '@/components/Navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function AtmospherePage() {
  const photos = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    src: `/images/photos/echoes/atmosphere/atmosphere_${i + 1}.jpg`,
    title: `Photo ${i + 1}`
  }));
  
  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12">
          <Link href="/projects/echoes-of-the-cosmos-in-the-familiar" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
            ← Back to Echoes of the Cosmos in the Familiar
          </Link>
          <h1 className="text-4xl font-light mb-4">Atmosphere</h1>
          <p className="text-gray-600 mb-12 max-w-3xl">
            {/* 添加类型描述 */}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl">
            {photos.map((photo) => (
              <div key={photo.id} className="group cursor-pointer">
                {/* 👇 这里是关键：加上了 Image 组件，3:2 比例不裁剪 */}
                <div className="aspect-[3/2] bg-gray-200 overflow-hidden relative">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>

          {photos.length === 0 && (
            <div className="text-center text-gray-400 py-20">
              暂无照片
            </div>
          )}
        </div>
      </main>
    </>
  )
}