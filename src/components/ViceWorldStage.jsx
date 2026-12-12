import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { NAV_VIEWS, useNavigation } from '../context/NavigationContext'
import PalmSilhouette from './PalmSilhouette'

export default function ViceWorldStage() {
  const reduceMotion = useReducedMotion()
  const { activeView } = useNavigation()
  const [finePointer, setFinePointer] = useState(false)

  const activeIdx = Math.max(0, NAV_VIEWS.findIndex((v) => v.id === activeView))

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 24, mass: 0.6 })

  const sunShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14])
  const sunShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])
  const skylineShiftX = useTransform(smoothX, [-0.5, 0.5], [-20, 20])
  const palmShiftX = useTransform(smoothX, [-0.5, 0.5], [-28, 28])

  useEffect(() => {
    if (reduceMotion || typeof window === 'undefined') return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setFinePointer(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [reduceMotion])

  useEffect(() => {
    if (!finePointer || reduceMotion) return
    const onMove = (e) => {
      pointerX.set(e.clientX / window.innerWidth - 0.5)
      pointerY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [finePointer, pointerX, pointerY, reduceMotion])

  const cameraPanPercent = -(activeIdx - 2.5) * 1.8
  const enableParallax = finePointer && !reduceMotion

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-vice-night" aria-hidden="true">
        {/* Sunset Sky Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080312] via-[#260942] via-52% to-[#07030e]" />
        <div className="absolute inset-x-0 top-[6%] h-[72%] bg-[radial-gradient(ellipse_78%_55%_at_50%_55%,rgba(255,59,154,0.22),rgba(255,120,71,0.14)_45%,transparent_75%)]" />

        {/* Panning Horizon Container (GPU transform only) */}
        <motion.div
          animate={reduceMotion ? undefined : { x: `${cameraPanPercent}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 will-change-transform"
        >
          {/* Retro Vice Sun (radial glow replaces heavy CSS blur filter) */}
          <motion.div
            style={enableParallax ? { x: sunShiftX, y: sunShiftY } : undefined}
            className="absolute left-1/2 top-[13%] -translate-x-1/2 will-change-transform"
          >
            <div className="pointer-events-none absolute -inset-24 rounded-full bg-[radial-gradient(circle,rgba(255,59,154,0.28)_0%,rgba(255,120,71,0.12)_45%,transparent_72%)]" />
            <div className="relative h-64 w-64 rounded-full bg-gradient-to-b from-vice-gold via-vice-orange to-vice-pink opacity-35 sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]">
              <div className="absolute inset-x-0 bottom-[12%] h-2 bg-vice-plum/60" />
              <div className="absolute inset-x-0 bottom-[21%] h-1.5 bg-vice-plum/45" />
              <div className="absolute inset-x-0 bottom-[29%] h-1 bg-vice-plum/30" />
            </div>
          </motion.div>

          {/* Distant Art Deco Skyline */}
          <motion.div
            style={enableParallax ? { x: skylineShiftX } : undefined}
            className="absolute inset-x-[-6%] bottom-0 opacity-45 will-change-transform"
          >
            <svg
              viewBox="0 0 1440 260"
              fill="none"
              className="h-32 w-full object-cover object-bottom sm:h-44 md:h-56"
              preserveAspectRatio="none"
            >
              <path
                d="M0 260V205H45V175H88V205H122V148H154V128H176V148H205V200H248V110H278V90H300V110H332V188H375V155H418V195H468V130H504V82H525V62H540V82H564V162H610V198H655V145H698V175H742V112H782V148H824V192H874V96H908V74H928V96H960V165H1012V198H1058V142H1098V118H1136V174H1186V132H1228V162H1276V195H1322V120H1364V160H1406V192H1440V260H0Z"
                fill="#0a0415"
              />
              <rect x="0" y="256" width="1440" height="4" fill="url(#stageHorizonGlow)" opacity="0.55" />
              <defs>
                <linearGradient id="stageHorizonGlow" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2df5ff" stopOpacity="0.1" />
                  <stop offset="0.35" stopColor="#ff3b9a" stopOpacity="0.8" />
                  <stop offset="0.65" stopColor="#ffbe55" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#2df5ff" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Parallax Palm Silhouettes (no drop-shadow filter on animated SVGs) */}
          <motion.div
            style={enableParallax ? { x: palmShiftX } : undefined}
            className="absolute -bottom-10 -left-16 w-60 text-[#06020d] opacity-90 will-change-transform sm:w-72 md:-left-8 md:w-[23rem]"
          >
            <PalmSilhouette className="palm-sway-left h-auto w-full" />
          </motion.div>

          <motion.div
            style={enableParallax ? { x: palmShiftX } : undefined}
            className="absolute -bottom-10 -right-16 w-60 text-[#06020d] opacity-90 will-change-transform sm:w-72 md:-right-8 md:w-[23rem]"
          >
            <PalmSilhouette flip className="palm-sway-right h-auto w-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Lightweight static 35mm Cinema Film Grain */}
      <div
        className="vice-film-grain pointer-events-none fixed inset-0 z-[60] opacity-[0.03]"
        aria-hidden="true"
      />

      {/* Widescreen Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[55] bg-[radial-gradient(circle_at_center,transparent_60%,rgba(4,1,10,0.62)_100%)]"
        aria-hidden="true"
      />
    </>
  )
}
