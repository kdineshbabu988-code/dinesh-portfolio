import SectionHeading from './SectionHeading.jsx'
import StatCounter from './StatCounter.jsx'
import Reveal from './Reveal.jsx'
import { profile, stats, softSkills, languages } from '../data/portfolio.js'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="About"
        title="A quick introduction"
        description="Who I am and what I bring, straight from my academic and training record."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="surface-card rounded-card p-8 lg:col-span-3" delay={0.05}>
          <p className="text-body text-secondary">{profile.summary}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Soft Skills</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-bg px-3.5 py-1.5 text-sm font-medium text-secondary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Languages</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full bg-hoverbg px-3.5 py-1.5 text-sm font-medium text-accent"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-5 lg:col-span-2">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 + i * 0.08}>
              <StatCounter {...stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
