import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Siyu Tang',
  description: '个人摄影作品展示',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
