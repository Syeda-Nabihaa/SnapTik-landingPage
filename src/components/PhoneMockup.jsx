import { motion } from 'motion/react'

const feedItems = [
  { user: '@nova.creates', likes: '2.4M', color: 'from-coral/30 to-coral-dark/20', emoji: '🔥', label: 'trending' },
  { user: '@vibes.only', likes: '891K', color: 'from-coral-light/30 to-coral/20', emoji: '✨', label: 'new' },
  { user: '@streetfood.k', likes: '3.1M', color: 'from-coral-dark/30 to-coral-light/20', emoji: '🍜', label: 'viral' },
]

export default function PhoneMockup({ variant = 'primary', delay = 0 }) {
  const isPrimary = variant === 'primary'

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: isPrimary ? -6 : 6 }}
      animate={{ opacity: 1, y: 0, rotate: isPrimary ? -4 : 4 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      className="animate-float relative"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Phone shell */}
      <div className={`relative w-[220px] h-[460px] rounded-[42px] overflow-hidden shimmer
        ${isPrimary 
          ? 'shadow-[0_40px_100px_rgba(255,107,107,0.3),0_0_0_1.5px_rgba(255,107,107,0.4)]'
          : 'shadow-[0_40px_100px_rgba(224,85,85,0.2),0_0_0_1.5px_rgba(224,85,85,0.3)]'
      }`}>
        {/* Screen bg gradient - Dark theme */}
        <div className={`absolute inset-0 bg-gradient-to-b ${isPrimary ? 'from-surface-dark via-surface to-surface-light' : 'from-surface via-surface-light to-surface-card'}`} />

        {/* Dynamic Island - Coral themed */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-10 flex items-center justify-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-coral/80 animate-pulse" />
          <div className="w-1.5 h-1.5 rounded-full bg-text-tertiary/20" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col pt-16 pb-4 px-3 gap-2">
          {feedItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.2 * i + 0.5 }}
              className={`relative flex-1 rounded-2xl bg-gradient-to-br ${item.color} border border-surface-border overflow-hidden flex flex-col justify-between p-3 backdrop-blur-sm`}
            >
              {/* Video placeholder content */}
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-coral to-coral-dark" />
                <span className="text-text-primary/80 font-body text-[10px]">{item.user}</span>
                <span className={`ml-auto tag text-[8px] px-1.5 py-0.5 rounded-full border ${
                  item.label === 'trending' ? 'border-coral text-coral' :
                  item.label === 'viral' ? 'border-coral-light text-coral-light' :
                  'border-coral-dark text-coral-dark'
                }`}>{item.label}</span>
              </div>

              <div className="text-3xl text-center py-1">{item.emoji}</div>

              <div className="flex items-center justify-between">
                <span className="text-text-secondary/50 text-[9px] font-mono">♥ {item.likes}</span>
                <div className="flex gap-1">
                  <div className="w-4 h-4 rounded-full bg-surface-card/20 flex items-center justify-center text-[8px] text-text-secondary">💬</div>
                  <div className="w-4 h-4 rounded-full bg-surface-card/20 flex items-center justify-center text-[8px] text-text-secondary">↗</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom nav bar - Coral themed */}
        <div className="absolute bottom-0 left-0 right-0 h-14 bg-surface-dark/80 backdrop-blur-xl border-t border-surface-border flex items-center justify-around px-4">
          {['🏠','🔍','➕','👻','👤'].map((icon, i) => (
            <button 
              key={i} 
              className={`text-lg transition-all duration-300 hover:scale-110 ${
                i === 2 
                  ? 'bg-gradient-to-br from-coral to-coral-dark w-9 h-9 rounded-xl flex items-center justify-center text-sm shadow-glow-coral hover:shadow-glow-coral' 
                  : 'text-text-secondary hover:text-coral'
              }`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Glow orb behind phone - Coral themed */}
      <div className={`absolute inset-0 -z-10 blur-3xl opacity-30 rounded-full
        ${isPrimary ? 'bg-coral' : 'bg-coral-dark'}`}
      />
    </motion.div>
  )
}