import ScrollReveal from '../components/ScrollReveal';
import { Film, Download, Wand2 } from 'lucide-react';

export default function Background() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-sm tracking-widest uppercase">Background</span>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Title */}
          <ScrollReveal delay={0.1}>
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
              style={{ fontFamily: 'Playfair Display, Noto Sans SC, serif' }}
            >
              文章开始，
              <br />
              <span className="text-gradient">先介绍背景</span>
            </h2>
          </ScrollReveal>

          {/* Right: Content */}
          <div className="space-y-6">
            <ScrollReveal delay={0.2}>
              <p className="text-[#888888] text-lg leading-relaxed">
                前几天跟一个朋友聊天的时候，聊到了视频剪辑这个领域，他在做的业务就是国内外各种短剧分销和视频搬运。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
                    <Film className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-[#f5f5f5] font-medium mb-2">短剧分销</h4>
                    <p className="text-[#888888] text-sm leading-relaxed">
                      在抖音、快手、B站等平台，将短剧高光时刻发布到短视频平台，用户点击购买全集后，视频作者获得分成收益。
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p className="text-[#888888] leading-relaxed">
                对于小型MCN机构来说，如果每一个短剧都自己剪辑高光时刻，成本较高。所以他们采用视频搬运的玩法：下载别人的视频，去除水印，添加特效，改变比例后直接发布。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-[#111111] border border-[#222222] rounded-lg p-5 hover:border-gold transition-colors duration-300">
                  <Download className="w-6 h-6 text-gold mb-3" />
                  <h4 className="text-[#f5f5f5] font-medium mb-2">无水印下载</h4>
                  <p className="text-[#888888] text-sm">如何在各平台下载无水印原视频</p>
                </div>
                <div className="bg-[#111111] border border-[#222222] rounded-lg p-5 hover:border-gold transition-colors duration-300">
                  <Wand2 className="w-6 h-6 text-gold mb-3" />
                  <h4 className="text-[#f5f5f5] font-medium mb-2">AI一键处理</h4>
                  <p className="text-[#888888] text-sm">改变比例、增加特效，无需人工</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <p className="text-[#f5f5f5] leading-relaxed border-l-2 border-gold pl-4">
                于是乎，本来 Trae 的 600 积分到手后，自己正想着如何消耗掉呢，和这位朋友聊完，我就用了周末一天时间把这个网站给 <span className="text-gold font-medium">Vibe Coding</span> 出来了。
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
