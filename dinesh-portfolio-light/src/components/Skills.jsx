import { motion } from 'framer-motion'
import { Activity, Cpu, LayoutGrid } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { skillGroups } from '../data/portfolio.js'

const GROUP_ICONS = { Activity, Cpu, LayoutGrid }

function SkillCard({ name, level, description, delay }) {
  return (
    <Reveal delay={delay}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="surface-card rounded-card p-6"
      >
        <div className="flex items-baseline justify-between">
          <h4 className="font-heading text-base font-semibold text-primary">{name}</h4>
          <span className="font-num text-sm font-bold text-accent">{level}%</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-secondary">{description}</p>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-bg">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Skills"
        title="What I work with"
        description="Core competencies across biomedical instrumentation, analysis tools, and productivity software."
      />

      <div className="flex flex-col gap-12">
        {skillGroups.map((group) => {
          const GroupIcon = GROUP_ICONS[group.icon]
          return (
            <div key={group.title}>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-card bg-hoverbg text-accent">
                  <GroupIcon size={18} />
                </span>
                <h3 className="font-heading text-lg font-semibold text-primary">{group.title}</h3>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill, si) => (
                  <SkillCard key={skill.name} {...skill} delay={si * 0.06} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
