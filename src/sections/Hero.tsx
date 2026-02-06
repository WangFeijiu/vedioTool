import { motion } from 'framer-motion';
import { Video, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(212, 168, 83, 0.08) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="text-gold text-sm">免费在线工具</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
        >
          <span className="text-gradient">视频工具箱</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-[#888888] mb-8"
        >
          无水印下载 · AI智能剪辑
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#555555]"
        >
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4" />
            <span>支持多平台</span>
          </div>
          <span>|</span>
          <span>无需安装</span>
          <span>|</span>
          <span>完全免费</span>
        </motion.div>
      </div>
    </section>
  );
}
