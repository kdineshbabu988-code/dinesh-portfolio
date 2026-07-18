import { Award, FileBadge } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { certificates } from '../data/portfolio.js'

export default function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="Certificates" title="Certifications" />

      {certificates.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <Reveal key={cert.name} className="surface-card rounded-card p-6">
              <Award size={20} className="text-accent" />
              <h4 className="mt-3 font-heading font-semibold text-primary">{cert.name}</h4>
              <p className="mt-1 text-sm text-secondary">{cert.issuer} · {cert.date}</p>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="surface-card flex flex-col items-center gap-3 rounded-card px-8 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-hoverbg text-accent">
            <FileBadge size={20} />
          </span>
          <p className="font-heading font-semibold text-primary">No certifications listed yet</p>
          <p className="max-w-sm text-sm text-secondary">
            Currently building hands-on experience through academic training. This section will
            update as certifications are completed.
          </p>
        </Reveal>
      )}
    </section>
  )
}
