import { motion } from 'motion/react'

export default function FeatureCard({ icon, title, desc, accent = 'coral', delay = 0 }) {
  const accentMap = {
    coral: { 
      border: 'hover:border-coral/40', 
      bg: 'from-coral/10 to-transparent', 
      dot: 'bg-coral', 
      glow: 'shadow-coral/20',
      text: 'text-coral'
    },
    coralLight: { 
      border: 'hover:border-coral-light/40', 
      bg: 'from-coral-light/10 to-transparent', 
      dot: 'bg-coral-light', 
      glow: 'shadow-coral-light/20',
      text: 'text-coral-light'
    },
    coralDark: { 
      border: 'hover:border-coral-dark/40', 
      bg: 'from-coral-dark/10 to-transparent', 
      dot: 'bg-coral-dark', 
      glow: 'shadow-coral-dark/20',
      text: 'text-coral-dark'
    },
    // Backward compatibility for old accent names
    tok: { 
      border: 'hover:border-coral/40', 
      bg: 'from-coral/10 to-transparent', 
      dot: 'bg-coral', 
      glow: 'shadow-coral/20',
      text: 'text-coral'
    },
    snap: { 
      border: 'hover:border-coral-light/40', 
      bg: 'from-coral-light/10 to-transparent', 
      dot: 'bg-coral-light', 
      glow: 'shadow-coral-light/20',
      text: 'text-coral-light'
    },
    teal: { 
      border: 'hover:border-coral-dark/40', 
      bg: 'from-coral-dark/10 to-transparent', 
      dot: 'bg-coral-dark', 
      glow: 'shadow-coral-dark/20',
      text: 'text-coral-dark'
    },
  }
  
  const a = accentMap[accent] || accentMap.coral

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`glass-card p-6 flex flex-col gap-4 relative overflow-hidden group transition-all duration-300 ${a.border} hover:shadow-xl ${a.glow}`}
    >
      {/* Gradient bg on hover - Coral theme */}
      <div className={`absolute inset-0 bg-gradient-to-br ${a.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      {/* Icon with Coral accent */}
      <div className="relative w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
        <span className={a.text}>{icon}</span>
        <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${a.dot} animate-pulse`} />
      </div>

      {/* Text with theme colors */}
      <div className="relative">
        <h3 className="font-display font-bold text-lg text-text-primary mb-2 tracking-tight group-hover:text-coral transition-colors duration-300">
          {title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed font-body">
          {desc}
        </p>
      </div>
    </motion.div>
  )
}