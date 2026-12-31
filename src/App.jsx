import './App.css'
import CustomCursor from './components/CustomCursor.jsx'
import Home from './components/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Home />
      <Projects />
      <div className="py-15"></div>
      <Footer />
    </>
  )
}

export default App
