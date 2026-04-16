import Navigation from '@/components/Navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function EchoesOfTheCosmosPage() {
  const categories = [
    { name: 'Atmosphere', slug: 'atmosphere' },
    { name: 'Terrain', slug: 'terrain' },
    { name: 'Oceans', slug: 'oceans' },
    { name: 'Flora', slug: 'flora' },
    { name: 'Minerals', slug: 'minerals' },
    { name: 'Light', slug: 'light' },
    { name: 'Artifacts', slug: 'artifacts' },
    { name: 'Epochs', slug: 'epochs' },
  ]

  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12">
          <Link href="/projects" className="text-gray-600 hover:text-gray-900 mb-4 inline-block">
            ← Back to Projects
          </Link>
          <h1 className="text-4xl font-light mb-4">Echoes of the Cosmos in the Familiar</h1>
          <p className="text-gray-600 mb-12 max-w-3xl">
            {/* 添加系列描述 */}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/projects/echoes-of-the-cosmos-in-the-familiar/${category.slug}`}
                className="group"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-500 overflow-hidden">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-300 flex items-center justify-center text-white">
                    <span className="text-xl font-light">{category.name}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
