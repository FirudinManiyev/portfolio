import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import fmLogo from '../assets/fm_logo.webp'
import { navigationLinks, socialLinks } from '../data/site'
import SocialIcon from './SocialIcon'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="relative mx-auto max-w-7xl rounded-[2rem] border border-white/20 bg-neutral-900/70 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:rounded-[2.5rem] sm:px-4 sm:py-2.5">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="shrink-0 rounded-full" aria-label="Ana səhifə">
            <img src={fmLogo} alt="FM logo" width={56} height={56} decoding="async" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
          </Link>
          <div className="hidden items-center gap-2 xl:flex">
            {socialLinks.map(({ href, label, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-yellow-200">
                <SocialIcon name={icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
          <nav aria-label="Əsas naviqasiya" className="hidden items-center gap-1 lg:flex">
            {navigationLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => [
                'inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors',
                isActive ? 'bg-yellow-300 text-neutral-950' : 'text-neutral-200 hover:bg-white/8 hover:text-white',
              ].join(' ')}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="ml-auto hidden min-h-11 shrink-0 items-center gap-2 rounded-full border border-yellow-200/40 bg-yellow-300 px-5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-yellow-200 sm:inline-flex lg:ml-0">
            Əlaqə saxla <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </NavLink>
          <button ref={menuButtonRef} type="button" aria-label={isMenuOpen ? 'Menyunu bağla' : 'Menyunu aç'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen((open) => !open)} className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden">
            {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div id="mobile-navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="mt-2 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-white/10 bg-neutral-950/95 p-3 lg:hidden">
              <nav aria-label="Mobil naviqasiya" className="grid gap-1">
                {navigationLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => ['flex min-h-11 items-center rounded-2xl px-4 text-sm transition-colors', isActive ? 'bg-yellow-300 text-neutral-950' : 'text-neutral-200 hover:bg-white/8'].join(' ')}>
                    {link.label}
                  </NavLink>
                ))}
                <NavLink to="/contact" onClick={() => setIsMenuOpen(false)} className="mt-2 flex min-h-11 items-center justify-between rounded-2xl bg-yellow-300 px-4 text-sm font-semibold text-neutral-950">
                  Əlaqə saxla <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </NavLink>
              </nav>
              <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
                {socialLinks.map(({ href, label, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-neutral-200 transition-colors hover:bg-white/10">
                    <SocialIcon name={icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Header
