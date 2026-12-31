import { useEffect } from 'react'
import './App.css'
import CustomCursor from './components/CustomCursor.jsx'
import Home from './components/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'
import Skills from './components/Skills.jsx'
import ResumePeel from './components/ResumePeel.jsx'
import './Interactions.css'

function App() {
  useEffect(() => {
    // React mounts the section targets after the initial HTML is parsed.
    // Honor direct links such as /#Skills and /#Resume on first visit.
    const targetId = window.location.hash.slice(1)
    if (!['About', 'Projects', 'Skills', 'Resume'].includes(targetId)) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start', behavior: 'auto' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <CustomCursor />
      <Navbar />
      <Home />
      <Projects />
      <Skills />
      <ResumePeel />
      <div className="py-15"></div>
      <Footer />
    </>
  )
}

export default App
