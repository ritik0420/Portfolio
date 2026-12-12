import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NavigationProvider, useNavigation } from './context/NavigationContext'
import ViceWorldStage from './components/ViceWorldStage'
import TopHudBar from './components/TopHudBar'
import NavigationDock from './components/NavigationDock'
import CoastlineMapModal from './components/CoastlineMapModal'
import QuickJumpPalette from './components/QuickJumpPalette'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import TechStack from './sections/TechStack'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

const VIEW_COMPONENTS = {
  home: Hero,
  about: About,
  experience: Experience,
  stack: TechStack,
  work: Projects,
  contact: Contact,
}

function SpatialViewport() {
  const reduceMotion = useReducedMotion()
  const { activeView } = useNavigation()
  const ActiveComponent = VIEW_COMPONENTS[activeView] || Hero

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-vice-night text-vice-cream antialiased">
      <ViceWorldStage />
      <TopHudBar />

      {/* Single Spatial Exploration Viewport — No Traditional Vertical Page Stack */}
      <main className="relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden [scrollbar-width:thin]">
        <div className="flex min-h-full w-full flex-col justify-start lg:justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 1.01, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full min-w-0"
            >
              <ActiveComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <NavigationDock />
      <CoastlineMapModal />
      <QuickJumpPalette />
    </div>
  )
}

export default function App() {
  return (
    <NavigationProvider>
      <SpatialViewport />
    </NavigationProvider>
  )
}
