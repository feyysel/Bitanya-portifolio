import CustomCursor from './components/CustomCursor.jsx'
import Background from './components/Background.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Expertise from './components/Expertise.jsx'
import Skills from './components/Skills.jsx'
import Achievements from './components/Achievements.jsx'
import MootCourt from './components/MootCourt.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="grain relative">
      <Background />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Expertise />
        <Skills />
        <Achievements />
        <MootCourt />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
