import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Upload, 
  Scissors, 
  Palette, 
  Sparkles, 
  Volume2,
  Play,
  Pause,
  Download,
  CheckCircle2,
  RotateCcw,
  Loader2,
  Film
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

interface AITrimmerProps {
  onBack: () => void;
}

interface ProcessingOptions {
  cropRatio: boolean;
  colorEnhance: boolean;
  denoise: boolean;
  audioTune: boolean;
}

export default function AITrimmer({ onBack }: AITrimmerProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [processedUrl, setProcessedUrl] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ffmpegLoaded, setFfmpegLoaded] = useState(false);
  const [ffmpegLoading, setFfmpegLoading] = useState(true);
  const [options, setOptions] = useState<ProcessingOptions>({
    cropRatio: true,
    colorEnhance: true,
    denoise: false,
    audioTune: false,
  });
  const [cropRatio, setCropRatio] = useState('16:9');
  const [statusMsg, setStatusMsg] = useState('');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ffmpegRef = useRef<FFmpeg | null>(null);

  // 加载 FFmpeg
  useEffect(() => {
    const loadFFmpeg = async () => {
      try {
        setStatusMsg('正在加载视频处理引擎...');
        const ffmpeg = new FFmpeg();
        
        // 加载 FFmpeg core
        const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
        await ffmpeg.load({
          coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
          wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
        });
        
        ffmpegRef.current = ffmpeg;
        setFfmpegLoaded(true);
        setFfmpegLoading(false);
        setStatusMsg('');
      } catch (error) {
        console.error('FFmpeg加载失败:', error);
        setFfmpegLoading(false);
        setStatusMsg('视频处理引擎加载失败，请刷新页面重试');
      }
    };

    loadFFmpeg();
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      // 检查文件大小 (最大 100MB)
      if (file.size > 100 * 1024 * 1024) {
        setStatusMsg('文件大小超过100MB限制');
        return;
      }
      
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setProcessedUrl('');
      setIsProcessed(false);
      setProgress(0);
      setStatusMsg('');
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      if (file.size > 100 * 1024 * 1024) {
        setStatusMsg('文件大小超过100MB限制');
        return;
      }
      
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setProcessedUrl('');
      setIsProcessed(false);
      setProgress(0);
      setStatusMsg('');
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const processVideo = async () => {
    if (!videoFile || !ffmpegRef.current) return;

    const ffmpeg = ffmpegRef.current;
    setIsProcessing(true);
    setProgress(0);
    setStatusMsg('正在处理视频...');

    try {
      const inputName = 'input.mp4';
      const outputName = 'output.mp4';

      // 写入输入文件
      setStatusMsg('正在读取视频...');
      const fileData = await fetchFile(videoFile);
      await ffmpeg.writeFile(inputName, fileData);

      // 构建 FFmpeg 命令
      const args: string[] = ['-i', inputName];

      // 视频编码器
      args.push('-c:v', 'libx264');
      
      // 音频编码器
      args.push('-c:a', 'aac');

      // 裁剪比例
      if (options.cropRatio) {
        setStatusMsg('正在裁剪视频比例...');
        let cropFilter = '';
        switch (cropRatio) {
          case '16:9':
            cropFilter = 'crop=ih*16/9:ih';
            break;
          case '9:16':
            cropFilter = 'crop=iw:iw*16/9';
            break;
          case '1:1':
            cropFilter = 'crop=min(iw\,ih):min(iw\,ih)';
            break;
          case '4:3':
            cropFilter = 'crop=ih*4/3:ih';
            break;
        }
        if (cropFilter) {
          args.push('-vf', cropFilter);
        }
      }

      // 色彩增强
      if (options.colorEnhance) {
        setStatusMsg('正在增强色彩...');
        const currentVf = args.includes('-vf') ? args[args.indexOf('-vf') + 1] : '';
        const colorFilter = 'eq=contrast=1.1:saturation=1.2:brightness=0.05';
        if (currentVf) {
          args[args.indexOf('-vf') + 1] = `${currentVf},${colorFilter}`;
        } else {
          args.push('-vf', colorFilter);
        }
      }

      // 智能去噪
      if (options.denoise) {
        setStatusMsg('正在去噪处理...');
        const currentVf = args.includes('-vf') ? args[args.indexOf('-vf') + 1] : '';
        const denoiseFilter = 'hqdn3d=4:4:3:3';
        if (currentVf) {
          args[args.indexOf('-vf') + 1] = `${currentVf},${denoiseFilter}`;
        } else {
          args.push('-vf', denoiseFilter);
        }
      }

      // 音频微调
      if (options.audioTune) {
        setStatusMsg('正在优化音频...');
        args.push('-af', 'volume=1.2,dynaudnorm');
      }

      // 输出设置
      args.push('-preset', 'fast');
      args.push('-crf', '23');
      args.push('-movflags', '+faststart');
      args.push('-y', outputName);

      // 执行处理
      setStatusMsg('正在编码视频...');
      await ffmpeg.exec(args);

      // 读取输出文件
      setStatusMsg('正在生成结果...');
      const outputData = await ffmpeg.readFile(outputName);
      const outputBlob = new Blob([outputData as unknown as BlobPart], { type: 'video/mp4' });
      const outputUrl = URL.createObjectURL(outputBlob);
      
      setProcessedUrl(outputUrl);
      setIsProcessed(true);
      setStatusMsg('处理完成！');

      // 清理临时文件
      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputName);

    } catch (error) {
      console.error('处理失败:', error);
      setStatusMsg('处理失败，请重试');
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  };

  const reset = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setVideoFile(null);
    setVideoUrl('');
    setProcessedUrl('');
    setIsProcessed(false);
    setProgress(0);
    setStatusMsg('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownload = () => {
    if (processedUrl) {
      const a = document.createElement('a');
      a.href = processedUrl;
      a.download = `processed_${videoFile?.name || 'video.mp4'}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  // 加载状态
  if (ffmpegLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-gold animate-spin mx-auto mb-4" />
          <p className="text-[#888888]">正在加载视频处理引擎...</p>
          <p className="text-xs text-[#555555] mt-2">首次加载可能需要一些时间</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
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
            <h1 className="text-2xl font-bold text-[#f5f5f5]">AI 智能修剪</h1>
            <p className="text-sm text-[#888888]">使用 FFmpeg 在浏览器中处理视频</p>
          </div>
        </motion.div>

        {/* Status Message */}
        {statusMsg && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-[#1a1a1a] border border-[#333333] rounded-lg"
          >
            <p className="text-sm text-[#888888]">{statusMsg}</p>
          </motion.div>
        )}

        {/* Upload Area */}
        {!videoFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#111111] border-2 border-dashed border-[#333333] rounded-xl p-12 text-center hover:border-gold/50 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-gold" />
            </div>
            <h3 className="text-lg font-semibold text-[#f5f5f5] mb-2">
              点击或拖拽上传视频
            </h3>
            <p className="text-sm text-[#666666] mb-2">
              支持 MP4、MOV、WebM 格式
            </p>
            <p className="text-xs text-[#444444]">
              最大 100MB
            </p>
          </motion.div>
        )}

        {/* Video Preview & Options */}
        {videoFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Video Player */}
            <div className="bg-[#111111] border border-[#222222] rounded-xl overflow-hidden">
              <div className="aspect-video bg-black relative">
                <video
                  ref={videoRef}
                  src={isProcessed ? processedUrl : videoUrl}
                  className="w-full h-full object-contain"
                  onEnded={() => setIsPlaying(false)}
                  controls={isProcessed}
                />
                {!isProcessed && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {!isPlaying && (
                      <button
                        onClick={togglePlay}
                        className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center pointer-events-auto hover:scale-110 transition-transform"
                      >
                        <Play className="w-6 h-6 text-black ml-1" />
                      </button>
                    )}
                  </div>
                )}
                {!isProcessed && isPlaying && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center">
                      <Pause className="w-6 h-6 text-white" />
                    </div>
                  </button>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 border-t border-[#222222]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Film className="w-5 h-5 text-gold" />
                    <div>
                      <p className="text-sm text-[#f5f5f5] font-medium truncate max-w-[200px] sm:max-w-[300px]">
                        {videoFile.name}
                      </p>
                      <p className="text-xs text-[#666666]">
                        {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={reset}
                    className="text-[#888888] hover:text-[#f5f5f5]"
                  >
                    <RotateCcw className="w-4 h-4 mr-1" />
                    重新上传
                  </Button>
                </div>
              </div>
            </div>

            {/* Processing Options */}
            {!isProcessed && !isProcessing && (
              <div className="bg-[#111111] border border-[#222222] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#f5f5f5] mb-4">处理选项</h3>

                {/* Crop Ratio */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                        <Scissors className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <Label className="text-[#f5f5f5]">裁剪视频比例</Label>
                        <p className="text-xs text-[#666666]">调整输出视频的宽高比</p>
                      </div>
                    </div>
                    <Switch
                      checked={options.cropRatio}
                      onCheckedChange={(checked) =>
                        setOptions({ ...options, cropRatio: checked })
                      }
                    />
                  </div>

                  {options.cropRatio && (
                    <div className="pl-13 ml-12">
                      <div className="flex gap-2 flex-wrap">
                        {['16:9', '9:16', '1:1', '4:3'].map((ratio) => (
                          <button
                            key={ratio}
                            onClick={() => setCropRatio(ratio)}
                            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                              cropRatio === ratio
                                ? 'bg-gold text-black'
                                : 'bg-[#1a1a1a] text-[#888888] hover:text-[#f5f5f5]'
                            }`}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Color Enhance */}
                <div className="flex items-center justify-between py-3 border-t border-[#222222]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Palette className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <Label className="text-[#f5f5f5]">色彩增强</Label>
                      <p className="text-xs text-[#666666]">自动优化视频色彩和对比度</p>
                    </div>
                  </div>
                  <Switch
                    checked={options.colorEnhance}
                    onCheckedChange={(checked) =>
                      setOptions({ ...options, colorEnhance: checked })
                    }
                  />
                </div>

                {/* Denoise */}
                <div className="flex items-center justify-between py-3 border-t border-[#222222]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <Label className="text-[#f5f5f5]">智能去噪</Label>
                      <p className="text-xs text-[#666666]">减少视频噪点，提升画质</p>
                    </div>
                  </div>
                  <Switch
                    checked={options.denoise}
                    onCheckedChange={(checked) =>
                      setOptions({ ...options, denoise: checked })
                    }
                  />
                </div>

                {/* Audio Tune */}
                <div className="flex items-center justify-between py-3 border-t border-[#222222]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Volume2 className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <Label className="text-[#f5f5f5]">音频微调</Label>
                      <p className="text-xs text-[#666666]">优化音频质量和音量平衡</p>
                    </div>
                  </div>
                  <Switch
                    checked={options.audioTune}
                    onCheckedChange={(checked) =>
                      setOptions({ ...options, audioTune: checked })
                    }
                  />
                </div>

                {/* Process Button */}
                <Button
                  onClick={processVideo}
                  disabled={!ffmpegLoaded}
                  className="w-full mt-6 bg-gold hover:bg-[#e8c87a] text-black font-semibold"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {ffmpegLoaded ? '开始智能处理' : '引擎加载中...'}
                </Button>
              </div>
            )}

            {/* Processing Progress */}
            {isProcessing && (
              <div className="bg-[#111111] border border-[#222222] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#f5f5f5]">正在处理...</h3>
                  <span className="text-gold font-mono">{progress}%</span>
                </div>
                <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-sm text-[#666666] mt-3">
                  {statusMsg || '正在处理视频...'}
                </p>
              </div>
            )}

            {/* Processed Result */}
            {isProcessed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#111111] border border-gold/30 rounded-xl p-6"
              >
                <Alert className="mb-4 bg-gold/10 border-gold/30">
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                  <AlertDescription className="text-gold">
                    视频处理完成！已应用 {Object.values(options).filter(Boolean).length} 项优化
                  </AlertDescription>
                </Alert>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {options.cropRatio && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3">
                      <p className="text-xs text-[#666666]">裁剪比例</p>
                      <p className="text-sm text-[#f5f5f5]">{cropRatio}</p>
                    </div>
                  )}
                  {options.colorEnhance && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3">
                      <p className="text-xs text-[#666666]">色彩增强</p>
                      <p className="text-sm text-[#f5f5f5]">已优化</p>
                    </div>
                  )}
                  {options.denoise && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3">
                      <p className="text-xs text-[#666666]">智能去噪</p>
                      <p className="text-sm text-[#f5f5f5]">已处理</p>
                    </div>
                  )}
                  {options.audioTune && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3">
                      <p className="text-xs text-[#666666]">音频微调</p>
                      <p className="text-sm text-[#f5f5f5]">已优化</p>
                    </div>
                  )}
                </div>

                <Button
                  onClick={handleDownload}
                  className="w-full bg-gold hover:bg-[#e8c87a] text-black font-semibold"
                >
                  <Download className="w-4 h-4 mr-2" />
                  下载处理后的视频
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
