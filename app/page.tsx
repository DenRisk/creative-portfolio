import Hero from './components/sections/Hero/Hero'
import Projects from './components/sections/Projects/Projects'
import About from './components/sections/About/About'
import Career from './components/sections/Career/Career'
import Contact from './components/sections/Contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Career />
      <Contact />
    </>
  )
}
