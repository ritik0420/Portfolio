import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function ViceAtmosphere() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const pinkOrbY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const cyanOrbY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  return (
    <>
      {/* Fixed deep twilight sky + neon ambient glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-vice-night bg-vice-mesh" aria-hidden="true">
        <motion.div
          style={reduceMotion ? undefined : { y: pinkOrbY }}
          className="absolute -left-32 top-[22%] h-[28rem] w-[28rem] rounded-full bg-vice-pink/10 blur-[140px]"
        />
        <motion.div
          style={reduceMotion ? undefined : { y: cyanOrbY }}
          className="absolute -right-32 top-[58%] h-[26rem] w-[26rem] rounded-full bg-vice-cyan/[0.08] blur-[140px]"
        />
        <div className="absolute bottom-[-10%] left-1/3 h-[22rem] w-[36rem] rounded-full bg-vice-orange/[0.08] blur-[150px]" />
      </div>

      {/* Subtle 35mm cinema film grain */}
      <div
        className="vice-film-grain pointer-events-none fixed inset-0 z-[60] opacity-[0.04] mix-blend-overlay"
        aria-hidden="true"
      />

      {/* Widescreen cinema vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[55] bg-[radial-gradient(circle_at_center,transparent_58%,rgba(4,1,10,0.62)_100%)]"
        aria-hidden="true"
      />
    </>
  )
}
