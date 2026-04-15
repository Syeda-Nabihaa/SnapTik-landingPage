import { motion } from 'motion/react'
import SectionLabel from '../components/SectionLabel'

const testimonials = [
  {
    quote: "I hit 1M followers in 3 weeks. The algorithm actually surfaces your content to people who will love it — not just random feeds.",
    name: 'Maya Chen',
    role: 'Dance Creator',
    handle: '@mayabeats',
    emoji: '💃',
    accent: 'tok',
  },
  {
    quote: "The ephemeral format feels so real. My engagement tripled because people know my stories actually disappear — no corporate archive.",
    name: 'Darius Webb',
    role: 'Lifestyle Creator',
    handle: '@dariuswebb',
    emoji: '🌊',
    accent: 'teal',
  },
  {
    quote: "I made more in one month on SnapTok than in an entire year on other platforms combined. The creator fund is legit.",
    name: 'Sofia Ruiz',
    role: 'Food Creator',
    handle: '@sofiacooks',
    emoji: '🍳',
    accent: 'snap',
  },
  {
    quote: "Ghost Mode changed everything for me. I can post raw, unfiltered content without it following me forever. Finally.",
    name: 'James Park',
    role: 'Comedy Creator',
    handle: '@jamespark',
    emoji: '😂',
    accent: 'tok',
  },
]

const accentColors = {
  tok: { bg: 'from-tok/10 to-transparent', border: 'border-tok/20', text: 'text-tok' },
  snap: { bg: 'from-snap/10 to-transparent', border: 'border-snap/20', text: 'text-snap' },
  teal: { bg: 'from-teal/10 to-transparent', border: 'border-teal/20', text: 'text-teal' },
}

export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-snap/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-14">
          <SectionLabel
            label="Creator Stories"
            title="Real creators."
            highlight="Real results."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => {
            const a = accentColors[t.accent]
            return (
              <motion.div
                key={t.handle}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className={`glass-card p-7 rounded-2xl bg-gradient-to-br ${a.bg} border ${a.border} transition-all duration-300`}
              >
                {/* Quote mark */}
                <div className={`font-display font-black text-5xl ${a.text} opacity-40 leading-none mb-3`}>"</div>

                <p className="text-white/75 text-base leading-relaxed mb-6 font-body">{t.quote}</p>

                <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${a.bg.replace('from-', 'from-').replace('/10', '/30')} border ${a.border} flex items-center justify-center text-xl`}>
                    {t.emoji}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-white">{t.name}</div>
                    <div className="tag text-white/35 text-[10px]">{t.role} · {t.handle}</div>
                  </div>
                  <div className="ml-auto flex">
                    {'★★★★★'.split('').map((s, j) => (
                      <span key={j} className={`${a.text} text-xs`}>{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
