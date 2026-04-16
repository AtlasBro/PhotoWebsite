import Navigation from '@/components/Navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function UrbanPalimpsestPage() {
  const photos = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    src: `/images/photos/urban/urban_${i + 1}.jpg`,
    title: `Photo ${i + 1}`
  }));

  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12">
          <Link href="/projects" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
            ← Back to Projects
          </Link>
          <h1 className="text-4xl font-light mb-4">Urban Palimpsest</h1>
          <p className="text-gray-600 mb-12 max-w-3xl">
            {/* 添加系列描述 */}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl">
            {photos.map((photo) => (
              <div key={photo.id} className="group cursor-pointer">
                <div className="aspect-[2/3] bg-gray-200 overflow-hidden">
                  { <Image
                    src={photo.src}
                    alt={photo.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  /> }
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Photo placeholder
                  </div>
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
