import { Download, FileText, Eye } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/portfolio.js'

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Resume"
        title="Take a copy with you"
        description="An ATS-friendly summary of my education, skills, projects, and training."
      />

      <Reveal className="surface-card flex flex-col items-center gap-6 rounded-card p-10 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-card bg-hoverbg text-accent">
            <FileText size={24} />
          </span>
          <div>
            <p className="font-heading text-lg font-semibold text-primary">K. Dinesh — Resume</p>
            <p className="text-sm text-secondary">PDF · ATS-optimized · Updated for 2027 graduation</p>
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-card border border-border px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <Eye size={16} />
            Preview
          </a>
          <a
            href={profile.resumeFile}
            download
            className="flex items-center gap-2 rounded-card bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <Download size={16} />
            Download
          </a>
        </div>
      </Reveal>
    </section>
  )
}
