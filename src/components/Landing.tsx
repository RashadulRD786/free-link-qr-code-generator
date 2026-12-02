import { motion } from 'framer-motion'
import { useState } from 'react'
import { FAQ, FEATURES, STEPS } from '../content'

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
}

function SectionHead({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <motion.div {...reveal} className="mx-auto mb-10 max-w-2xl text-center">
      <div className="label mb-3 text-[var(--accent-text)]">{eyebrow}</div>
      <h2 id={id} className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    </motion.div>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-8">
      <SectionHead eyebrow="How it works" title="Three steps to your QR code" id="how-title" />
      <ol className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            {...reveal}
            transition={{ ...reveal.transition, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass relative p-6"
          >
            <span className="absolute right-5 top-4 text-5xl font-extrabold text-[var(--a1)] opacity-15" aria-hidden>{i + 1}</span>
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl text-2xl" style={{ background: 'var(--field)' }} aria-hidden>{s.icon}</span>
            <h3 className="mb-1.5 text-lg font-bold">{s.title}</h3>
            <p className="text-[var(--muted)]">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-8">
      <SectionHead eyebrow="Why use it" title="Everything you need, nothing you don't" id="features-title" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.li
            key={f.title}
            {...reveal}
            transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass !rounded-3xl p-6"
          >
            <span className="mb-3 block text-2xl" aria-hidden>{f.icon}</span>
            <h3 className="mb-1 font-bold">{f.title}</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{f.text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-8">
      <SectionHead eyebrow="FAQ" title="Questions, answered" id="faq-title" />
      <div className="space-y-3">
        {FAQ.map((item, i) => {
          const isOpen = open === i
          return (
            <motion.div key={item.q} {...reveal} className="glass !rounded-2xl">
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-bold"
                >
                  {item.q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }} className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg text-white" style={{ background: 'var(--grad)' }} aria-hidden>
                    +
                  </motion.span>
                </button>
              </h3>
              {/* Answers stay in the DOM so search engines and screen readers can read them. */}
              <motion.div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ overflow: 'hidden', visibility: isOpen ? 'visible' : 'hidden' }}
              >
                <p className="px-5 pb-5 leading-relaxed text-[var(--muted)]">{item.a}</p>
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function Cta() {
  function start() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => document.getElementById('url-input')?.focus({ preventScroll: true }), 450)
  }
  return (
    <motion.section {...reveal} aria-labelledby="cta-title" className="glass relative overflow-hidden px-6 py-14 text-center">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 50% 120%, var(--a2), transparent 60%)' }} aria-hidden />
      <h2 id="cta-title" className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to make yours?</h2>
      <p className="relative mx-auto mt-3 max-w-md text-[var(--muted)]">It takes about ten seconds. No account needed.</p>
      <motion.button type="button" onClick={start} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="btn btn-primary relative mt-7 !px-7 !py-4 text-base">
        Create a QR code ↑
      </motion.button>
    </motion.section>
  )
}

export function Landing() {
  return (
    <div className="mx-auto mt-24 flex w-full max-w-6xl flex-col gap-24 px-5 pb-16 sm:mt-32 sm:gap-28 sm:px-8">
      <HowItWorks />
      <Features />
      <Faq />
      <Cta />
    </div>
  )
}
