import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'

export default function StatCounter({ value, suffix = '', decimals = 0, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.3,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <div ref={ref} className="surface-card rounded-card px-6 py-7 text-center">
      <p className="font-num text-3xl font-extrabold text-primary sm:text-4xl">
        {display.toFixed(decimals)}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-secondary">{label}</p>
    </div>
  )
}
