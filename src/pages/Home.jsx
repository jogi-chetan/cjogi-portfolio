import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import ProjectsSection from '../components/projects/ProjectsSection.jsx'
import WritingSection from '../components/writing/WritingSection.jsx'
import MusingsSection from '../components/musings/MusingsSection.jsx'
import About from '../components/About.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <ProjectsSection />
      <WritingSection />
      <MusingsSection />
      <About />
      <Footer />
    </>
  )
}
