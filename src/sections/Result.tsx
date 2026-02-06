import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function Result() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background effects */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(212, 168, 83, 0.1) 0%, transparent 60%)',
        }}
      />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-medium">网站已上线</span>
            </motion.div>

            {/* Title */}
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8"
              style={{ fontFamily: 'Playfair Display, Noto Sans SC, serif' }}
            >
              一切就这么
              <br />
              <span className="text-gradient">愉快的结束啦！</span>
            </h2>

            {/* Website Link */}
            <motion.a
              href="https://www.neirongshu.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-gold text-[#0a0a0a] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e8c87a] transition-colors duration-300"
            >
              <span>www.neirongshu.com</span>
              <ExternalLink className="w-5 h-5" />
            </motion.a>

            {/* Description */}
            <p className="text-[#888888] mt-6 text-lg">
              想要体验这个网站的朋友，可以直接浏览器访问
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg mx-auto">
              {[
                { value: '1', label: '天开发' },
                { value: '5', label: '个模块' },
                { value: '3', label: '个平台' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-[#888888] text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
