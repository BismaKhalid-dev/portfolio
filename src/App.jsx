import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from "./components/Skills.jsx"
import Projects from "./components/Projects.jsx"
import Exp from "./components/Exp.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects/>
        <Exp/>
        <Contact/>
        <Footer/>
      </main>
    </>
  )
}

export default App


