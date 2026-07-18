import { motion } from 'framer-motion'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Projects from '../components/Projects.jsx'
import Timeline from '../components/Timeline.jsx'
import Certificates from '../components/Certificates.jsx'
import Resume from '../components/Resume.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Certificates />
      <Resume />
      <Contact />
    </motion.div>
  )
}
