'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'PROJECTS', href: '/projects' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' },
  ]

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex-col justify-between p-8 z-50">
        <div className="flex flex-col h-full">
          {/* 名字：艺术衬线字体 */}
          <h1 className="text-2xl font-serif mb-20 tracking-wider">Siyu Tang</h1>

          {/* 导航菜单：统一换成优雅艺术字体 */}
          <ul className="space-y-2 font-serif">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-bs tracking-wider hover:text-gray-600 transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* 底部版权：艺术字体 */}
          <div className="mt-auto pt-8 text-sm font-serif text-gray-900 tracking-wider">
            ©2026 Tang Siyu
          </div>
        </div>
      </nav>

      {/* Mobile Top Navigation */}
      <nav className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="flex items-center justify-between p-4">
          <Link href="/" className="text-xl font-serif">Siyu Tang</Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl"
          >
            {isOpen ? '×' : '☰'}
          </button>
        </div>
        {isOpen && (
          <div className="bg-white border-t border-gray-200">
            <ul className="py-4 font-serif">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-4 py-2 text-sm tracking-wider hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </>
  )
}