import Navigation from '@/components/Navigation'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="md:ml-64 min-h-screen relative">
        
        {/* 静态大图区域 */}
        <section className="relative h-screen w-full pt-16 md:pt-0 bg-white">
          {/* 静态大图（完整显示 + 不裁切 + 无左右空白）*/}
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/images/photos/5.jpg"
              alt="Photography"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* 遮罩层（可删） */}
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </section>
      </main>
    </>
  )
}