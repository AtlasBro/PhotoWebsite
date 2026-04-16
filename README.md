# 摄影作品集网站

基于 Next.js 和 Tailwind CSS 构建的现代摄影作品集网站。

## 功能特点

- 响应式设计，支持桌面端和移动端
- 侧边栏导航（桌面端）和顶部导航（移动端）
- 首页展示精选作品
- 作品集分类展示
- 关于页面
- 联系页面

## 技术栈

- Next.js 24
- React 19
- TypeScript
- Tailwind CSS 4

## 开始使用

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
├── app/                    # Next.js App Router 页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── projects/          # 作品集页面
│   ├── about/             # 关于页面
│   └── contact/           # 联系页面
├── components/            # React 组件
│   └── Navigation.tsx     # 导航组件
├── public/                # 静态资源
└── tailwind.config.js     # Tailwind 配置
```

## 自定义

1. 修改 `components/Navigation.tsx` 中的 "Your Name" 为您的名字
2. 在 `public/` 目录添加您的照片
3. 更新各页面的内容和样式
4. 在 `app/page.tsx` 中替换占位图片为真实作品

## 部署

推荐使用 [Vercel](https://vercel.com) 部署，一键部署 Next.js 应用。
