import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

export const NAV_VIEWS = [
  {
    id: 'home',
    label: 'Home',
    tagline: 'Overview & Terminal',
    summary: 'Introduction, interactive developer terminal, and quick navigation hub.',
    coords: { x: 18, y: 58 },
    district: 'Ocean View',
  },
  {
    id: 'about',
    label: 'About',
    tagline: 'Profile, Education & Expertise',
    summary: 'Full-stack background, proficiency metrics, degrees, and core expertise.',
    coords: { x: 34, y: 34 },
    district: 'Downtown North',
  },
  {
    id: 'experience',
    label: 'Experience',
    tagline: 'Career Timeline',
    summary: '4 roles across International Client (UK), InsureTech Skills, Paradise Yatra, and Delonix Travels.',
    coords: { x: 52, y: 50 },
    district: 'Midtown Bay',
  },
  {
    id: 'stack',
    label: 'Stack',
    tagline: 'Interactive Tech Matrix',
    summary: 'Explore 15 core technologies across web, mobile, and cloud with project cross-links.',
    coords: { x: 64, y: 28 },
    district: 'Tech District',
  },
  {
    id: 'work',
    label: 'Projects',
    tagline: 'Featured Productions',
    summary: "Paradise Yatra, InsureTech Skills, My Child's Planner, and TripBazaar.",
    coords: { x: 80, y: 48 },
    district: 'Port & Marina',
  },
  {
    id: 'contact',
    label: 'Contact',
    tagline: 'Direct Inquiry & Links',
    summary: 'Send an email message, copy contact details, or connect on GitHub and LinkedIn.',
    coords: { x: 74, y: 74 },
    district: 'South Beach Pier',
  },
]

const VALID_IDS = new Set(NAV_VIEWS.map((v) => v.id))

export const AMBIENT_TRACKS = [
  { name: 'Sunset Synth', code: '01' },
  { name: 'Night Drive', code: '02' },
  { name: 'Neon Horizon', code: '03' },
]

const CHORD_SETS = [
  [110, 164.81, 220, 261.63, 329.63],
  [87.31, 130.81, 174.61, 220, 261.63],
  [98, 146.83, 196, 246.94, 293.66],
]

const NavigationContext = createContext(null)

function getInitialView() {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.replace('#', '')
  return VALID_IDS.has(hash) ? hash : 'home'
}

export function NavigationProvider({ children }) {
  const [activeView, setActiveView] = useState(getInitialView)
  const [visitedViews, setVisitedViews] = useState(() => [getInitialView()])
  const [mapOpen, setMapOpen] = useState(false)
  const [quickJumpOpen, setQuickJumpOpen] = useState(false)

  const [selectedProjectTitle, setSelectedProjectTitle] = useState(null)
  const [selectedExperienceCompany, setSelectedExperienceCompany] = useState(null)
  const [selectedTechName, setSelectedTechName] = useState('React.js')

  const [ambientOn, setAmbientOn] = useState(false)
  const [stationIdx, setStationIdx] = useState(0)
  const audioRef = useRef(null)

  const navigateTo = useCallback((viewId, options = {}) => {
    if (!VALID_IDS.has(viewId)) return
    if (options.projectTitle) setSelectedProjectTitle(options.projectTitle)
    if (options.company) setSelectedExperienceCompany(options.company)
    if (options.techName) setSelectedTechName(options.techName)

    setActiveView(viewId)
    setVisitedViews((prev) => (prev.includes(viewId) ? prev : [...prev, viewId]))
    setMapOpen(false)
    setQuickJumpOpen(false)

    if (typeof window !== 'undefined' && window.location.hash !== `#${viewId}`) {
      window.history.pushState(null, '', `#${viewId}`)
    }
  }, [])

  // Sync browser back/forward
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (VALID_IDS.has(hash)) {
        setActiveView(hash)
        setVisitedViews((prev) => (prev.includes(hash) ? prev : [...prev, hash]))
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Keyboard shortcuts for fast non-linear exploration
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      const isTyping = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMapOpen(false)
        setQuickJumpOpen((v) => !v)
        return
      }

      if (e.key === 'Escape') {
        setMapOpen(false)
        setQuickJumpOpen(false)
        return
      }

      if (isTyping) return

      if (e.key === '/') {
        e.preventDefault()
        setMapOpen(false)
        setQuickJumpOpen(true)
        return
      }

      if (e.key.toLowerCase() === 'm' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        setQuickJumpOpen(false)
        setMapOpen((v) => !v)
        return
      }

      if (!mapOpen && !quickJumpOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const idx = Number(e.key) - 1
        if (idx >= 0 && idx < NAV_VIEWS.length && e.key >= '1' && e.key <= '6') {
          navigateTo(NAV_VIEWS[idx].id)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mapOpen, quickJumpOpen, navigateTo])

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

  const toggleAmbient = useCallback(() => {
    if (ambientOn) {
      if (audioRef.current) {
        try {
          audioRef.current.ctx.close()
        } catch {
          // ignore
        }
        audioRef.current = null
      }
      setAmbientOn(false)
      return
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) {
        setAmbientOn(true)
        return
      }
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.value = 0.04
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 500
      filter.connect(master)
      master.connect(ctx.destination)

      const freqs = CHORD_SETS[stationIdx % CHORD_SETS.length]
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
      setAmbientOn(true)
    } catch {
      setAmbientOn(true)
    }
  }, [ambientOn, stationIdx])

  const cycleAmbient = useCallback(() => {
    const next = (stationIdx + 1) % AMBIENT_TRACKS.length
    setStationIdx(next)
    if (ambientOn && audioRef.current?.oscs) {
      const freqs = CHORD_SETS[next]
      audioRef.current.oscs.forEach((osc, i) => {
        if (freqs[i]) osc.frequency.setTargetAtTime(freqs[i], audioRef.current.ctx.currentTime, 0.35)
      })
    }
  }, [ambientOn, stationIdx])

  return (
    <NavigationContext.Provider
      value={{
        activeView,
        visitedViews,
        mapOpen,
        setMapOpen,
        quickJumpOpen,
        setQuickJumpOpen,
        navigateTo,
        selectedProjectTitle,
        setSelectedProjectTitle,
        selectedExperienceCompany,
        setSelectedExperienceCompany,
        selectedTechName,
        setSelectedTechName,
        ambientOn,
        stationIdx,
        toggleAmbient,
        cycleAmbient,
      }}
    >
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const ctx = useContext(NavigationContext)
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider')
  return ctx
}
