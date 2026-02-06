import { motion } from 'framer-motion';
import { Video, Globe, Tv, Wand2, Scissors, Palette, Volume2, Sparkles } from 'lucide-react';
import type { ActiveTab } from '../App';

interface FeatureCardsProps {
  onSelect: (tab: ActiveTab) => void;
}

const features = [
  {
    id: 'douyin' as ActiveTab,
    icon: Video,
    title: '抖音无水印下载',
    description: '直接将抖音链接输入到网站，点击新窗口打开视频，即可下载无水印版本。',
    color: '#fe2c55',
    bgColor: 'rgba(254, 44, 85, 0.1)',
  },
  {
    id: 'tiktok' as ActiveTab,
    icon: Globe,
    title: 'TikTok 无水印下载',
    description: '支持国际版 TikTok 视频无水印下载，轻松获取海外短剧素材。',
    color: '#25f4ee',
    bgColor: 'rgba(37, 244, 238, 0.1)',
  },
  {
    id: 'bilibili' as ActiveTab,
    icon: Tv,
    title: 'B站无水印下载',
    description: '哔哩哔哩视频无水印下载，支持高清画质解析与下载。',
    color: '#00a1d6',
    bgColor: 'rgba(0, 161, 214, 0.1)',
  },
  {
    id: 'aitrimmer' as ActiveTab,
    icon: Wand2,
    title: 'AI 智能修剪',
    description: '一键上传视频，直接进行智能裁剪，无需人工参与。',
    color: '#d4a853',
    bgColor: 'rgba(212, 168, 83, 0.1)',
    subFeatures: [
      { icon: Scissors, text: '裁剪视频比例' },
      { icon: Palette, text: '色彩增强' },
      { icon: Sparkles, text: '智能去噪' },
      { icon: Volume2, text: '音频微调' },
    ],
  },
];

export default function FeatureCards({ onSelect }: FeatureCardsProps) {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <button
                onClick={() => onSelect(feature.id)}
                className="w-full text-left bg-[#111111] border border-[#222222] rounded-xl p-6 hover:border-[#333333] transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#f5f5f5] mb-2 group-hover:text-white transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#888888] text-sm leading-relaxed mb-4">
                      {feature.description}
                    </p>

                    {/* Sub-features for AI module */}
                    {feature.subFeatures && (
                      <div className="grid grid-cols-2 gap-2">
                        {feature.subFeatures.map((sub) => (
                          <div
                            key={sub.text}
                            className="flex items-center gap-2 text-xs text-[#666666]"
                          >
                            <sub.icon className="w-3.5 h-3.5" style={{ color: feature.color }} />
                            <span>{sub.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
