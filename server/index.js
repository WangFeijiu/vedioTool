import express from "express";
import cors from "cors";
import axios from "axios";
import * as cheerio from "cheerio";
import UserAgent from "user-agents";

const app = express();
const PORT = process.env.PORT || 8080;

// 中间件
app.use(cors());
app.use(express.json());

// 随机 User-Agent
const getRandomUserAgent = () => {
    const userAgent = new UserAgent();
    return userAgent.toString();
};

// 抖音视频解析接口
app.get("/api/douyin", async (req, res) => {
    try {
        const { url } = req.query;

        if (!url) {
            return res.status(400).json({
                success: false,
                message: "请提供视频链接",
            });
        }

        // 验证是否是抖音链接
        const douyinRegex = /(douyin\.com|iesdouyin\.com)/;
        if (!douyinRegex.test(url)) {
            return res.status(400).json({
                success: false,
                message: "请输入有效的抖音视频链接",
            });
        }

        console.log("=================================");
        console.log("开始解析抖音视频:", url);

        // 获取真实URL（处理短链接）
        let realUrl = url;
        if (url.includes("v.douyin.com")) {
            try {
                const response = await axios.get(url, {
                    maxRedirects: 5,
                    headers: {
                        "User-Agent": getRandomUserAgent(),
                    },
                });
                realUrl = response.request.res.responseUrl || url;
                console.log("真实URL:", realUrl);
            } catch (error) {
                console.error("获取真实URL失败:", error.message);
            }
        }

        // 请求视频页面
        const headers = {
            "User-Agent": getRandomUserAgent(),
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
            "Accept-Encoding": "gzip, deflate, br",
            Connection: "keep-alive",
            "Upgrade-Insecure-Requests": "1",
            Referer: "https://www.douyin.com/",
        };

        console.log("正在请求页面...");
        const response = await axios.get(realUrl, {
            headers,
            timeout: 15000,
        });

        const html = response.data;
        console.log("页面获取成功，HTML长度:", html.length);

        // 方法1: 尝试从 script 标签中提取 RENDER_DATA
        console.log("尝试方法1: RENDER_DATA...");
        const scriptMatch = html.match(/<script[^>]*id="RENDER_DATA"[^>]*>([\s\S]*?)<\/script>/);

        if (scriptMatch) {
            console.log("找到RENDER_DATA标签");
            try {
                const decoded = decodeURIComponent(scriptMatch[1]);
                console.log("RENDER_DATA解码成功，长度:", decoded.length);
                const jsonData = JSON.parse(decoded);
                const videoData = extractVideoDataFromRenderData(jsonData);

                if (videoData) {
                    console.log("✅ 解析成功 (方法1: RENDER_DATA)");
                    console.log("视频标题:", videoData.title);
                    console.log("作者:", videoData.author);
                    return res.json({
                        success: true,
                        data: videoData,
                    });
                } else {
                    console.log("方法1提取数据失败，尝试其他方法");
                }
            } catch (error) {
                console.error("方法1解析失败:", error.message);
            }
        } else {
            console.log("未找到RENDER_DATA标签");
        }

        // 方法2: 尝试从其他script标签中提取
        console.log("尝试方法2: 提取所有script标签...");
        const allScriptMatches = html.match(/<script[^>]*>([\s\S]*?)<\/script>/g);

        if (allScriptMatches) {
            console.log(`找到 ${allScriptMatches.length} 个script标签`);

            for (let i = 0; i < allScriptMatches.length; i++) {
                const scriptContent = allScriptMatches[i];

                // 检查是否包含视频数据
                if (scriptContent.includes("video") || scriptContent.includes("play_addr") || scriptContent.includes("download_addr")) {
                    console.log(`script标签 ${i} 包含视频相关数据`);

                    try {
                        // 尝试提取JSON数据
                        const jsonMatch = scriptContent.match(/\{[\s\S]*"desc"[\s\S]*?\}/);
                        if (jsonMatch) {
                            const jsonData = JSON.parse(jsonMatch[0]);
                            const videoData = extractVideoDataFromJson(jsonData);

                            if (videoData) {
                                console.log("✅ 解析成功 (方法2: script标签)");
                                return res.json({
                                    success: true,
                                    data: videoData,
                                });
                            }
                        }
                    } catch (error) {
                        console.error(`script标签 ${i} 解析失败:`, error.message);
                    }
                }
            }
        }

        // 方法3: 使用cheerio解析HTML meta标签
        console.log("尝试方法3: meta标签...");
        const $ = cheerio.load(html);

        let videoUrl = $('meta[property="og:video"]').attr("content") || $('meta[itemprop="contentUrl"]').attr("content") || $('meta[name="og:video"]').attr("content");

        let title = $('meta[property="og:title"]').attr("content") || $('meta[itemprop="name"]').attr("content") || $("title").text();

        let author = $('meta[name="author"]').attr("content") || $('meta[property="og:description"]').attr("content");

        let cover = $('meta[property="og:image"]').attr("content") || $('meta[itemprop="thumbnailUrl"]').attr("content");

        console.log("Meta标签提取结果:");
        console.log("  videoUrl:", videoUrl ? videoUrl.substring(0, 50) + "..." : "未找到");
        console.log("  title:", title);
        console.log("  author:", author);
        console.log("  cover:", cover ? cover.substring(0, 50) + "..." : "未找到");

        if (videoUrl) {
            console.log("✅ 解析成功 (方法3: meta标签)");
            return res.json({
                success: true,
                data: {
                    title: title || "抖音视频",
                    author: author || "@抖音用户",
                    cover: cover || "",
                    url: videoUrl,
                    duration: "00:00",
                },
            });
        }

        // 如果所有方法都失败
        console.log("❌ 所有解析方法都失败");
        return res.status(500).json({
            success: false,
            message: "视频解析失败，请检查链接是否正确或稍后重试",
        });
    } catch (error) {
        console.error("=================================");
        console.error("解析错误:", error.message);
        console.error("错误堆栈:", error.stack);
        console.error("=================================");
        return res.status(500).json({
            success: false,
            message: "服务器错误: " + error.message,
        });
    }
});

