# 视频工具 - Video Tools

一个功能强大的视频处理工具集，支持抖音、TikTok、B站等平台的视频下载和处理功能。

## 功能特性

- 🎬 **抖音无水印下载** - 解析抖音视频链接，获取无水印高清视频
- 🎭 **TikTok视频下载** - 支持TikTok平台视频下载
- 📺 **B站视频下载** - Bilibili视频下载功能
- ✂️ **AI智能剪辑** - 基于AI的视频智能剪辑功能
- 🎨 **精美UI设计** - 现代化界面，支持暗黑模式

## 技术栈

- **前端**: React + TypeScript + Vite
- **UI组件**: Radix UI + Tailwind CSS
- **动画**: Framer Motion
- **后端**: Node.js + Express
- **视频处理**: FFmpeg

## 快速开始

### 环境要求

- Node.js >= 20.16.0
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
# 安装前端依赖
npm install

# 安装后端依赖
cd server
npm install
cd ..
```

### 启动项目

#### 方式一：使用启动脚本（推荐）

Windows系统双击运行 `start.bat` 文件，或执行：

```bash
start.bat
```

#### 方式二：手动启动

**启动后端服务器：**

```bash
cd server
npm start
```

后端将在 `http://localhost:8080` 启动

**启动前端开发服务器：**

```bash
npm run dev
```

前端将在 `http://localhost:5173` 启动

## 项目结构

```
vedioTool/
├── src/                    # 前端源代码
│   ├── components/        # 通用组件
│   │   ├── ui/           # UI组件库
│   │   ├── ParticleBackground.tsx
│   │   └── ScrollReveal.tsx
│   ├── sections/         # 功能模块
│   │   ├── DouyinDownloader.tsx  # 抖音下载
│   │   ├── TiktokDownloader.tsx  # TikTok下载
│   │   ├── BilibiliDownloader.tsx # B站下载
│   │   ├── AITrimmer.tsx         # AI剪辑
│   │   └── ...
│   ├── hooks/            # 自定义Hooks
│   └── main.tsx          # 入口文件
├── server/               # 后端服务
│   ├── index.js         # 主服务器文件
│   ├── package.json     # 后端依赖
│   └── README.md        # 后端文档
├── package.json          # 前端依赖
├── vite.config.ts        # Vite配置
└── start.bat            # 启动脚本
```

## 功能使用说明

### 抖音无水印下载

1. 打开应用，选择"抖音下载"功能
2. 复制抖音视频分享链接
3. 粘贴到输入框中
4. 点击"解析"按钮
5. 等待解析完成后，点击"下载无水印视频"

**支持的链接格式：**

- v.douyin.com/xxxxx
- www.douyin.com/video/xxxxx
- iesdouyin.com/share/video/xxxxx

### TikTok视频下载

1. 选择"TikTok下载"功能
2. 粘贴TikTok视频链接
3. 点击解析并下载

### B站视频下载

1. 选择"B站下载"功能
2. 输入B站视频链接
3. 选择视频质量和格式
4. 点击下载

### AI智能剪辑

1. 选择"AI剪辑"功能
2. 上传视频文件
3. 设置剪辑参数
4. AI自动分析并生成剪辑方案
5. 预览并导出

## 后端API文档

详细的后端API文档请查看 [server/README.md](server/README.md)

### 健康检查

```
GET http://localhost:8080/health
```

### 抖音解析

```
GET http://localhost:8080/api/douyin?url={视频链接}
```

## 开发相关

### 构建生产版本

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

### 预览生产构建

```bash
npm run preview
```

## 故障排查

### 端口被占用

如果 5173 或 8080 端口被占用，可以修改配置：

- **前端端口**: 修改 `vite.config.ts` 添加 `server.port` 配置
- **后端端口**: 修改 `server/index.js` 中的 `PORT` 变量

### 解析失败

1. 确保后端服务正在运行
2. 检查网络连接
3. 确认视频链接格式正确
4. 查看后端控制台日志获取详细错误信息

### CORS错误

确保前端和后端都在运行，并且端口配置正确。

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 GitHub Issue
- 发送邮件至项目维护者

---

**注意**: 本工具仅供学习和个人使用，请勿用于商业用途。使用本工具下载的视频请遵守相关平台的版权政策。
