import { motion } from 'framer-motion';
import { skills, skillCategories } from '../data/skills';

/**
 * About 组件 - 关于我区域
 * 展示个人介绍和技能列表
 */
const About = () => {
    // 按类别分组技能
    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    return (
        <section id="about" className="min-h-screen py-20 px-4">
            <div className="max-w-6xl mx-auto">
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
                            关于我
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        了解我的背景和技能
                    </p>
                </motion.div>

                {/* 个人介绍 */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-16"
                >
                    <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
                        <h3 className="text-2xl font-bold mb-4 text-cyan-400">个人简介</h3>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            我是一名充满热情的全栈开发工程师，专注于构建现代化的 Web 应用程序。
                            我热爱学习新技术，享受解决复杂问题的过程，并致力于创造优雅且高效的解决方案。
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            在过去的几年中，我参与了多个项目的开发，涵盖了前端、后端以及全栈开发。
                            我擅长使用现代化的技术栈，注重代码质量和用户体验，持续追求技术卓越。
                        </p>
                    </div>
                </motion.div>

                {/* 技能部分 */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h3 className="text-2xl font-bold mb-8 text-center text-cyan-400">技能专长</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                                className="bg-white/5 rounded-xl p-6 border border-white/10"
                            >
                                <h4 className="text-xl font-semibold mb-4 text-slate-300">
                                    {skillCategories[category as keyof typeof skillCategories]}
                                </h4>

                                <div className="space-y-4">
                                    {categorySkills.map((skill, skillIndex) => (
                                        <div key={skillIndex}>
                                            {/* 技能名称和等级 */}
                                            <div className="flex justify-between mb-2">
                                                <span className="text-gray-300 font-medium">{skill.name}</span>
                                                <span className="text-cyan-400 text-sm">{skill.level}%</span>
                                            </div>

                                            {/* 技能进度条 */}
                                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.7 + skillIndex * 0.1 }}
                                                    className="h-full bg-gradient-to-r from-slate-500 via-cyan-500 to-blue-500 rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
