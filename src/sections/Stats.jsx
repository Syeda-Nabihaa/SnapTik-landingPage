import { motion } from 'motion/react'
import StatCounter from '../components/StatCounter'
import Marquee from '../components/Marquee'

const marqueeItems = [
  'TikTok Energy', 'Snapchat Soul', 'Creator First', 'Privacy Native',
  'Viral by Design', 'Ephemeral Moments', 'Live Collab', 'Sound First',
  'Ghost Mode', 'Algorithm Magic',
]

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 overflow-hidden">
      {/* Divider marquees */}
      <div className="mb-20 overflow-hidden">
        <Marquee items={marqueeItems} />
        <div className="mt-3">
          <Marquee items={marqueeItems} reverse />
        </div>
      </div>

      {/* Main stats */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 md:p-16 relative overflow-hidden"
        >
          {/* Background gradient blob */}
          <div className="absolute inset-0 bg-gradient-to-br from-tok/8 via-transparent to-teal/8 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-snap/15 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
            <StatCounter value={12} suffix="M+" label="Active Creators" accent="tok" delay={0} />
            <StatCounter value={850} suffix="M+" label="Daily Views" accent="snap" delay={0.1} />
            <StatCounter value={94} suffix="%" label="Retention Rate" accent="teal" delay={0.2} />
            <StatCounter value={3} suffix="×" label="More Earnings" accent="snap" delay={0.3} />
          </div>

          {/* Decorative dividers */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-px h-16 bg-white/10 hidden md:block" />
          <div className="absolute top-1/2 left-2/4 -translate-y-1/2 w-px h-16 bg-white/10 hidden md:block" />
          <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-px h-16 bg-white/10 hidden md:block" />
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="font-display font-bold text-2xl md:text-3xl text-white/80 leading-snug max-w-2xl mx-auto">
            "SnapTok isn't a clone — it's the platform that was{' '}
            <span className="text-tok">always missing."</span>
          </p>
          <footer className="mt-4 tag text-white/30">— TechCrunch, 2025 App of the Year</footer>
        </motion.blockquote>
      </div>
    </section>
  )
}
