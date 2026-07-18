import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, ExternalLink, ArrowRight, FlaskConical } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { projects, profile } from '../data/portfolio.js'

function TiltCard({ project, index }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-40, 40], [4, -4]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-40, 40], [-4, 4]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    mx.set(e.clientX - rect.left - rect.width / 2)
    my.set(e.clientY - rect.top - rect.height / 2)
  }
  const handleLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <Reveal delay={index * 0.1}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="surface-card overflow-hidden rounded-card"
      >
        <div className="flex aspect-[16/9] items-center justify-center bg-hoverbg">
          <FlaskConical size={40} className="text-accent/50" />
        </div>

        <div className="p-7">
          <span className="text-sm font-semibold text-accent">Case {String(index + 1).padStart(2, '0')}</span>
          <h3 className="mt-2 font-heading text-card font-semibold text-primary">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-secondary"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-card border border-border px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-card bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
            <button className="ml-auto flex items-center gap-1 text-sm font-semibold text-accent">
              Read more <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Academic work in practice"
        description="Projects applying biomedical and computational concepts to real workflows."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <TiltCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
