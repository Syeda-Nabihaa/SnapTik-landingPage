import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import PhoneMockup from '../components/PhoneMockup'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-tok/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-teal/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-snap/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        {/* Left text */}
        <div className="flex-1 flex flex-col gap-6 lg:gap-8 max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full w-fit border-white/10"
          >
            <span className="w-2 h-2 rounded-full bg-tok animate-pulse" />
            <span className="tag text-white/60 text-[11px]">Where TikTok meets Snapchat</span>
            <span className="tag text-tok text-[11px]">→ Now Live</span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-6xl md:text-7xl xl:text-8xl text-white tracking-tight leading-[0.95]"
            >
              Create.
              <br />
              <span className="text-tok glow-tok">Snap.</span>
              <span className="gradient-text">Go Viral.</span>
            </motion.h1>
          </div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-white/50 text-lg leading-relaxed max-w-md font-body"
          >
            The first platform that combines TikTok's viral engine with Snapchat's
            raw authenticity. Short-form content that disappears — or lives forever.
            <span className="text-snap"> You decide.</span>
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <motion.button
              className="btn-primary px-8 py-4 rounded-2xl text-base"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Download Free ↓
            </motion.button>
            <motion.button
              className="glass-card px-8 py-4 rounded-2xl text-sm font-display font-bold text-white/70 hover:text-white border-white/10 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              ▶ Watch Demo
            </motion.button>
          </motion.div>
        </div>

        {/* Right phones */}
        <div className="flex-1 relative flex items-center justify-center h-[520px] lg:h-[580px] m-20">
          <div className="absolute inset-0 flex items-center justify-center gap-[-40px]">
            <div className="relative z-20 translate-x-10 lg:translate-x-0">
              <PhoneMockup variant="primary" delay={0.4} />
            </div>
            <div className="relative z-10 -translate-x-10 lg:translate-x-0 scale-90 opacity-80">
              <PhoneMockup variant="secondary" delay={0.6} />
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5, type: 'spring' }}
            className="absolute top-8 left-4 glass-card px-3 py-2 rounded-xl z-30"
          >
            <div className="tag text-teal text-[10px]">👻 Snap Sent</div>
            <div className="font-display font-bold text-xs text-white mt-0.5">2.1M views</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
            className="absolute bottom-20 right-2 glass-card px-3 py-2 rounded-xl z-30"
          >
            <div className="tag text-snap text-[10px]">🔥 Trending</div>
            <div className="font-display font-bold text-xs text-white mt-0.5">#SnapTok</div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="tag text-white/25 text-[10px]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}