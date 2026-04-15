import { motion } from 'motion/react'
import SectionLabel from '../components/SectionLabel'
import CreatorCard from '../components/CreatorCard'

const creators = [
  { name: 'Nova Reyes', handle: '@nova.creates', followers: '8.2M', category: 'Dance & Vibes', emoji: '💃' },
  { name: 'Kai Storm', handle: '@kaistorm', followers: '5.6M', category: 'Comedy', emoji: '😂' },
  { name: 'Mia Flux', handle: '@miaflux', followers: '12.1M', category: 'Beauty & Fashion', emoji: '✨' },
  { name: 'Zeke Wild', handle: '@zekewild', followers: '3.8M', category: 'Street Food', emoji: '🍜' },
  { name: 'Luna Ray', handle: '@lunaray', followers: '7.3M', category: 'Travel & Life', emoji: '🌍' },
  { name: 'Jace Beats', handle: '@jacebeats', followers: '4.5M', category: 'Music & Prod.', emoji: '🎵' },
]

export default function Creators() {
  return (
    <section id="for-creators" className="relative py-24 md:py-36 overflow-hidden">
      {/* Left glow */}
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-snap/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-8">
            <SectionLabel
              label="For Creators"
              title="Your content."
              highlight="Your empire."
              desc="SnapTok was built for creators first. Monetize every view — whether your content disappears in 24 hours or lives forever."
            />

            {/* Creator perks */}
            <div className="flex flex-col gap-3">
              {[
                { icon: '💸', text: 'Pay-per-view on ephemeral content (industry first)' },
                { icon: '📈', text: 'Real-time analytics with trend prediction AI' },
                { icon: '🎨', text: 'Professional editing suite, free on all plans' },
                { icon: '🔒', text: 'IP protection and content watermarking built in' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.2 }}
                  className="flex items-start gap-3 glass-card px-4 py-3 rounded-xl"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-white/65 text-sm leading-snug">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="btn-primary px-8 py-4 rounded-2xl text-sm w-fit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Apply for Creator Fund →
            </motion.button>
          </div>

          {/* Right: creator cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {creators.map((c, i) => (
              <CreatorCard key={c.handle} {...c} index={i} delay={i * 0.07 + 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
