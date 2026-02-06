import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { 
  Lightbulb, 
  Search, 
  Code2, 
  Palette, 
  Settings, 
  Rocket,
  CheckCircle2
} from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: '计划先行',
    description: '千万不要直接让 AI 直接给你干代码！对于这些顶尖模型，写代码是最简单的事情。一定要计划先行，避免来回修改耗费时间。',
    highlights: ['需求分析', '功能规划', '技术选型'],
  },
  {
    icon: Search,
    title: '技术调研',
    description: '使用 Solo Code 的 Plan 模式，让 AI 自行调研实现方案并输出技术文档。',
    highlights: [
      '调研抖音/TikTok/B站无水印下载方案',
      '调研在线视频剪辑功能实现',
      '输出网站功能列表和设计文档',
      '制定测试计划',
    ],
  },
  {
    icon: Code2,
    title: '代码开发',
    description: '技术文档确认后，让 AI 初始化项目并编写代码。使用 React 框架，方便部署到 Vercel。',
    highlights: ['React 框架', 'Solo Code 模式', 'Sub Agent 辅助'],
  },
  {
    icon: Palette,
    title: 'UI 设计',
    description: '第一版 UI 往往太丑，需要明确设计语言。采用野兽派(Brutalism)设计语言重新设计界面。',
    highlights: ['有机简约主义', '瑞士设计风格', '野兽派设计'],
  },
  {
    icon: Settings,
    title: '细节优化',
    description: '增加中英文切换功能，针对不同模块编写使用教程，放置对应素材图片。',
    highlights: ['多语言支持', '教程文档', '素材准备'],
  },
  {
    icon: Rocket,
    title: '部署上线',
    description: '使用 Solo 的 Builder 模式，直接将网站部署到 Vercel，一键上线。',
    highlights: ['纯浏览器端运行', '零服务器成本', 'Vercel 部署'],
  },
];

export default function Process() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-gold text-sm tracking-widest uppercase">Process</span>
              <div className="w-12 h-px bg-gold" />
            </div>
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold"
              style={{ fontFamily: 'Playfair Display, Noto Sans SC, serif' }}
            >
              接下来我们开始<span className="text-gradient">正式拆解</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-[#333333] to-transparent" />

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 0.1}>
                <div className="relative flex gap-6 sm:gap-8">
                  {/* Node */}
                  <div className="relative flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#111111] border-2 border-gold flex items-center justify-center z-10 relative"
                    >
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                    </motion.div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold text-[#0a0a0a] text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-[#111111] border border-[#222222] rounded-xl p-5 sm:p-6 hover:border-gold transition-colors duration-300">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#f5f5f5] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#888888] leading-relaxed mb-4">
                      {step.description}
                    </p>
                    
                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {step.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 text-xs text-gold bg-[#d4a85315] px-3 py-1.5 rounded-full"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
