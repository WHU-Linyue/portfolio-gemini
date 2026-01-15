import Hero from './components/Hero';
import Projects from './components/Projects';
import Header from './components/Header';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

/**
 * 主应用组件
 * 整合所有页面组件
 */
function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header 导航栏 */}
      <Header />

      {/* Hero 首页区域 */}
      <Hero />

      {/* Projects 项目展示区域 */}
      <Projects />

      {/* About 关于我区域 */}
      <About />

      {/* Contact 联系方式区域 */}
      <Contact />

      {/* Footer 页脚 */}
      <Footer />
    </div>
  );
}

export default App;
