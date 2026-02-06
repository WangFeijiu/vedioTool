# 视频工具箱 - 项目文档

## 项目概述

视频工具箱是一个基于 Web 的免费在线视频处理工具平台，提供多平台视频无水印下载和 AI 智能剪辑功能。项目采用现代化的前端技术栈构建，界面设计精美，用户体验流畅。

### 主要特点

- 🌐 **多平台支持**：支持抖音、TikTok、Bilibili 等主流视频平台
- 🎬 **无水印下载**：一键解析并下载无水印视频
- 🤖 **AI 智能剪辑**：集成 FFmpeg 和 AI 技术，实现智能视频处理
- 📱 **响应式设计**：完美适配桌面端和移动端
- 🎨 **现代化 UI**：采用 Tailwind CSS + Framer Motion 构建，视觉效果出众
- ⚡ **高性能**：基于 Vite 构建，开发和生产环境都具备极快的加载速度

---

## 技术栈

### 前端框架

- **React 19.2.0** - 最新的 React 版本，提供更好的性能和开发体验
- **TypeScript 5.9.3** - 类型安全的 JavaScript 超集

### 构建工具

- **Vite 7.2.4** - 新一代前端构建工具，提供极速的开发服务器启动和热更新
- **@vitejs/plugin-react 5.1.1** - Vite 的 React 插件，支持 Fast Refresh

### UI 框架和样式

- **Tailwind CSS 3.4.19** - 实用优先的 CSS 框架
- **Radix UI** - 无样式、可访问的 UI 组件库
    - 包含大量组件：Dialog, Dropdown, Tabs, Select, Tooltip 等
- **Framer Motion 12.31.1** - React 动画库
- **Lucide React 0.562.0** - 精美的图标库

### 表单处理

- **React Hook Form 7.70.0** - 高性能的表单处理库
- **Zod 4.3.5** - TypeScript 优先的模式验证库
- **@hookform/resolvers 5.2.2** - 集成表单验证

### 视频处理

- **@ffmpeg/ffmpeg 0.12.15** - FFmpeg 的 WebAssembly 版本
- **@ffmpeg/util 0.12.2** - FFmpeg 工具库

### 其他依赖

- **Recharts 2.15.4** - 图表库
- **Sonner 2.0.7** - 优雅的 Toast 通知组件
- **date-fns 4.1.0** - 日期处理库
- **clsx & tailwind-merge** - 样式类名工具

---

## 项目结构

```
vedioTool/
├── public/                 # 静态资源目录
├── src/
│   ├── components/         # 可复用组件
│   │   ├── ui/            # Radix UI 组件封装
│   │   ├── ParticleBackground.tsx  # 粒子背景效果
│   │   └── ScrollReveal.tsx       # 滚动显示动画
│   ├── sections/          # 页面区块组件
│   │   ├── Hero.tsx               # 首页 Hero 区域
│   │   ├── FeatureCards.tsx       # 功能卡片展示
│   │   ├── DouyinDownloader.tsx   # 抖音下载器
│   │   ├── TiktokDownloader.tsx   # TikTok 下载器
│   │   ├── BilibiliDownloader.tsx # B站下载器
│   │   ├── AITrimmer.tsx          # AI 剪辑工具
│   │   └── Footer.tsx             # 页脚
│   ├── hooks/             # 自定义 Hooks
│   │   └── use-mobile.ts          # 移动端检测 Hook
│   ├── lib/               # 工具函数
│   │   └── utils.ts               # 通用工具函数
│   ├── App.tsx            # 主应用组件
│   ├── main.tsx           # 应用入口
│   └── index.css          # 全局样式
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
├── tailwind.config.js     # Tailwind CSS 配置
└── postcss.config.js      # PostCSS 配置
```

---

## 核心功能模块

### 1. 首页 (Home)

**文件**: `src/App.tsx`, `src/sections/Hero.tsx`, `src/sections/FeatureCards.tsx`

**功能描述**:

- 展示平台的主要功能和价值主张
- 提供导航到各个功能模块的入口
- 包含动画效果和视觉设计

**主要特性**:

- 响应式导航栏
- 动画 Hero 区域
- 功能卡片网格布局
- 深色主题配色

### 2. 抖音无水印下载

**文件**: `src/sections/DouyinDownloader.tsx`

**功能描述**:

- 解析抖音视频链接
- 获取无水印视频下载地址
- 支持视频预览

**技术实现**:

- 使用第三方 API: `https://api.oick.cn/douyin/video`
- 备用 API: `https://tenapi.cn/v2/video`
- 支持多种链接格式: `v.douyin.com`, `www.douyin.com`, `iesdouyin.com`

**用户流程**:

1. 用户粘贴抖音视频链接
2. 点击解析按钮
3. 等待 API 返回视频信息
4. 预览视频封面
5. 下载无水印视频或在新窗口打开

### 3. TikTok 无水印下载

**文件**: `src/sections/TiktokDownloader.tsx`

**功能描述**:

- 解析国际版 TikTok 视频链接
- 获取无水印视频下载地址
- 支持海外短剧素材获取

**技术实现**:

- 类似抖音下载器的实现
- 支持国际版 TikTok 链接格式
- 集成相应的解析 API

### 4. Bilibili 无水印下载

**文件**: `src/sections/BilibiliDownloader.tsx`

**功能描述**:

- 解析 B站视频链接
- 支持高清画质解析与下载
- 获取无水印视频

**技术实现**:

