import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Phone, Mail, MapPin, Loader2, Send } from 'lucide-react'
import { FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import Toast from './Toast.jsx'
import { profile } from '../data/portfolio.js'

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: 'Location', value: profile.location, href: null },
]

const SOCIALS = [
  { Icon: FaLinkedinIn, href: profile.linkedin, label: 'LinkedIn' },
  { Icon: FaGithub, href: profile.github, label: 'GitHub' },
  { Icon: FaWhatsapp, href: profile.whatsapp, label: 'WhatsApp' },
]

// Create a free account at https://www.emailjs.com and replace these three
// values with your own Service ID, Template ID, and Public Key.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errors, setErrors] = useState({})

  const validate = (data) => {
    const next = {}
    if (!data.get('user_name')?.trim()) next.user_name = 'Name is required'
    const email = data.get('user_email')?.trim() || ''
    if (!email) next.user_email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.user_email = 'Enter a valid email'
    if (!data.get('message')?.trim()) next.message = 'Message is required'
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(formRef.current)
    const validationErrors = validate(data)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    } finally {
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const fieldClass = (field) =>
    `w-full rounded-card border px-4 py-3 text-sm text-primary placeholder:text-secondary/50 focus:border-accent ${
      errors[field] ? 'border-red-400' : 'border-border'
    }`

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description="Open to biomedical, clinical engineering, and application engineer internships or fresher roles."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="flex flex-col gap-4 lg:col-span-2">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="surface-card flex items-center gap-4 rounded-card p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-hoverbg text-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-secondary">{label}</p>
                  <p className="text-sm font-medium text-primary">{value}</p>
                </div>
              </div>
            )
            return href ? (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            )
          })}

          <div className="flex gap-3 pt-2">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-secondary shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="surface-card rounded-card p-8 lg:col-span-3">
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="user_name" className="mb-1.5 block text-sm font-medium text-secondary">
                  Name
                </label>
                <input id="user_name" name="user_name" type="text" placeholder="Your full name" className={fieldClass('user_name')} />
                {errors.user_name && <p className="mt-1 text-xs text-red-500">{errors.user_name}</p>}
              </div>
              <div>
                <label htmlFor="user_email" className="mb-1.5 block text-sm font-medium text-secondary">
                  Email
                </label>
                <input id="user_email" name="user_email" type="email" placeholder="you@company.com" className={fieldClass('user_email')} />
                {errors.user_email && <p className="mt-1 text-xs text-red-500">{errors.user_email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-secondary">
                Subject
              </label>
              <input id="subject" name="subject" type="text" placeholder="Internship opportunity" className={fieldClass('subject')} />
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-secondary">
                Message
              </label>
              <textarea id="message" name="message" rows={5} placeholder="Tell me about the role..." className={`${fieldClass('message')} resize-none`} />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex items-center justify-center gap-2 rounded-card bg-primary py-3.5 text-btn font-semibold text-white transition-colors hover:bg-accent disabled:opacity-60"
            >
              {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            <p className="text-center text-xs text-secondary/70">
              Powered by EmailJS — add your Service ID, Template ID, and Public Key in Contact.jsx
            </p>
          </form>
        </Reveal>
      </div>

      <Toast status={status} />
    </section>
  )
}
