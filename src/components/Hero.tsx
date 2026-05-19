import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* 背景装饰光晕 */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative"
      >
        {/* 头像外圈渐变光环 */}
        <div className="w-36 h-36 mx-auto mb-8 rounded-full bg-gradient-to-br from-accent via-purple-400 to-pink-500 p-1 animate-[spin_8s_linear_infinite]">
          <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center overflow-hidden">
            <span className="text-5xl font-bold text-white">Y</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative text-center max-w-3xl"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            你好，我是开发者
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          热爱创造优雅的 Web 应用，
          <br className="hidden sm:block" />
          专注于 <span className="text-accent-light font-medium">React</span> 与{' '}
          <span className="text-accent-light font-medium">TypeScript</span> 开发
        </p>

        {/* CTA 按钮组 */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="#项目"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-pink-500 text-white font-medium shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-shadow"
          >
            查看项目
          </motion.a>
          <motion.a
            href="#联系"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full border border-white/20 text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
          >
            联系我
          </motion.a>
        </div>
      </motion.div>

      {/* 底部滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
