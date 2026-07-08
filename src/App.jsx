import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import DockNav from './components/DockNav'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import Internships from './components/Internships'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FallingStarCursor from './components/WaterBubbleCursor'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <FallingStarCursor />
      <Preloader />
      <DockNav />
      <div id="home">
        <Hero />
      </div>
      <About />
      <div id="skills">
        <TechnicalSkills />
        <Services />
      </div>
      <Projects />
      <div id="experience">
        <Internships />
        <SoftSkills />
      </div>
      <Contact />
      <Footer />
    </>
  )
}

export default App
