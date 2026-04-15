import { motion } from 'motion/react'

export default function SectionLabel({ label, title, highlight, desc, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 ${center ? 'items-center text-center' : ''}`}
    >
      <span className="tag text-coral flex items-center gap-2">
        <span className="w-4 h-px bg-coral" />
        {label}
      </span>
      <h2 className="font-display font-black text-4xl md:text-5xl text-text-primary tracking-tight leading-[1.05]">
        {title}{' '}
        {highlight && <span className="text-gradient-coral">{highlight}</span>}
      </h2>
      {desc && (
        <p className="text-text-secondary text-base leading-relaxed max-w-xl font-body">
          {desc}
        </p>
      )}
    </motion.div>
  )
}