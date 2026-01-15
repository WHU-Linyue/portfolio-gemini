import { motion } from 'framer-motion';
import { projects } from '../data/projects';

/**
 * Projects 组件 - 项目展示区域
 * 展示项目列表，每个项目卡片包含截图、标题、描述和技术栈标签
 */
const Projects = () => {
    return (
        <section id="projects" className="min-h-screen py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* 区域标题 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-slate-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            我的作品
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        以下是我参与和开发的一些项目
                    </p>
                </motion.div>

                {/* 项目网格布局 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col"
                        >
                            {/* 项目截图 */}
                            <div className="relative h-48 overflow-hidden bg-gray-800">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    loading="lazy"
                                />
                                {/* 悬停时的渐变遮罩 */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60"></div>
                            </div>

                            {/* 项目信息 - 使用 flex 布局确保按钮始终在底部 */}
                            <div className="p-6 flex flex-col flex-1">
                                {/* 项目标题 */}
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                                    {project.title}
                                </h3>

                                {/* 项目描述 - 固定高度，超出部分省略 */}
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3 min-h-[4.5rem]">
                                    {project.description}
                                </p>

                                {/* 技术栈标签 - 固定最小高度 */}
                                <div className="flex flex-wrap gap-2 mb-4 min-h-[2.5rem]">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span
                                            key={tagIndex}
                                            className="px-3 py-1 text-xs font-medium bg-slate-700/50 text-cyan-300 rounded-full border border-slate-600/50 h-fit"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* 链接按钮 - 使用 mt-auto 推到底部 */}
                                <div className="flex gap-3 mt-auto">
                                    {project.demoUrl && (
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-slate-600 to-blue-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
                                        >
                                            在线演示
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 text-center px-4 py-2 border border-white/20 text-white text-sm font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
                                        >
                                            查看代码
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* 卡片边缘光晕效果（仅在悬停时显示） */}
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </div>

                {/* 查看更多提示（可选） */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <p className="text-gray-500 text-sm">
                        更多项目正在开发中...
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