// 从RENDER_DATA中提取视频数据
function extractVideoDataFromRenderData(jsonData) {
    try {
        const data = jsonData?.app?.videoDetailData?.videoDetails || jsonData?.detail || jsonData?.data?.videoDetailData?.videoDetails;

        if (!data) return null;

        return {
            title: data.desc || "抖音视频",
            author: data.author?.nickname || data.author?.unique_id || "@抖音用户",
            cover: data.video?.cover || data.cover || "",
            url: data.video?.play_addr?.url_list?.[0] || data.video?.download_addr?.url_list?.[0] || data.play_addr?.url_list?.[0] || data.play_url?.[0],
            duration: data.duration ? formatDuration(data.duration / 1000) : "00:00",
        };
    } catch (error) {
        console.error("提取视频数据失败:", error.message);
        return null;
    }
}

// 从JSON数据中提取视频数据
function extractVideoDataFromJson(jsonData) {
    try {
        // 尝试多种可能的路径
        const data = jsonData?.videoDetailData?.videoDetails || jsonData?.app?.videoDetailData?.videoDetails || jsonData;

        if (!data) return null;

        return {
            title: data.desc || "抖音视频",
            author: data.author?.nickname || data.author?.unique_id || "@抖音用户",
            cover: data.video?.cover || data.cover || "",
            url: data.video?.play_addr?.url_list?.[0] || data.video?.download_addr?.url_list?.[0] || data.play_addr?.url_list?.[0] || data.play_url?.[0],
            duration: data.duration ? formatDuration(data.duration / 1000) : "00:00",
        };
    } catch (error) {
        console.error("提取视频数据失败:", error.message);
        return null;
    }
}

// 格式化时长（秒 -> mm:ss）
function formatDuration(seconds) {
    if (!seconds || isNaN(seconds)) return "00:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// 健康检查
app.get("/health", (req, res) => {
    res.json({ status: "ok", message: "服务器运行正常" });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`=================================`);
    console.log(`🚀 视频解析服务器已启动`);
    console.log(`📍 端口: ${PORT}`);
    console.log(`🌐 地址: http://localhost:${PORT}`);
    console.log(`✅ 健康检查: http://localhost:${PORT}/health`);
    console.log(`=================================`);
});
