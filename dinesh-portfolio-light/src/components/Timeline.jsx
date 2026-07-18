import { GraduationCap, Building2, Award } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { timelineItems } from '../data/portfolio.js'

const TYPE_ICON = {
  Education: GraduationCap,
  Training: Building2,
  Leadership: Award,
}

const TYPE_COLOR = {
  Education: 'text-accent bg-hoverbg',
  Training: 'text-success bg-emerald-50',
  Leadership: 'text-primary bg-slate-100',
}

export default function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Journey"
        title="Education, training & leadership"
        description="A chronological record of how my biomedical foundation was built."
      />

      <div className="relative ml-3 border-l border-border pl-10">
        {timelineItems.map((item, i) => {
          const Icon = TYPE_ICON[item.type]
          return (
            <Reveal key={item.title} delay={i * 0.12} className="relative mb-10 last:mb-0">
              <span
                className={`absolute -left-[3.15rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface shadow-soft ${TYPE_COLOR[item.type]}`}
              >
                <Icon size={15} />
              </span>

              <div className="surface-card rounded-card p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {item.type}
                </span>
                <h3 className="mt-1.5 font-heading text-lg font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-secondary">{item.org}</p>
                <p className="mt-2 text-sm text-secondary/80">{item.meta}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
