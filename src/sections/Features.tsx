import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { 
  Video, 
  Globe, 
  Tv, 
  Wand2,
  Scissors,
  Palette,
  Volume2,
  Sparkles
} from 'lucide-react';

const features = [
  {
    icon: Video,
    title: '抖音无水印下载',
    description: '直接将抖音链接输入到网站，点击新窗口打开视频，即可下载无水印版本。',
    color: '#fe2c55',
  },
  {
    icon: Globe,
    title: 'TikTok 无水印下载',
    description: '支持国际版 TikTok 视频无水印下载，轻松获取海外短剧素材。',
    color: '#25f4ee',
  },
  {
    icon: Tv,
    title: 'B站无水印下载',
    description: '哔哩哔哩视频无水印下载，支持高清画质解析与下载。',
    color: '#00a1d6',
  },
  {
    icon: Wand2,
    title: 'AI 智能修剪',
    description: '一键上传视频，直接进行智能裁剪，无需人工参与。',
    color: '#d4a853',
    subFeatures: [
      { icon: Scissors, text: '裁剪视频比例' },
      { icon: Palette, text: '色彩增强' },
      { icon: Sparkles, text: '智能去噪' },
      { icon: Volume2, text: '音频微调' },
    ],
  },
];

export default function Features() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-gold text-sm tracking-widest uppercase">Features</span>
              <div className="w-12 h-px bg-gold" />
            </div>
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold"
              style={{ fontFamily: 'Playfair Display, Noto Sans SC, serif' }}
            >
              先看网站<span className="text-gradient">效果</span>
            </h2>
            <p className="text-[#888888] mt-4 text-lg">
              主要分为五个模块
            </p>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-8 h-full hover:border-gold transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[#f5f5f5] mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-[#888888] leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    
                    {/* Sub-features for AI module */}
                    {feature.subFeatures && (
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        {feature.subFeatures.map((sub) => (
                          <div 
                            key={sub.text}
                            className="flex items-center gap-2 text-sm text-[#888888]"
                          >
                            <sub.icon className="w-4 h-4 text-gold" />
                            <span>{sub.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
