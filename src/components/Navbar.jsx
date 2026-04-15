import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const navLinks = ['Features', 'For Creators', 'Stats', 'Pricing']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > 40))
    return unsub
  }, [scrollY])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className={`mx-auto max-w-7xl px-6 flex items-center justify-between transition-all duration-500 ${
        scrolled ? 'glass-card py-3 px-6 mx-4 rounded-2xl' : ''
      }`}>
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.03 }}
        >
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-coral to-coral-dark rotate-12 group-hover:rotate-0 transition-transform duration-300" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-black font-display font-black text-lg">S</span>
            </div>
          </div>
          <span className="font-display font-black text-xl tracking-tight text-text-primary">
            Snap<span className="text-coral">Tik</span>
          </span>
        </motion.a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <a
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="tag text-text-secondary hover:text-text-primary transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-coral group-hover:w-full transition-all duration-300" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <motion.a
            href="#"
            className="tag text-text-secondary hover:text-coral transition-colors px-4 py-2"
            whileHover={{ scale: 1.02 }}
          >
            Log in
          </motion.a>
          <motion.button
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-coral to-coral-dark text-white shadow-lg hover:shadow-coral/25 transition-all"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Get Early Access
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <motion.span
            className="w-6 h-0.5 bg-text-primary block"
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-text-primary block"
            animate={{ opacity: menuOpen ? 0 : 1 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-text-primary block"
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden glass-card mx-4 mt-2 overflow-hidden"
        initial={false}
        animate={{ height: menuOpen ? 'auto' : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="tag text-text-secondary hover:text-coral transition-colors py-2"
            >
              {link}
            </a>
          ))}
          <button className="px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-coral to-coral-dark text-white shadow-lg hover:shadow-coral/25 transition-all mt-2">
            Get Early Access
          </button>
        </div>
      </motion.div>
    </motion.nav>
  )
}