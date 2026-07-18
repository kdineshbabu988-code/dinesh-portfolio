import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'
  return (
    <Reveal className={`mb-14 flex max-w-2xl flex-col ${alignClass}`}>
      {eyebrow && (
        <span className="eyebrow font-num text-sm font-semibold uppercase text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-heading text-section-sm font-semibold text-primary sm:text-section">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-body">
          {description}
        </p>
      )}
    </Reveal>
  )
}
