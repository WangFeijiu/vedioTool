import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { Monitor, Shield, TestTube } from 'lucide-react';

const techPoints = [
  {
    icon: Monitor,
    title: '纯浏览器端运行',
    description: '抖音、TikTok、B站视频下载功能全部运行在浏览器环境中，不依赖服务端资源。用户直接在本地完成视频解析和下载。',
    code: '// 纯前端实现\nconst downloadVideo = async (url) => {\n  const videoData = await parseVideo(url);\n  // 直接浏览器下载\n  downloadToLocal(videoData);\n};',
  },
  {
    icon: Shield,
    title: '零服务器成本',
    description: 'AI智能修剪功能同样运行在浏览器中。视频无需上传到云端，直接在本地完成剪辑处理，大幅降低服务器成本。',
    code: '// WebAssembly 本地处理\nconst trimVideo = async (file) => {\n  const wasm = await loadFFmpeg();\n  const output = await wasm.trim(file);\n  return output;\n};',
  },
  {
    icon: TestTube,
    title: '双重验证机制',
    description: 'AI 自行验证完成后，仍需人工介入验证。提供测试用例让 AI 测试，同时人工检查确保功能正常，反复调试直到通过。',
    code: '// 测试用例\nconst testCases = [\n  { platform: "douyin", url: "..." },\n  { platform: "tiktok", url: "..." },\n  { platform: "bilibili", url: "..." }\n];',
  },
];

export default function TechPoints() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-gold text-sm tracking-widest uppercase">Technical</span>
              <div className="w-12 h-px bg-gold" />
            </div>
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold"
              style={{ fontFamily: 'Playfair Display, Noto Sans SC, serif' }}
            >
              核心<span className="text-gradient">技术要点</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Tech Points Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {techPoints.map((point, index) => (
            <ScrollReveal key={point.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#111111] border border-[#222222] rounded-xl overflow-hidden hover:border-gold transition-colors duration-300 h-full flex flex-col"
              >
                {/* Header */}
                <div className="p-6 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] flex items-center justify-center mb-4">
                    <point.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#f5f5f5] mb-3">
                    {point.title}
                  </h3>
                  <p className="text-[#888888] leading-relaxed text-sm">
                    {point.description}
                  </p>
                </div>

                {/* Code Block */}
                <div className="mt-auto bg-[#0a0a0a] border-t border-[#222222] p-4">
                  <pre className="text-xs text-[#888888] overflow-x-auto">
                    <code>{point.code}</code>
                  </pre>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Additional Note */}
        <ScrollReveal delay={0.4}>
          <div className="mt-12 bg-gradient-to-r from-[#d4a85315] to-transparent border border-gold/30 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                <span className="text-gold text-lg">💡</span>
              </div>
              <div>
                <h4 className="text-[#f5f5f5] font-medium mb-2">关键洞察</h4>
                <p className="text-[#888888] text-sm leading-relaxed">
                  如果解析完视频还需要请求服务器下载，对网站流量消耗影响太大；如果视频需要上传到云端再剪辑，服务器成本扛不住。
                  <span className="text-gold"> 纯浏览器端方案是成本最优解。</span>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
