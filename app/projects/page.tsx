import Navigation from '@/components/Navigation'

export default function ProjectsPage() {
  const projects = [
    { id: 1, title: '风景系列', description: '自然风光摄影作品', count: 12 },
    { id: 2, title: '城市印象', description: '城市建筑与街景', count: 18 },
    { id: 3, title: '人文纪实', description: '人物与故事', count: 15 },
    { id: 4, title: '黑白世界', description: '黑白摄影作品', count: 20 },
  ]

  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="py-20 px-4 md:px-12">
          <h1 className="text-4xl font-light mb-12">作品集</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl">
            {projects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="aspect-[16/9] bg-gradient-to-br from-gray-300 to-gray-500 overflow-hidden">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-300 flex items-center justify-center text-white">
                    <span className="text-2xl font-light">{project.title}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-light">{project.title}</h3>
                  <p className="text-gray-600 mt-1">{project.description}</p>
                  <p className="text-sm text-gray-500 mt-2">{project.count} 张照片</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
