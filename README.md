# 留言板 (Guestbook)

一个基于 React + Supabase 构建的现代留言板应用。

## 技术栈

- **前端**: React + TypeScript + Vite
- **UI**: Tailwind CSS + shadcn/ui
- **后端/数据库**: Supabase
- **部署**: Vercel

## 功能特性

- 用户注册和登录
- 发布、编辑、删除留言
- 留言回复功能
- 用户个人中心
- 管理员后台
- IP 限流防刷屏

## 快速开始

### 1. 环境准备

确保已安装 Node.js (>= 18) 和 npm。

### 2. 克隆项目

```bash
git clone <your-repo-url>
cd guestbook
```

### 3. 安装依赖

```bash
npm install
```

### 4. 配置 Supabase

1. 创建 [Supabase](https://supabase.com) 账号
2. 创建新项目
3. 复制项目 URL 和 anon key
4. 创建 `.env.local` 文件：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. 设置数据库

在 Supabase 的 SQL 编辑器中执行 `supabase/schema.sql` 文件中的内容。

### 6. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

## 部署

### Vercel 部署

1. 将项目推送到 GitHub
2. 登录 [Vercel](https://vercel.com)
3. 导入项目
4. 设置环境变量 (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
5. 部署

## 项目结构

```
guestbook/
├── src/
│   ├── components/     # 公共组件
│   ├── pages/          # 页面组件
│   ├── hooks/          # 自定义 Hooks
│   ├── lib/            # 工具函数
│   └── types/          # TypeScript 类型
├── supabase/
│   └── schema.sql      # 数据库 Schema
└── ...
```

## 学习资源

- [React 官方文档](https://react.dev)
- [Supabase 文档](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vercel 部署](https://vercel.com/docs)

## 许可证

MIT
