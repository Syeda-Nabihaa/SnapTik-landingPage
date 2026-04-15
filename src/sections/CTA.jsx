import { motion } from 'motion/react'

export default function CTA() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden p-px"
        >
          {/* Gradient border - Coral theme */}
          <div className="absolute inset-0 " />

          <div className="relative rounded-[calc(1.5rem-1px)] bg-surface-dark px-8 py-16 md:px-16 md:py-24 flex flex-col items-center text-center gap-8 overflow-hidden">
            {/* Inner glow orbs - Coral themed */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-coral/25 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-coral-dark/20 rounded-full blur-[80px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-coral-light/15 rounded-full blur-[60px]" />

            {/* Animated decoration - Coral theme */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-7xl relative z-10"
            >
              🚀
            </motion.div>

            <div className="relative z-10 flex flex-col gap-4">
              <span className="tag text-coral text-xs flex items-center gap-2 justify-center">
                <span className="w-3 h-px bg-coral" />
                Limited Early Access
                <span className="w-3 h-px bg-coral" />
              </span>
              <h2 className="font-display font-black text-5xl md:text-6xl text-text-primary tracking-tight leading-[0.95]">
                Your moment is{' '}
                <span className="text-gradient-coral">right now.</span>
              </h2>
              <p className="text-text-secondary text-lg max-w-lg mx-auto">
                Join 12 million creators who chose authenticity over algorithm games. First 100K early access users get Creator Pro free for life.
              </p>
            </div>

            {/* App store buttons */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center">
              <motion.button
                className="px-10 py-4 rounded-2xl text-base min-w-[200px] font-semibold bg-gradient-to-r from-coral to-coral-dark text-white shadow-glow-coral hover:shadow-glow-coral transition-all"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                🍎 App Store
              </motion.button>
              <motion.button
                className="glass-card px-10 py-4 rounded-2xl text-base font-display font-bold text-text-primary border border-surface-border min-w-[200px] hover:border-coral hover:text-coral transition-all duration-300"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                🤖 Google Play
              </motion.button>
            </div>

            {/* Live counter */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="relative z-10 flex items-center gap-4 glass-card px-6 py-3 rounded-full"
            >
              <div className="flex -space-x-2">
                {['🧑🏻','👩🏽','🧔🏾'].map((e, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-surface-card border border-surface-border flex items-center justify-center text-sm">
                    {e}
                  </div>
                ))}
              </div>
              <span className="text-text-secondary text-sm">
                <span className="text-coral font-bold">4,231</span> people signed up today
              </span>
              <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}