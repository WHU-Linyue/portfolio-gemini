import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

/**
 * Header 组件 - 顶部导航栏
 * 固定在页面顶部，包含导航链接
 * 滚动时会有背景模糊效果
 */
const Header = () => {
    // 跟踪页面滚动状态，用于改变导航栏样式
    const [scrolled, setScrolled] = useState(false);

    // 监听滚动事件
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // 导航链接数据
    const navLinks = [
        { name: 'Projects', href: '#projects' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-slate-900/80 backdrop-blur-md shadow-lg shadow-black/20'
                : 'bg-transparent'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo / 网站名称（左侧） */}
                <motion.a
                    href="#"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl font-bold bg-gradient-to-r from-slate-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
                >
                    Portfolio
                </motion.a>

                {/* 导航链接（右侧） */}
                <motion.ul
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center gap-8"
                >
                    {navLinks.map((link, index) => (
                        <motion.li
                            key={link.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                        >
                            <a
                                href={link.href}
                                className="relative text-gray-300 hover:text-cyan-400 font-medium text-[15px] tracking-wide transition-colors duration-300 group"
                            >
                                {link.name}
                                {/* 下划线动画效果 */}
                                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                            </a>
                        </motion.li>
                    ))}
                </motion.ul>
            </nav>
        </motion.header>
    );
};

export default Header;
