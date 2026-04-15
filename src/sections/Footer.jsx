import { motion } from 'motion/react'

const links = {
  Product: ['Features', 'How It Works', 'Pricing', 'Changelog', 'Roadmap'],
  Creators: ['Creator Fund', 'Brand Deals', 'Analytics', 'Studio Tools', 'API'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Investors'],
  Legal: ['Privacy', 'Terms', 'Cookie Policy', 'DMCA', 'Security'],
}

const socials = [
  { icon: '🎵', label: 'TikTok' },
  { icon: '👻', label: 'Snapchat' },
  { icon: '📸', label: 'Instagram' },
  { icon: '𝕏', label: 'Twitter/X' },
  { icon: '💼', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 pt-16 pb-8 overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-tok/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          {/* Brand */}
          <div className="flex-[1.5] flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-2">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-tok to-snap rotate-12" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-black font-display font-black text-lg">S</span>
                </div>
              </div>
              <span className="font-display font-black text-xl tracking-tight">
                Snap<span className="text-tok">Tok</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              The first platform that merges TikTok's viral engine with Snapchat's authenticity. Create freely. Earn fairly.
            </p>
            {/* Socials */}
            <div className="flex gap-2 mt-2">
              {socials.map((s) => (
                <motion.button
                  key={s.label}
                  className="w-9 h-9 glass-card rounded-xl flex items-center justify-center text-sm hover:border-white/20 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  title={s.label}
                >
                  {s.icon}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex-[3] grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h4 className="tag text-white/30 text-[11px] mb-4">{category}</h4>
                <ul className="flex flex-col gap-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-white/50 text-sm hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/8">
          <span className="tag text-white/25 text-[10px]">
            © 2025 SnapTok Inc. All rights reserved. Made with 🔥 for creators everywhere.
          </span>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="tag text-white/30 text-[10px]">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
