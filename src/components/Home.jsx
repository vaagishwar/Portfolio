import me from '../assets/optimized/profile.webp'
import pdf from '../assets/Final_Resume.pdf'
import github from '../assets/github.png'
import { useTheme } from '../context/themeContext.jsx'
import { LeftStickers, RightStickers } from './CanvasStickers.jsx'
import '../Canvas.css'

const Home = () => {
  const { isDarkMode } = useTheme()

  return (
    <section id="About" className="portfolio-canvas portfolio-hero" data-theme={isDarkMode ? 'dark' : 'light'}>
      <div className="canvas-grid" aria-hidden="true"/>
      <div className="canvas-shell">
        <div className="canvas-chrome" aria-hidden="true">
          <div className="canvas-file">
            <span className="canvas-file-icon"><svg viewBox="0 0 24 24" fill="none" width="17" height="17"><rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="m9 5 3 4 3-4M5 15h14" stroke="currentColor" strokeWidth="1.6"/></svg></span>
            <span>portfolio<span className="canvas-file-ext">.jsx</span></span>
            <span className="canvas-file-divider"/>
            <span className="canvas-page">01 / Home</span>
          </div>
          <div className="canvas-view"><span className="canvas-view-dot"/> <span>Canvas</span><span className="canvas-view-divider"/> <span>100%</span></div>
        </div>

        <div className="canvas-body">
          <LeftStickers/>

          <div className="canvas-center">
            <div className="hero-profile hero-enter profile-cluster">
              <div className="profile-ring">
                <img src={me} alt="Vaagishwar M" width={480} height={480} fetchPriority="high" loading="eager" decoding="async" className="canvas-profile"/>
              </div>
              <span className="profile-code" aria-hidden="true">&lt;/&gt;</span>
              <svg className="profile-twinkle" viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true"><path d="M16 2c0 8-6 14-14 14 8 0 14 6 14 14 0-8 6-14 14-14C22 16 16 10 16 2Z" fill="currentColor"/></svg>
            </div>

            <div className="hero-enter hero-name canvas-intro">
              <span className="canvas-hello">Hello, world!</span>
              <div className="name-frame">
                <span className="name-frame-label" aria-hidden="true">H1 / name</span>
                <i className="frame-handle top-left" aria-hidden="true"/><i className="frame-handle top-right" aria-hidden="true"/><i className="frame-handle bottom-left" aria-hidden="true"/><i className="frame-handle bottom-right" aria-hidden="true"/>
                <h1 className="name canvas-name">Vaagishwar M</h1>
              </div>
            </div>

            <p className="hero-enter hero-subtitle canvas-subtitle">Web Dev Intern | Zoho Cliqtrix Enthusiast | MERN-Stack Developer | IEEE Research Project &amp; Open-Source Contribution</p>

            <div className="canvas-actions">
              <a className={isDarkMode ? 'resume-button hero-enter hero-resume canvas-resume canvas-resume-dark' : 'resume-button hero-enter hero-resume canvas-resume glossy-btn'} href={pdf} target="_blank" rel="noopener noreferrer">
                Get Resume <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 16v4h16v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a className="hero-enter hero-github canvas-github" href="https://github.com/vaagishwar" target="_blank" rel="noopener noreferrer" aria-label="Visit my GitHub">
                <img src={github} alt="" width={96} height={96}/>
              </a>
            </div>
          </div>

          <RightStickers/>
        </div>

        <div className="canvas-footer">
          <div className="canvas-location" aria-hidden="true"><span className="canvas-location-dot"/>Puducherry, IN</div>
          <a className="canvas-work-link" href="#Projects">Explore my work <span aria-hidden="true">↓</span></a>
          <span className="canvas-caption" aria-hidden="true">DESIGN × DEVELOPMENT</span>
        </div>
      </div>
    </section>
  )
}

export default Home
