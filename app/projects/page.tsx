import Navigation from '@/components/Navigation'
import Link from 'next/link'
import Image from 'next/image'

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: 'Echoes of the Cosmos in the Familiar',
      description: '',
      slug: 'echoes-of-the-cosmos-in-the-familiar',
      coverImage: '/images/photos/echoes/echoes-cover.jpg' // 添加你的封面图路径
    },
    {
      id: 2,
      title: 'Urban Palimpsest: Textures of the Metropolis',
      description: '',
      slug: 'urban-palimpsest',
      coverImage: '/images/photos/urban/urban_18.jpg' // 添加你的封面图路径
    },
  ]

  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12">
          <h1 className="text-4xl font-light mb-12">Projects</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.slug}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-[3/2] bg-gradient-to-br from-gray-300 to-gray-500 overflow-hidden relative">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-300 flex items-center justify-center text-white">
                        <span className="text-2xl font-light">{project.title}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <h3 className="text-xl font-light">{project.title}</h3>
                    <p className="text-gray-600 mt-1">{project.description}</p>
                    {/* <p className="text-sm text-gray-500 mt-2">{project.count} 张照片</p> */}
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
