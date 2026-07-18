import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, Phone } from 'lucide-react'
import { FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa'
import { profile } from '../data/portfolio.js'

const ROLES = [
  'Biomedical Engineering Student',
  'Medical Equipment Enthusiast',
  'Biomedical Instrumentation',
  'Healthcare Technology',
]

function useTypewriter(words, speed = 65, pause = 1500) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)))
        },
        deleting ? speed / 2 : speed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

const SOCIALS = [
  { Icon: FaLinkedinIn, href: profile.linkedin, label: 'LinkedIn' },
  { Icon: FaGithub, href: profile.github, label: 'GitHub' },
  { Icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
  { Icon: Phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, label: 'Phone' },
  { Icon: FaWhatsapp, href: profile.whatsapp, label: 'WhatsApp' },
]

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* Restrained ambient backdrop — soft radial tints, no neon */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-success/[0.05] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 shadow-soft"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="font-num text-sm font-medium text-secondary">
              Open to internships &amp; fresher roles
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 font-heading text-xl font-medium text-secondary"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-1 font-heading text-hero-sm font-bold tracking-tight text-primary sm:text-hero"
          >
            K. Dinesh
          </motion.h1>

          <div className="mt-4 h-8 font-num text-lg font-semibold text-accent sm:text-xl">
            {typed}
            <span className="ml-0.5 animate-blink">|</span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-lg text-body text-secondary"
          >
            {profile.shortIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={profile.resumeFile}
              download
              className="flex items-center gap-2 rounded-card bg-primary px-6 py-3.5 text-btn font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent hover:shadow-accent-glow"
            >
              <Download size={17} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="rounded-card border border-border bg-surface px-6 py-3.5 text-btn font-semibold text-primary shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="px-2 py-3.5 text-btn font-semibold text-secondary transition-colors hover:text-accent"
            >
              View Projects &rarr;
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex gap-3"
          >
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-secondary shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="surface-card flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-card p-10">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary font-heading text-4xl font-bold text-white">
              KD
            </div>
            <div className="text-center">
              <p className="font-heading text-card font-semibold text-primary">K. Dinesh</p>
              <p className="mt-1 text-sm text-secondary">{profile.role}</p>
            </div>
            <p className="text-center text-xs text-secondary/70">
              Portrait placeholder — swap in a professional headshot
            </p>
          </div>
          <div className="surface-card absolute -bottom-6 -left-6 flex items-center gap-3 rounded-card px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-hoverbg text-accent">
              <span className="font-num text-sm font-bold">7.6</span>
            </div>
            <div>
              <p className="font-num text-sm font-bold text-primary">7.65 CGPA</p>
              <p className="text-xs text-secondary">Biomedical Engineering</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
