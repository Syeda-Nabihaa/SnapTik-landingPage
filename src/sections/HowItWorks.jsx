import { motion } from 'motion/react'
import SectionLabel from '../components/SectionLabel'

const steps = [
  {
    num: '01',
    title: 'Download & Sign Up',
    desc: 'Create your account in 30 seconds. No email required — just a username and you\'re in.',
    color: 'text-tok',
    bg: 'from-tok/15 to-tok/5',
    border: 'border-tok/20',
    icon: '📲',
  },
  {
    num: '02',
    title: 'Set Your Vibe',
    desc: 'Choose how your content lives: disappear in 24h like Snapchat or stay forever like TikTok.',
    color: 'text-snap',
    bg: 'from-snap/15 to-snap/5',
    border: 'border-snap/20',
    icon: '🎨',
  },
  {
    num: '03',
    title: 'Record & Edit',
    desc: 'One-tap recording with AI-powered auto-captions, trending sounds and real-time effects.',
    color: 'text-teal',
    bg: 'from-teal/15 to-teal/5',
    border: 'border-teal/20',
    icon: '🎬',
  },
  {
    num: '04',
    title: 'Go Viral & Earn',
    desc: 'Our dual algorithm pushes you to your followers\' friends AND the global For You feed. Get paid instantly.',
    color: 'text-snap',
    bg: 'from-snap/15 to-snap/5',
    border: 'border-snap/20',
    icon: '🚀',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-tok/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <SectionLabel
            label="How It Works"
            title="From zero to"
            highlight="viral in 4 steps"
            center
          />
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col gap-4 p-6 rounded-2xl bg-gradient-to-br ${step.bg} border ${step.border}`}
              >
                {/* Step number */}
                <div className="flex items-center justify-between">
                  <span className={`font-mono font-bold text-xs ${step.color} opacity-60`}>{step.num}</span>
                  <span className="text-2xl">{step.icon}</span>
                </div>

                {/* Large number bg */}
                <div className={`absolute top-2 right-4 font-display font-black text-7xl ${step.color} opacity-5 pointer-events-none select-none`}>
                  {step.num}
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-2 tracking-tight">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 hidden lg:flex items-center justify-center z-10">
                    <span className="text-white/20 text-lg">→</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
