import { motion } from 'framer-motion'
import { APP_NAME } from '../config'

export function Header({ theme, onToggle }: { theme: 'light' | 'dark'; onToggle: () => void }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <a href={import.meta.env.BASE_URL} className="flex items-center gap-2.5 font-extrabold tracking-tight">
        <motion.img
          src={`${import.meta.env.BASE_URL}favicon.svg`}
          alt=""
          width={34}
          height={34}
          whileHover={{ rotate: 12, scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        />
        <span className="text-lg">{APP_NAME}</span>
      </a>
      <div className="flex items-center gap-1 sm:gap-3">
      <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-semibold text-[var(--muted)] sm:flex">
        <a href="#how-it-works" className="transition-colors hover:text-[var(--accent-text)]">How it works</a>
        <a href="#features" className="transition-colors hover:text-[var(--accent-text)]">Features</a>
        <a href="#faq" className="transition-colors hover:text-[var(--accent-text)]">FAQ</a>
      </nav>
      <button
        type="button"
        onClick={onToggle}
        className="btn btn-ghost !p-2.5"
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="block text-lg leading-none"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </motion.span>
      </button>
      </div>
    </header>
  )
}
