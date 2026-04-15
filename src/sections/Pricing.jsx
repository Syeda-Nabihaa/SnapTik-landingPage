import SectionLabel from '../components/SectionLabel'
import PricingCard from '../components/PricingCard'
import { motion } from 'motion/react'

const plans = [
  {
    plan: 'FREE',
    price: 0,
    perks: [
      'Unlimited short-form posts',
      '24h disappearing stories',
      'Basic effects & filters',
      '1GB cloud storage',
      'Standard analytics',
    ],
    featured: false,
  },
  {
    plan: 'CREATOR PRO',
    price: 12,
    perks: [
      'Everything in Free',
      'Pay-per-view earnings',
      'Full editing suite & sounds',
      '50GB cloud storage',
      'Advanced trend analytics',
      'Verified creator badge',
      'Priority feed placement',
    ],
    featured: true,
  },
  {
    plan: 'STUDIO',
    price: 39,
    perks: [
      'Everything in Creator Pro',
      'Team collaboration tools',
      'Brand deal marketplace',
      'Unlimited storage',
      'API access',
      'Dedicated account manager',
    ],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-tok/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-14">
          <SectionLabel
            label="Pricing"
            title="Start free."
            highlight="Scale huge."
            desc="No hidden fees. Cancel anytime. The creator economy finally has a fair deal."
            center
          />

          {/* Toggle (decorative) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-8 glass-card px-2 py-1.5 rounded-full flex gap-1 items-center"
          >
            <button className="bg-tok/20 text-tok tag px-5 py-2 rounded-full text-xs">Monthly</button>
            <button className="text-white/40 tag px-5 py-2 rounded-full text-xs hover:text-white transition-colors">
              Yearly <span className="text-snap ml-1">−20%</span>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <PricingCard key={plan.plan} {...plan} delay={i * 0.1} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center tag text-white/25 mt-10"
        >
          All plans include end-to-end encryption · No ads, ever · Cancel anytime
        </motion.p>
      </div>
    </section>
  )
}
