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
