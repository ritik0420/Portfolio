import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const links = [
  { id: 'home', label: 'Home', code: '01' },
  { id: 'about', label: 'About', code: '02' },
  { id: 'experience', label: 'Experience', code: '03' },
  { id: 'stack', label: 'Stack', code: '04' },
  { id: 'work', label: 'Projects', code: '05' },
  { id: 'contact', label: 'Contact', code: '06' },
]

const STATIONS = [
  { name: 'AMBIENT', freq: '01', track: 'Sunset Synth' },
  { name: 'AMBIENT', freq: '02', track: 'Night Drive' },
  { name: 'AMBIENT', freq: '03', track: 'Neon Horizon' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [radioOn, setRadioOn] = useState(false)
  const [stationIdx, setStationIdx] = useState(0)

  const audioRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map((l) => l.id)
    const observers = []
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id)
          })
        },
        { rootMargin: '-35% 0px -50% 0px' },
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.ctx.close()
        } catch {
          // ignore
        }
      }
    }
  }, [])

  const toggleRadio = () => {
    if (radioOn) {
      if (audioRef.current) {
        try {
          audioRef.current.ctx.close()
        } catch {
          // ignore
        }
        audioRef.current = null
      }
      setRadioOn(false)
      return
    }

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) {
        setRadioOn(true)
        return
      }
      const ctx = new AudioContext()
      const master = ctx.createGain()
      master.gain.value = 0.045
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 520
      filter.connect(master)
      master.connect(ctx.destination)

      const chordSets = [
        [110, 164.81, 220, 261.63, 329.63],
        [87.31, 130.81, 174.61, 220, 261.63],
        [98, 146.83, 196, 246.94, 293.66],
      ]
      const freqs = chordSets[stationIdx % chordSets.length]
      const oscs = freqs.map((f, i) => {
        const osc = ctx.createOscillator()
        osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle'
        osc.frequency.value = f
        osc.detune.value = (i - 2) * 5
        osc.connect(filter)
        osc.start()
        return osc
      })
      audioRef.current = { ctx, oscs }
      setRadioOn(true)
    } catch {
      setRadioOn(true)
    }
  }

  const cycleStation = () => {
    const next = (stationIdx + 1) % STATIONS.length
    setStationIdx(next)
    if (radioOn && audioRef.current?.oscs) {
      const chordSets = [
        [110, 164.81, 220, 261.63, 329.63],
        [87.31, 130.81, 174.61, 220, 261.63],
        [98, 146.83, 196, 246.94, 293.66],
      ]
      const freqs = chordSets[next]
      audioRef.current.oscs.forEach((osc, i) => {
        if (freqs[i]) osc.frequency.setTargetAtTime(freqs[i], audioRef.current.ctx.currentTime, 0.35)
      })
    }
  }

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const station = STATIONS[stationIdx]

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-vice-pink/20 bg-vice-night/85 py-2.5 shadow-[0_12px_40px_rgba(8,4,16,0.85)] backdrop-blur-2xl'
          : 'bg-gradient-to-b from-vice-night/85 via-vice-night/40 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        {/* Brand Monogram */}
        <button
          type="button"
          onClick={() => go('home')}
          className="group flex items-center gap-3 text-left"
          aria-label="Back to top"
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-vice-pink/40 bg-gradient-to-br from-vice-violet via-vice-magenta to-vice-orange p-[1px] shadow-glow-sm transition-transform duration-300 group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-vice-night/90">
              <span className="font-display text-xl tracking-wider vice-sunset-text">RK</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <span className="block font-display text-xl tracking-[0.12em] text-vice-cream">RITIK KAINTURA</span>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-vice-mist/70">
              FULL STACK DEVELOPER
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:gap-2 md:flex" aria-label="Primary navigation">
          {links.map(({ id, label }) => {
            const isActive = activeId === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-vice-cream' : 'text-vice-mist/75 hover:text-vice-cyan'
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan shadow-[0_0_12px_rgba(255,59,154,0.9)]"
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right Controls: Ambient Sound + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-vice-plum/80 px-2.5 py-1 backdrop-blur-md lg:flex">
            <button
              type="button"
              onClick={toggleRadio}
              className="flex items-center gap-2 text-left"
              title={radioOn ? 'Mute ambient synth' : 'Play ambient synth'}
              aria-pressed={radioOn}
            >
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                <span className={`w-[2px] rounded-full bg-vice-pink ${radioOn ? 'h-3 eq-bar-1' : 'h-1.5 opacity-50'}`} />
                <span className={`w-[2px] rounded-full bg-vice-orange ${radioOn ? 'h-3.5 eq-bar-2' : 'h-2 opacity-50'}`} />
                <span className={`w-[2px] rounded-full bg-vice-gold ${radioOn ? 'h-2.5 eq-bar-3' : 'h-1 opacity-50'}`} />
                <span className={`w-[2px] rounded-full bg-vice-cyan ${radioOn ? 'h-3 eq-bar-4' : 'h-1.5 opacity-50'}`} />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-vice-cream">
                {station.track}
              </span>
            </button>
            <button
              type="button"
              onClick={cycleStation}
              className="ml-0.5 rounded-full border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-vice-mist/80 transition hover:border-vice-cyan/50 hover:text-vice-cyan"
              title="Switch ambient tone"
              aria-label="Switch ambient tone"
            >
              {station.freq}
            </button>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-vice-plum/70 md:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-0.5 w-5 rounded bg-vice-cream transition-transform duration-200 ${
                open ? 'translate-y-[4px] rotate-45 bg-vice-pink' : ''
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded bg-vice-cyan transition-transform duration-200 ${
                open ? '-translate-y-[4px] -rotate-45 bg-vice-cyan' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Scroll Progress Gradient Line */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-vice-pink via-vice-orange to-vice-cyan"
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-vice-pink/20 bg-vice-night/95 px-5 py-5 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {links.map(({ id, label, code }) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-mono text-sm font-semibold uppercase tracking-widest transition ${
                  activeId === id
                    ? 'border border-vice-pink/40 bg-vice-pink/15 text-vice-cream'
                    : 'text-vice-mist hover:bg-white/5 hover:text-vice-cyan'
                }`}
              >
                <span>{label}</span>
                <span className="text-xs text-vice-pink">{code}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={toggleRadio}
              className="flex items-center gap-2 rounded-full border border-vice-cyan/30 bg-vice-cyan/10 px-3 py-1.5 font-mono text-xs text-vice-cyan"
            >
              <span>{radioOn ? '■ MUTE' : '▶ SOUND'}</span>
              <span>{station.track}</span>
            </button>
            <button
              type="button"
              onClick={cycleStation}
              className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-xs text-vice-mist"
            >
              Next Tone
            </button>
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  )
}
