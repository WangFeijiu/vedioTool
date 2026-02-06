import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Link2, Download, Play, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface BilibiliDownloaderProps {
  onBack: () => void;
}

interface VideoInfo {
  title: string;
  author: string;
  cover: string;
  videoUrl: string;
  duration: string;
  quality: string;
  bvid: string;
  cid?: string;
}

export default function BilibiliDownloader({ onBack }: BilibiliDownloaderProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);

  const parseBilibiliUrl = async () => {
    if (!url.trim()) {
      setError('请输入 B站视频链接');
      return;
    }

    // 验证链接格式
    const biliRegex = /(bilibili\.com|b23\.tv)/;
    if (!biliRegex.test(url)) {
      setError('请输入有效的 B站视频链接');
      return;
    }

    setLoading(true);
    setError('');
    setVideoInfo(null);

    try {
      // 提取 BV 号
      const bvidMatch = url.match(/BV[a-zA-Z0-9]+/);
      const bvid = bvidMatch ? bvidMatch[0] : '';

      if (!bvid) {
        // 如果是短链接，尝试解析
        await resolveShortUrl(url);
        return;
      }

      // 使用 B站 API 获取视频信息
      const apiUrl = `https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`;
      
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data && data.data) {
        const videoData = data.data;
        setVideoInfo({
          title: videoData.title || 'B站视频',
          author: videoData.owner?.name || '@UP主',
          cover: videoData.pic || '',
          videoUrl: `https://www.bilibili.com/video/${bvid}`,
          duration: formatDuration(videoData.duration),
          quality: '1080P',
          bvid: bvid,
          cid: videoData.cid?.toString(),
        });
      } else {
        setError('解析失败，请检查链接是否正确');
      }
    } catch (err) {
      setError('解析服务暂时不可用，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const resolveShortUrl = async (shortUrl: string) => {
    try {
      // 尝试使用备用API解析短链接
      const apiUrl = `https://tenapi.cn/v2/bilibili?url=${encodeURIComponent(shortUrl)}`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data.code === 200 && data.data) {
        setVideoInfo({
          title: data.data.title || 'B站视频',
          author: data.data.author || '@UP主',
          cover: data.data.cover || '',
          videoUrl: data.data.url || shortUrl,
          duration: data.data.duration || '00:00',
          quality: '1080P',
          bvid: '',
        });
      } else {
        setError('短链接解析失败，请使用完整链接');
      }
    } catch {
      setError('短链接解析失败，请使用完整链接');
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const openVideo = () => {
    if (videoInfo?.videoUrl) {
      window.open(videoInfo.videoUrl, '_blank');
    }
  };

  const openDownloadTool = () => {
    // 打开第三方B站下载工具
    if (videoInfo?.bvid) {
      window.open(`https://xbeibeix.com/api/bilibili.php?url=https://www.bilibili.com/video/${videoInfo.bvid}`, '_blank');
    } else if (videoInfo?.videoUrl) {
      window.open(`https://xbeibeix.com/api/bilibili.php?url=${encodeURIComponent(videoInfo.videoUrl)}`, '_blank');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-[#888888] hover:text-[#f5f5f5]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-[#f5f5f5]">B站无水印下载</h1>
            <p className="text-sm text-[#888888]">解析哔哩哔哩视频链接，获取高清视频</p>
          </div>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#111111] border border-[#222222] rounded-xl p-6 mb-6"
        >
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555555]" />
              <Input
                placeholder="粘贴 B站视频链接... (如: bilibili.com/video/BVxxxxx)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && parseBilibiliUrl()}
                className="pl-10 bg-[#1a1a1a] border-[#333333] text-[#f5f5f5] placeholder:text-[#555555] focus:border-[#00a1d6]"
              />
            </div>
            <Button
              onClick={parseBilibiliUrl}
              disabled={loading}
              className="bg-[#00a1d6] hover:bg-[#00b4e6] text-white"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  解析中
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  解析
                </span>
              )}
            </Button>
          </div>

          {error && (
            <Alert className="mt-4 bg-red-500/10 border-red-500/30">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <AlertDescription className="text-red-400">{error}</AlertDescription>
            </Alert>
          )}
        </motion.div>

        {/* Video Info */}
        {videoInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#111111] border border-[#222222] rounded-xl overflow-hidden"
          >
            {/* Video Preview */}
            <div className="aspect-video bg-[#0a0a0a] relative">
              {videoInfo.cover ? (
                <img
                  src={videoInfo.cover}
                  alt={videoInfo.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#00a1d6]/20 to-[#00a1d6]/5">
                  <Play className="w-16 h-16 text-[#00a1d6]/50" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  onClick={openVideo}
                  className="w-16 h-16 rounded-full bg-[#00a1d6] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <Play className="w-6 h-6 text-white ml-1" />
                </button>
              </div>
              <div className="absolute bottom-3 right-3 flex gap-2">
                <span className="bg-[#00a1d6] px-2 py-1 rounded text-xs text-white">
                  {videoInfo.quality}
                </span>
                {videoInfo.duration && videoInfo.duration !== '00:00' && (
                  <span className="bg-black/70 px-2 py-1 rounded text-xs text-white">
                    {videoInfo.duration}
                  </span>
                )}
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-[#f5f5f5] mb-1 line-clamp-2">{videoInfo.title}</h3>
              <p className="text-sm text-[#888888] mb-4">{videoInfo.author}</p>

              {/* Download Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={openDownloadTool}
                  className="w-full bg-[#00a1d6] hover:bg-[#00b4e6] text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  打开下载工具
                </Button>
                
                <Button
                  onClick={openVideo}
                  variant="outline"
                  className="w-full border-[#333333] text-[#f5f5f5] hover:bg-[#1a1a1a]"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  在B站观看
                </Button>
              </div>

              <Alert className="mt-4 bg-[#00a1d6]/10 border-[#00a1d6]/30">
                <CheckCircle2 className="w-4 h-4 text-[#00a1d6]" />
                <AlertDescription className="text-[#00a1d6] text-sm">
                  由于B站视频下载需要特殊处理，请点击"打开下载工具"使用第三方服务下载
                </AlertDescription>
              </Alert>
            </div>
          </motion.div>
        )}

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-[#111111] border border-[#222222] rounded-xl p-4"
        >
          <h4 className="text-sm font-medium text-[#f5f5f5] mb-2">使用说明</h4>
          <ul className="text-xs text-[#666666] space-y-1">
            <li>• 支持链接格式：bilibili.com/video/BVxxxxx / b23.tv/xxxxx</li>
            <li>• 复制B站视频链接，粘贴到上方输入框</li>
            <li>• 点击"解析"按钮获取视频信息</li>
            <li>• 点击"打开下载工具"使用第三方下载服务</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