- 适配 B站特有的链接格式
- 支持多种画质选择
- 集成 B站解析 API

### 5. AI 智能剪辑

**文件**: `src/sections/AITrimmer.tsx`

**功能描述**:

- 上传视频进行智能处理
- 自动裁剪视频比例
- AI 色彩增强
- 智能去噪
- 音频微调

**技术实现**:

- 使用 `@ffmpeg/ffmpeg` 进行视频处理
- WebAssembly 实现浏览器端视频处理
- 集成 AI 算法进行智能分析

**子功能**:

- 📐 裁剪视频比例 (9:16, 16:9, 1:1 等)
- 🎨 色彩增强 (亮度、对比度、饱和度调整)
- ✨ 智能去噪 (去除视频噪点)
- 🔊 音频微调 (音量、降噪)

---

## 安装和运行

### 环境要求

- **Node.js**: 20.19.0 或 22.12.0+ (当前使用 20.16.0，建议升级)
- **npm**: 10.8.1+
- **包管理器**: npm, yarn, 或 pnpm

### 安装步骤

1. **克隆项目**

```bash
git clone <repository-url>
cd vedioTool
```

2. **安装依赖**

```bash
npm install
```

3. **启动开发服务器**

```bash
npm run dev
```

4. **访问应用**

```
http://localhost:5173
```

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

---

## 开发指南

### 组件开发规范

#### 1. 组件命名

- 使用 PascalCase 命名组件
- 文件名与组件名保持一致
- 例如: `DouyinDownloader.tsx`

#### 2. 类型定义

```typescript
interface ComponentProps {
    // 定义 Props 类型
    onBack: () => void;
    title: string;
}
```

#### 3. 状态管理

```typescript
const [state, setState] = useState<T>(initialValue);
```

#### 4. 使用 UI 组件

```typescript
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
```

### 样式指南

#### 颜色主题

- 主色调: `#fe2c55` (抖音红)
- 辅助色: `#25f4ee` (TikTok 青)
- B站色: `#00a1d6`
- 金色: `#d4a853` (用于强调)
- 背景色: `#0a0a0a` (深色背景)
- 文字色: `#f5f5f5` (主要), `#888888` (次要)

#### 常用类名

```tsx
// 容器
className = "min-h-screen bg-[#0a0a0a]";

// 卡片
className = "bg-[#111111] border border-[#222222] rounded-xl p-6";

// 文字
className = "text-[#f5f5f5]"; // 主要文字
className = "text-[#888888]"; // 次要文字

// 按钮
className = "bg-[#fe2c55] hover:bg-[#ff3d6a] text-white";
```

### API 集成

#### 抖音 API

```typescript
const apiUrl = `https://api.oick.cn/douyin/video?url=${encodeURIComponent(url)}`;
const response = await fetch(apiUrl);
const data = await response.json();
```

#### 错误处理

```typescript
try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("请求失败");
    const data = await response.json();
} catch (error) {
    setError("解析失败，请稍后重试");
}
```

### 动画效果

使用 Framer Motion 添加动画:

```tsx
import { motion } from "framer-motion";

<motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}>
    {/* 内容 */}
</motion.div>;
```

---

## 配置文件说明

### vite.config.ts

- 配置 Vite 插件和构建选项
- 配置路径别名 (`@` 指向 `src` 目录)

### tailwind.config.js

- 配置 Tailwind CSS
- 定义主题颜色
- 配置动画效果

### tsconfig.json

- TypeScript 编译选项
- 路径映射配置
- 严格类型检查

---

## 性能优化

### 已实现的优化

1. **代码分割**: 使用动态导入实现路由级别的代码分割
2. **图片优化**: 使用适当的图片格式和尺寸
3. **懒加载**: 组件和资源的懒加载
4. **缓存策略**: 利用 Vite 的缓存机制

### 建议的优化

1. 添加 Service Worker 实现离线支持
2. 实现资源预加载
3. 使用 Web Workers 处理视频处理任务
4. 优化 bundle 大小

---

## 浏览器兼容性

- **推荐浏览器**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **最低要求**: 支持现代 ES6+ 特性和 WebAssembly

---

## 部署建议

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# 将 dist 目录上传到 Netlify
```

### 自定义服务器

```bash
npm run build
# 将 dist 目录部署到 Nginx/Apache 等
```

---

## 常见问题

### Q1: 开发服务器启动失败

**A**: 检查 Node.js 版本是否符合要求，确保端口 5173 未被占用

### Q2: 视频解析失败

**A**:

- 检查网络连接
- 确认链接格式正确
- 尝试备用 API

### Q3: AI 剪辑功能不可用

**A**: 确保浏览器支持 WebAssembly，使用最新版本的浏览器

### Q4: 构建后样式丢失

**A**: 检查 Tailwind CSS 配置，确保 `content` 选项包含所有文件路径

---

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 许可证

本项目采用 MIT 许可证。

---

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 Issue
- 发送邮件
- 通过社交媒体联系

---

## 更新日志

### v1.0.0 (2026-02-06)

- ✨ 初始版本发布
- 🎬 实现抖音、TikTok、Bilibili 无水印下载
- 🤖 集成 AI 智能剪辑功能
- 🎨 优化 UI 设计和用户体验
- 📱 实现响应式布局

---

## 致谢

感谢以下开源项目和社区：

- React 团队
- Vite 团队
- Tailwind CSS 团队
- Radix UI 团队
- 所有贡献者
