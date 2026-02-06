import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#1a1a1a]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-gold" />
            <span className="text-[#f5f5f5] font-semibold">视频工具箱</span>
          </div>
          <p className="text-sm text-[#555555] mb-6">
            免费在线视频处理工具，无需安装，即开即用
          </p>
          <div className="flex items-center justify-center gap-6 text-xs text-[#444444]">
            <span>© 2026 视频工具箱</span>
            <span>|</span>
            <span>仅供学习交流使用</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
