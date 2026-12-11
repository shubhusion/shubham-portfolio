import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Presentation, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

const deckId = '1GEVJ8KWo4r5BhVn3nEGL8wgIJU-IrvRQQonEei75TtI'
const embedUrl = `https://docs.google.com/presentation/d/${deckId}/embed?start=false&loop=false&delayms=3000`
const viewUrl = `https://docs.google.com/presentation/d/${deckId}/present`
const pdfUrl = '/decks/prentline-buildathon.pdf'

const highlights = [
  {
    label: 'The problem',
    body: 'Gloved hands cannot flip manuals, destructive actions go unchecked, mentoring does not scale and supervision is blind until a bad batch ships.',
  },
  {
    label: 'The response',
    body: 'AI SOP Studio, a QR pre-flight camera, hands-free coaching with L1–L5 hints and PPE gates, plus supervisor takeover and analytics.',
  },
  {
    label: 'The architecture',
    body: 'A Flutter PWA talks to a stateful Go gateway, Gemini Live and Flash, Google Cloud state, Redis relay and FastAPI alerts.',
  },
]

export default function PrentlineDeck() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [open])

  return (
    <div className="mt-24">
      <Reveal delay={0.1}>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-4 h-px bg-violet-light" />
          <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-violet-light">
            Buildathon deck
          </span>
        </div>
        <h3
          className="font-display font-bold tracking-[-0.03em] text-white mb-10"
          style={{ fontSize: 'clamp(1.75rem,3.5vw,2.5rem)' }}
        >
          The buildathon, <span className="text-gradient">in seven slides.</span>
        </h3>
      </Reveal>

      <Reveal delay={0.15}>
        <div
          className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-px rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(124,58,237,0.1)',
            background: 'rgba(124,58,237,0.06)',
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Preview the Prentline buildathon deck"
            className="group relative min-h-[290px] overflow-hidden text-left"
            style={{ background: '#0A0A0F' }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 18% 18%, rgba(124,58,237,0.28), transparent 55%), radial-gradient(circle at 88% 84%, rgba(96,165,250,0.16), transparent 50%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div
              className="pointer-events-none absolute -right-5 -bottom-12 font-display font-bold leading-none text-white/[0.035]"
              style={{ fontSize: '12rem', letterSpacing: '-0.06em' }}
              aria-hidden="true"
            >
              07
            </div>

            <div className="relative flex h-full min-h-[290px] flex-col justify-between p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-violet-light">
                  Hare&amp;Tortoise · Startup Buildathon
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/35">
                  07 slides
                </span>
              </div>

              <div className="max-w-xl py-8">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/45 mb-3">
                  Prentline AI
                </div>
                <div
                  className="font-display font-bold tracking-[-0.03em] text-white"
                  style={{ fontSize: 'clamp(1.6rem,3vw,2.5rem)', lineHeight: 0.95 }}
                >
                  Hands-free coaching,
                  <br />
                  <span className="text-gradient">from SOP to scorecard.</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase text-white/60 transition-colors group-hover:text-white">
                  <Presentation size={13} />
                  Preview deck
                </span>
                <span className="font-mono text-[10px] text-white/30">Google Slides</span>
              </div>
            </div>

            <div className="absolute inset-0 border border-transparent transition-colors group-hover:border-violet/40" />
          </button>

          <div className="p-7" style={{ background: 'rgba(10,10,15,1)' }}>
            <p className="text-[13px] text-white/55 leading-relaxed font-light">
              Seven slides submitted to the Hare&amp;Tortoise Startup Buildathon (India, 2026): the
              shop-floor problem, the four-part product response, the live architecture and the
              Google AI stack behind it.
            </p>

            <ul className="mt-5 space-y-3">
              {highlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="flex gap-3 text-[12.5px] text-white/50 leading-relaxed font-light"
                >
                  <span className="mt-2.5 w-4 h-px bg-gradient-to-r from-violet to-blue-400 flex-shrink-0" />
                  <span>
                    <span className="text-white/75">{highlight.label}.</span> {highlight.body}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-medium text-[13px] text-white transition-colors duration-300"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
              >
                View deck <ArrowUpRight size={14} />
              </button>
              <a
                href={pdfUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-medium text-[13px] text-white/60 hover:text-white transition-colors duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <Download size={14} /> Download PDF
              </a>
            </div>

            <div className="mt-3 font-mono text-[10px] text-white/35">
              PDF · 573 KB · view-only Google Slides
            </div>
          </div>
        </div>
      </Reveal>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Prentline buildathon deck"
              className="relative w-full max-w-6xl overflow-hidden border border-violet/25 bg-[#0A0A0F] shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between gap-4 border-b border-violet/15 px-5 py-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-violet-light">
                    Hare&amp;Tortoise · Startup Buildathon
                  </div>
                  <div className="font-display text-sm font-semibold text-white">
                    Prentline AI — 7-slide deck
                  </div>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close deck"
                  className="flex h-9 w-9 items-center justify-center text-white/50 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="aspect-video bg-black">
                <iframe
                  src={embedUrl}
                  title="Prentline AI — Hare&Tortoise Startup Buildathon deck"
                  className="h-full w-full"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet/15 px-5 py-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
                  Google Slides · view-only
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55 hover:text-white transition-colors"
                  >
                    Open in Google Slides <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55 hover:text-white transition-colors"
                  >
                    Download PDF <Download size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
