/**
 * 项目数据类型定义
 */
export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    demoUrl?: string;
    githubUrl?: string;
}

/**
 * 项目列表数据
 * 这里是示例项目，您可以根据实际情况修改
 */
export const projects: Project[] = [
    {
        id: 1,
        title: '电商平台',
        description: '一个功能完整的电商平台，包含商品展示、购物车、订单管理等功能。采用现代化的技术栈，提供流畅的用户体验。',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        demoUrl: '#',
        githubUrl: '#',
    },
    {
        id: 2,
        title: '任务管理系统',
        description: '高效的团队协作工具，支持任务分配、进度跟踪、时间管理等功能。帮助团队提升工作效率。',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
        tags: ['Vue.js', 'TypeScript', 'Express', 'PostgreSQL'],
        demoUrl: '#',
        githubUrl: '#',
    },
    {
        id: 3,
        title: '天气预报应用',
        description: '实时天气预报应用，提供详细的气象信息、7天预报、空气质量指数等。界面简洁美观，数据准确可靠。',
        image: 'https://images.unsplash.com/photo-1561484930-998b6a7b22e8?w=800&h=500&fit=crop',
        tags: ['React Native', 'TypeScript', 'Weather API'],
        demoUrl: '#',
        githubUrl: '#',
    },
    {
        id: 4,
        title: '博客系统',
        description: '功能强大的博客平台，支持 Markdown 编辑、代码高亮、评论系统等。提供优秀的阅读体验和 SEO 优化。',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop',
        tags: ['Next.js', 'TypeScript', 'MDX', 'Prisma'],
        demoUrl: '#',
        githubUrl: '#',
    },
    {
        id: 5,
        title: '音乐播放器',
        description: '精美的音乐播放器应用，支持歌词显示、播放列表管理、音效调节等功能。界面设计优雅，操作流畅。',
        image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=500&fit=crop',
        tags: ['React', 'TypeScript', 'Web Audio API', 'Tailwind CSS'],
        demoUrl: '#',
        githubUrl: '#',
    },
    {
        id: 6,
        title: '数据可视化平台',
        description: '强大的数据分析和可视化工具，支持多种图表类型、实时数据更新、交互式操作。帮助用户洞察数据价值。',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
        tags: ['React', 'D3.js', 'TypeScript', 'Echarts'],
        demoUrl: '#',
        githubUrl: '#',
    },
];
