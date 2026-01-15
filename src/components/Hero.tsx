import { motion } from 'framer-motion';

/**
 * Hero 组件 - 首页英雄区域
 * 包含大标题、简介和头像
 * 使用深色主题和渐变色效果
 */
const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* 头像容器 - 使用 Framer Motion 添加入场动画 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          {/* 头像 - 使用渐变边框效果 */}
          <div className="relative inline-block">
            {/* 渐变背景圆环 - 深蓝色系 */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-600 via-cyan-600 to-blue-600 blur-lg opacity-75"></div>
            {/* 头像图片 */}
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              alt="头像"
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/10 shadow-2xl"
            />
          </div>
        </motion.div>

        {/* 主标题 - 使用渐变色文字 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-slate-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            你好，我是开发者
          </span>
        </motion.h1>

        {/* 副标题/简介 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
        >
          全栈开发工程师 | 热爱创造优雅的解决方案
        </motion.p>

        {/* CTA 按钮组 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* 主要按钮 - 查看作品 */}
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-gradient-to-r from-slate-600 to-blue-600 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">查看我的作品</span>
            {/* 悬停时的光晕效果 */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-slate-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>

          {/* 次要按钮 - 联系我 */}
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-white/20 rounded-lg font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            联系我
          </a>
        </motion.div>

        {/* 滚动指示器 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-block"
          >
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
