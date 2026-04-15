import { motion } from 'motion/react'
import SectionLabel from '../components/SectionLabel'
import FeatureCard from '../components/FeatureCard'

const features = [
  {
    icon: '⚡',
    title: 'SnapFeed Algorithm',
    desc: 'Our hybrid AI merges TikTok\'s For You engine with Snap\'s friend graph — content you love, from people you trust.',
    accent: 'tok',
  },
  {
    icon: '👻',
    title: 'Ghost Mode Stories',
    desc: '24-hour disappearing videos with TikTok-style effects and music. Authentic moments, no archive anxiety.',
    accent: 'snap',
  },
  {
    icon: '🎵',
    title: 'Viral Sound Studio',
    desc: 'Create, remix and trend-jack sounds in real time. Watch your audio go viral with live attribution tracking.',
    accent: 'teal',
  },
  {
    icon: '💰',
    title: 'Creator Monetization',
    desc: 'Earn from views, tips, brand deals and subscription snaps. First platform to pay creators per disappearing view.',
    accent: 'snap',
  },
  {
    icon: '🤝',
    title: 'SnapCollab',
    desc: 'Duet, stitch and co-create with anyone on earth. Real-time collaborative recording across devices.',
    accent: 'teal',
  },
  {
    icon: '🛡️',
    title: 'Privacy First',
    desc: 'E2E encryption on DMs, optional ghost posting, and full control over who sees what — always.',
    accent: 'tok',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-36 overflow-hidden">
      {/* Bg accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-16">
          <div className="flex-1">
            <SectionLabel
              label="Platform Features"
              title="Everything you"
              highlight="ever wanted"
              desc="We took the best from both worlds and built something neither of them dared to make."
            />
          </div>

          {/* Inline stat teaser */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 glass-card p-6 rounded-2xl flex flex-col justify-between max-w-sm self-start"
          >
            <div className="flex items-start justify-between mb-6">
              <span className="tag text-white/30">This week</span>
              <span className="tag text-teal">↑ 34% growth</span>
            </div>

            {[
              { label: 'Avg watch time', value: '94%', bar: 'bg-tok' },
              { label: 'Story completion', value: '78%', bar: 'bg-snap' },
              { label: 'Creator earnings', value: '3.2×', bar: 'bg-teal' },
            ].map((stat) => (
              <div key={stat.label} className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <span className="tag text-white/50 text-[10px]">{stat.label}</span>
                  <span className="font-mono text-white text-xs font-bold">{stat.value}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${stat.bar} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.value.includes('%') ? stat.value : '80%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
