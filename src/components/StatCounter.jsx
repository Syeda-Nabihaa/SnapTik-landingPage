import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

function useCountUp(target, duration = 2000, inView = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const steps = 60
    const increment = target / steps
    const interval = duration / steps

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, interval)

    return () => clearInterval(timer)
  }, [target, duration, inView])

  return count
}

export default function StatCounter({ value, label, suffix = '', accent = 'coral', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useCountUp(value, 2000, inView)

  const colorMap = {
    coral: 'text-coral',
    coralLight: 'text-coral-light',
    coralDark: 'text-coral-dark',
    // Backward compatibility
    tok: 'text-coral',
    snap: 'text-coral-light',
    teal: 'text-coral-dark',
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center group"
    >
      <div className={`font-display font-black text-5xl md:text-6xl ${colorMap[accent]} tracking-tight transition-all duration-300 group-hover:scale-105`}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="tag text-text-secondary mt-2 transition-colors duration-300 group-hover:text-coral">
        {label}
      </div>
    </motion.div>
  )
}