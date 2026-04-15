import { motion } from 'motion/react'
import { Check } from 'lucide-react'

export default function PricingCard({ plan, price, perks, featured = false, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={`relative rounded-2xl p-px overflow-hidden transition-all duration-300 ${
        featured
          ? 'shadow-[0_0_60px_rgba(255,107,107,0.3)]'
          : ''
      }`}
    >
      {/* Border gradient - Coral theme */}
      <div className={`absolute inset-0 rounded-2xl ${
        featured
          ? 'bg-gradient-to-br from-coral via-coral-light to-coral-dark'
          : 'bg-surface-border'
      }`} />

      <div className={`relative rounded-[calc(1rem-1px)] p-8 h-full flex flex-col ${
        featured ? 'bg-surface-dark' : 'bg-surface'
      }`}>
        {featured && (
          <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-coral to-coral-light text-white tag px-4 py-1 rounded-full text-[10px] font-bold shadow-glow-coral">
            MOST POPULAR
          </div>
        )}

        <div className="mb-6">
          <span className="tag text-text-secondary text-[11px]">{plan}</span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-display font-black text-4xl text-text-primary">${price}</span>
            <span className="text-text-secondary text-sm mb-1.5">/month</span>
          </div>
        </div>

        <ul className="flex flex-col gap-3 flex-1">
          {perks.map((perk, i) => (
            <motion.li 
              key={i} 
              className="flex items-start gap-2.5"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.1 * i }}
            >
              <Check
                size={14}
                className={`mt-0.5 flex-shrink-0 transition-colors duration-300 ${
                  featured ? 'text-coral' : 'text-text-secondary group-hover:text-coral'
                }`}
              />
              <span className="text-text-secondary text-sm leading-snug transition-colors duration-300 group-hover:text-text-primary">
                {perk}
              </span>
            </motion.li>
          ))}
        </ul>

        <motion.button
          className={`mt-8 w-full py-3 rounded-xl font-display font-bold text-sm transition-all duration-200 ${
            featured
              ? 'bg-gradient-to-r from-coral to-coral-dark text-white shadow-glow-coral hover:shadow-glow-coral'
              : 'border border-surface-border text-text-secondary hover:border-coral hover:text-coral bg-transparent'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {featured ? 'Start Creating' : 'Get Started'}
        </motion.button>
      </div>
    </motion.div>
  )
}