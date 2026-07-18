import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const SOCIALS = [
  { Icon: FaLinkedinIn, href: profile.linkedin, label: 'LinkedIn' },
  { Icon: FaGithub, href: profile.github, label: 'GitHub' },
  { Icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <a href="#top" className="font-heading text-base font-bold text-primary">
          Dinesh<span className="text-accent">.</span>
        </a>

        <div className="flex gap-3">
          {SOCIALS.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>

        <p className="text-xs text-secondary">&copy; {new Date().getFullYear()} K. Dinesh. All rights reserved.</p>
      </div>
    </footer>
  )
}
