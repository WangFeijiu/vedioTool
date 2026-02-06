import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Link2, Download, Play, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface TiktokDownloaderProps {
  onBack: () => void;
}

interface VideoInfo {
  title: string;
  author: string;
  cover: string;
  noWatermarkUrl: string;
  watermarkUrl: string;
  duration: string;
  views?: string;
}

export default function TiktokDownloader({ onBack }: TiktokDownloaderProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);

  const parseTiktokUrl = async () => {
    if (!url.trim()) {
      setError('请输入 TikTok 视频链接');
      return;
    }

    // 验证链接格式
    const tiktokRegex = /(tiktok\.com|vt\.tiktok\.com)/;
    if (!tiktokRegex.test(url)) {
      setError('请输入有效的 TikTok 视频链接');
      return;
    }

    setLoading(true);
    setError('');
    setVideoInfo(null);

    try {
      // 使用 TikTok 解析 API (tikwm)
      const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;
      
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data && data.data) {
        const videoData = data.data;
        setVideoInfo({
          title: videoData.title || 'TikTok Video',
          author: videoData.author?.nickname || '@tiktok_user',
          cover: videoData.cover || '',
          noWatermarkUrl: videoData.play || videoData.hdplay || '',
          watermarkUrl: videoData.wmplay || '',
          duration: videoData.duration ? `${videoData.duration}s` : '00:00',
          views: videoData.play_count ? formatNumber(videoData.play_count) : '',
        });
      } else {
        // 尝试备用API
        await tryBackupApi(url);
      }
    } catch (err) {
      await tryBackupApi(url);
    } finally {
      setLoading(false);
    }
  };

  const tryBackupApi = async (videoUrl: string) => {
    try {
      // 备用解析方案
      const backupApi = `https://tenapi.cn/v2/tiktok?url=${encodeURIComponent(videoUrl)}`;
      const response = await fetch(backupApi);
      const data = await response.json();

      if (data.code === 200 && data.data) {
        setVideoInfo({
          title: data.data.title || 'TikTok Video',
          author: data.data.author || '@tiktok_user',
          cover: data.data.cover || '',
          noWatermarkUrl: data.data.url,
          watermarkUrl: data.data.url,
          duration: data.data.duration || '00:00',
        });
      } else {
        setError('解析失败，请检查链接是否正确或稍后重试');
      }
    } catch {
      setError('解析服务暂时不可用，请稍后重试');
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleDownload = () => {
    if (!videoInfo?.noWatermarkUrl) return;
    
    const a = document.createElement('a');
    a.href = videoInfo.noWatermarkUrl;
    a.download = `${videoInfo.title}.mp4`;
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const openVideo = () => {
    if (videoInfo?.noWatermarkUrl) {
      window.open(videoInfo.noWatermarkUrl, '_blank');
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
            <h1 className="text-2xl font-bold text-[#f5f5f5]">TikTok 无水印下载</h1>
            <p className="text-sm text-[#888888]">解析 TikTok 视频链接，获取无水印视频</p>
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
                placeholder="粘贴 TikTok 视频链接... (如: vm.tiktok.com/xxxxx)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && parseTiktokUrl()}
                className="pl-10 bg-[#1a1a1a] border-[#333333] text-[#f5f5f5] placeholder:text-[#555555] focus:border-[#25f4ee]"
              />
            </div>
            <Button
              onClick={parseTiktokUrl}
              disabled={loading}
              className="bg-[#25f4ee] hover:bg-[#3df7f1] text-black"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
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
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#25f4ee]/20 to-[#25f4ee]/5">
                  <Play className="w-16 h-16 text-[#25f4ee]/50" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  onClick={openVideo}
                  className="w-16 h-16 rounded-full bg-[#25f4ee] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <Play className="w-6 h-6 text-black ml-1" />
                </button>
              </div>
              <div className="absolute bottom-3 right-3 flex gap-2">
                {videoInfo.views && (
                  <span className="bg-black/70 px-2 py-1 rounded text-xs text-white">
                    {videoInfo.views} 播放
                  </span>
                )}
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
                  onClick={handleDownload}
                  className="w-full bg-[#25f4ee] hover:bg-[#3df7f1] text-black"
                >
                  <Download className="w-4 h-4 mr-2" />
                  下载无水印视频
                </Button>
                
                <Button
                  onClick={openVideo}
                  variant="outline"
                  className="w-full border-[#333333] text-[#f5f5f5] hover:bg-[#1a1a1a]"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  新窗口打开视频
                </Button>
              </div>

              <Alert className="mt-4 bg-[#25f4ee]/10 border-[#25f4ee]/30">
                <CheckCircle2 className="w-4 h-4 text-[#25f4ee]" />
                <AlertDescription className="text-[#25f4ee] text-sm">
                  视频已解析成功！点击下载按钮保存到本地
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
            <li>• 支持链接格式：tiktok.com / vm.tiktok.com / vt.tiktok.com</li>
            <li>• 复制 TikTok 分享链接，粘贴到上方输入框</li>
            <li>• 点击"解析"按钮，等待解析完成</li>
            <li>• 如果下载失败，请尝试"新窗口打开"后右键保存</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
