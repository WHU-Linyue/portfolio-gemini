/**
 * 技能数据类型定义
 */
export interface Skill {
    name: string;
    level: number; // 1-100
    category: 'frontend' | 'backend' | 'tools' | 'other';
}

/**
 * 技能列表数据
 * 您可以根据实际情况修改
 */
export const skills: Skill[] = [
    // 前端技能
    { name: 'React', level: 90, category: 'frontend' },
    { name: 'TypeScript', level: 85, category: 'frontend' },
    { name: 'JavaScript', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend' },
    { name: 'Vue.js', level: 75, category: 'frontend' },
    { name: 'Next.js', level: 80, category: 'frontend' },

    // 后端技能
    { name: 'Node.js', level: 80, category: 'backend' },
    { name: 'Express', level: 75, category: 'backend' },
    { name: 'MongoDB', level: 70, category: 'backend' },
    { name: 'PostgreSQL', level: 70, category: 'backend' },

    // 工具和其他
    { name: 'Git', level: 85, category: 'tools' },
    { name: 'Docker', level: 65, category: 'tools' },
    { name: 'VS Code', level: 90, category: 'tools' },
    { name: 'Figma', level: 70, category: 'tools' },
];

/**
 * 技能分类标签
 */
export const skillCategories = {
    frontend: '前端开发',
    backend: '后端开发',
    tools: '工具',
    other: '其他',
};
