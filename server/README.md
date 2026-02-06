# 视频解析后端服务

这是一个基于 Node.js + Express 的视频解析后端服务，用于解析抖音视频链接并获取无水印视频。

## 功能特性

- ✅ 纯后端解析，不依赖第三方 API
- ✅ 支持多种解析方法（RENDER_DATA、window.\_DATA、meta标签）
- ✅ 自动处理短链接（v.douyin.com）
- ✅ 随机 User-Agent，模拟真实浏览器
- ✅ CORS 支持，允许前端跨域访问
- ✅ 完整的错误处理和日志记录

## 技术栈

- Node.js
- Express.js
- Axios
- Cheerio（HTML 解析）
- User-Agents（随机 User-Agent）

## 安装依赖

```bash
cd server
npm install
```

## 启动服务器

### 开发模式（支持热重载）

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

服务器将在 `http://localhost:3002` 启动

## API 接口

### 健康检查

```
GET /health
```

返回示例：

```json
{
    "status": "ok",
    "message": "服务器运行正常"
}
```

### 抖音视频解析

```
GET /api/douyin?url={视频链接}
```

参数：

- `url`: 抖音视频链接（必需）

返回示例（成功）：

```json
{
    "success": true,
    "data": {
        "title": "视频标题",
        "author": "@作者",
        "cover": "https://...",
        "url": "https://...",
        "duration": "00:30"
    }
}
```

返回示例（失败）：

```json
{
    "success": false,
    "message": "错误信息"
}
```

## 解析方法

服务器使用三种方法按顺序尝试解析视频：

1. **方法1**: 从 `RENDER_DATA` script 标签中提取
2. **方法2**: 从 `window._DATA` 变量中提取
3. **方法3**: 从 HTML meta 标签中提取

## 环境变量

- `PORT`: 服务器端口（默认：3002）

## 注意事项

- 确保 Node.js 版本 >= 20.16.0
- 某些视频可能因为网络或反爬虫机制解析失败
- 建议在生产环境使用反向代理（如 Nginx）

## 前端集成

前端通过以下方式调用后端 API：

```javascript
const apiUrl = `http://localhost:3002/api/douyin?url=${encodeURIComponent(videoUrl)}`;
const response = await fetch(apiUrl);
const data = await response.json();
```

## 故障排查

### 端口被占用

修改 `server/index.js` 中的 PORT 配置：

```javascript
const PORT = process.env.PORT || 3002;
```

### 解析失败

1. 检查网络连接
2. 确认视频链接格式正确
3. 查看后端控制台日志
4. 尝试更换视频链接测试

### CORS 错误

确保前端和后端都在运行，并且端口配置正确。
