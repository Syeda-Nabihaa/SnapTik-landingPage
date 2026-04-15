// Updated CreatorCard component for Monochrome + Coral theme
import { motion } from 'motion/react'

const gradients = [
  'from-coral/40 to-coral-dark/30',
  'from-coral-light/40 to-coral/30',
  'from-coral-dark/40 to-coral-light/30',
  'from-coral/30 to-coral-dark/40',
]

export default function CreatorCard({ name, handle, followers, category, emoji, index = 0, delay = 0 }) {
  // Format follower count with coral color scheme
  const getFollowerColor = () => {
    if (followers > 1000000) return 'text-coral'
    if (followers > 100000) return 'text-coral-light'
    return 'text-text-secondary'
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04, rotate: -1 }}
      className="glass-card p-4 flex items-center gap-3 hover:border-coral/30 transition-all duration-300 cursor-pointer group"
    >
      {/* Avatar with Coral gradient */}
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-300 group-hover:scale-110`}>
        {emoji}
      </div>

      {/* Info Section */}
      <div className="flex-1 min-w-0">
        <div className="font-display font-bold text-sm text-text-primary truncate flex items-center gap-1">
          {name}
          {/* Verified badge for top creators - using verified-blue */}
          {followers > 1000000 && (
            <span className="verified-badge">✓</span>
          )}
        </div>
        <div className="tag text-text-tertiary text-[10px]">{handle}</div>
      </div>

      {/* Stats Section - Coral themed numbers */}
      <div className="text-right flex-shrink-0">
        <div className={`font-mono text-sm font-bold ${getFollowerColor()} transition-colors group-hover:text-coral`}>
          {followers >= 1000000 
            ? `${(followers / 1000000).toFixed(1)}M` 
            : followers >= 1000 
              ? `${(followers / 1000000).toFixed(1)}M` 
              : followers}
        </div>
        <div className="tag text-text-tertiary/50 text-[9px] uppercase tracking-wider">{category}</div>
      </div>
    </motion.div>
  )
}