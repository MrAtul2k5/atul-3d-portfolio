import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import {
  Award,
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code2,
  FolderKanban,
  GraduationCap,
  House,
  Mail,
  Menu,
  Phone,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPython,
  siReact,
  siSpringboot,
  siTailwindcss,
  siWhatsapp,
} from 'simple-icons'
import javaLogo from 'devicon/icons/java/java-original.svg'
import linkedinLogo from 'devicon/icons/linkedin/linkedin-original.svg'
import './App.css'
import './light-theme.css'

gsap.registerPlugin(ScrollTrigger)

const whatsappMessage =
  'Hi Atul, I visited your portfolio and would like to connect with you.'
const whatsappUrl =
  `https://wa.me/916230461765?text=${encodeURIComponent(whatsappMessage)}`

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={siWhatsapp.path} fill="currentColor" />
    </svg>
  )
}

function playTone(audioContext) {
  if (!audioContext || audioContext.state !== 'running') return

  const oscillator = audioContext.createOscillator()
  const volume = audioContext.createGain()
  const now = audioContext.currentTime

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(620, now)
  oscillator.frequency.exponentialRampToValueAtTime(440, now + 0.075)
  volume.gain.setValueAtTime(0.012, now)
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
  oscillator.connect(volume)
  volume.connect(audioContext.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.085)
}

function MagneticAnchor({ children, className, style, ...props }) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 220, damping: 18 })
  const y = useSpring(pointerY, { stiffness: 220, damping: 18 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.2)
    pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.2)
  }

  function resetPointer() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.a
      {...props}
      className={className}
      style={{ ...style, x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {children}
    </motion.a>
  )
}

function CustomCursor({ enabled }) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { stiffness: 620, damping: 42, mass: 0.35 })
  const y = useSpring(pointerY, { stiffness: 620, damping: 42, mass: 0.35 })
  const [isDesktop, setIsDesktop] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const updatePointerMode = () => setIsDesktop(pointerQuery.matches)
    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return

      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      setIsVisible(true)
      const target = event.target instanceof Element ? event.target : null
      setIsInteractive(
        Boolean(target?.closest('a, button, [data-cursor-target], .project-card')),
      )
    }
    const handlePointerOut = (event) => {
      if (!event.relatedTarget) setIsVisible(false)
    }
    const handlePointerDown = () => setIsPressed(true)
    const handlePointerUp = () => setIsPressed(false)

    updatePointerMode()
    pointerQuery.addEventListener('change', updatePointerMode)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      pointerQuery.removeEventListener('change', updatePointerMode)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [pointerX, pointerY])

  if (!enabled || !isDesktop) return null

  return (
    <motion.div
      className={[
        'custom-cursor',
        isVisible ? 'is-visible' : '',
        isInteractive ? 'is-interactive' : '',
        isPressed ? 'is-pressed' : '',
      ].filter(Boolean).join(' ')}
      style={{
        x: reduceMotion ? pointerX : x,
        y: reduceMotion ? pointerY : y,
      }}
      aria-hidden="true"
    >
      <span className="custom-cursor-dot" />
      <span className="custom-cursor-ring" />
    </motion.div>
  )
}

function LoadingScreen({ visible, reduceMotion }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : '-3vh' }}
          transition={{ duration: reduceMotion ? 0.12 : 0.65, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="loader-content">
            <div className="loader-mark">AP<span>.</span></div>
            <p>PREPARING YOUR EXPERIENCE</p>
            <div className="loader-track"><span /></div>
            <span className="loader-caption">ATUL PATEL / SOFTWARE DEVELOPER</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function HumanDeveloperIllustration({ reducedMotion }) {
  const idleAnimation = reducedMotion ? {} : { y: [0, -6, 0] }
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(pointerY, { stiffness: 110, damping: 24 })
  const rotateY = useSpring(pointerX, { stiffness: 110, damping: 24 })

  function handlePointerMove(event) {
    if (reducedMotion || event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 5)
    pointerY.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 5)
  }

  function resetPointer() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.figure
      className="hero-portrait"
      style={{
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformPerspective: 1100,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, ...idleAnimation }}
      transition={{
        opacity: { duration: reducedMotion ? 0.01 : 0.7, delay: 0.25 },
        y: { duration: 5.2, ease: 'easeInOut', repeat: Infinity },
      }}
    >
      <img
        className="developer-artwork"
        src="/developer-room.svg"
        alt="Anime-style illustration of a young developer in a cozy coding room, surrounded by motivational notes, books, plants, and computer screens"
      />
      <figcaption className="portrait-caption">SOFTWARE DEVELOPER</figcaption>
    </motion.figure>
  )
}

const skillCategories = [
  {
    name: 'Programming Languages',
    skills: [
      { name: 'Java', javaLogo: true },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Python', icon: siPython },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress },
      { name: 'Spring Boot', icon: siSpringboot },
      { name: 'RESTful APIs', monogram: 'API' },
    ],
  },
  {
    name: 'Authentication & Security',
    skills: [
      { name: 'JWT', monogram: 'JWT' },
      { name: 'RBAC', monogram: 'RBAC' },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React.js', icon: siReact },
      { name: 'HTML5', icon: siHtml5 },
      { name: 'CSS3', icon: siCss },
      { name: 'Tailwind CSS', icon: siTailwindcss },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'MongoDB', icon: siMongodb },
      { name: 'MySQL', icon: siMysql },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
    ],
  },
]

const projects = [
  {
    name: 'Banking & Ledger Management System',
    category: 'FINANCIAL SYSTEMS',
    description: 'Banking application built around secure account and transaction workflows.',
    features: [
      'Account management',
      'Fund transfers',
      'Transaction history',
      'Double-entry ledger architecture',
      'Idempotency handling',
      'JWT authentication',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    artwork: 'banking',
  },
  {
    name: 'Hospitality & Travel Management System',
    category: 'TRAVEL & HOSPITALITY',
    description: 'A service platform for international clients visiting India.',
    features: [
      'Travel',
      'Accommodation',
      'Medical tourism',
      'Currency exchange',
      'Visitor services',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    artwork: 'hospitality',
  },
  {
    name: 'College Management System',
    category: 'CAMPUS PLATFORM',
    description:
      'College management platform for student records, attendance, and academic administration, supported by role-based access and REST APIs.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    artwork: 'campus',
    liveUrl: 'https://campusedgepro.com/',
  },
  {
    name: 'Online Voting System',
    category: 'CIVIC TECHNOLOGY',
    description:
      'Online voting application with voting management and activity monitoring, including IP logging and backend validation.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    artwork: 'voting',
    liveUrl: 'https://voting-appp.vercel.app/',
  },
  {
    name: 'Career Navigator',
    category: 'CAREER GUIDANCE',
    description:
      'Career platform featuring role-specific roadmaps, career insights, and a REST API-backed experience.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    artwork: 'navigator',
    liveUrl: 'https://career-navigatorr.vercel.app/',
  },
]

const navigationLinks = [
  { label: 'Home', href: '#home', icon: House },
  { label: 'About', href: '#about', icon: UserRound },
  { label: 'Skills', href: '#skills', icon: Code2 },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Projects', href: '#projects', icon: FolderKanban },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Certifications', href: '#certifications', icon: Award },
  { label: 'Contact', href: '#contact', icon: Mail },
]

function TechnologyMark({ skill }) {
  if (skill.javaLogo) {
    return <img className="technology-mark java-mark" src={javaLogo} alt="" />
  }

  if (skill.icon) {
    return (
      <svg
        className="technology-mark"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path d={skill.icon.path} fill={`#${skill.icon.hex}`} />
      </svg>
    )
  }

  return (
    <span className="technology-monogram" aria-hidden="true">
      {skill.monogram}
    </span>
  )
}

function ProjectArtwork({ type }) {
  if (type === 'banking') {
    return (
      <div className="banking-art">
        <span className="banking-orbit banking-orbit-one" />
        <span className="banking-orbit banking-orbit-two" />
        <div className="ledger-card">
          <span className="ledger-card-top"><i /><i /><i /></span>
          <span className="ledger-balance" />
          <span className="ledger-row"><i /><i /></span>
          <span className="ledger-row"><i /><i /></span>
          <span className="ledger-row"><i /><i /></span>
        </div>
        <span className="ledger-spark" />
      </div>
    )
  }

  if (type === 'hospitality') {
    return (
      <div className="hospitality-art">
        <span className="travel-orbit travel-orbit-one" />
        <span className="travel-orbit travel-orbit-two" />
        <div className="travel-globe">
          <span className="globe-latitude" />
          <span className="globe-longitude" />
        </div>
        <span className="travel-pin"><i /></span>
        <span className="travel-route" />
      </div>
    )
  }

  if (type === 'navigator') {
    return (
      <div className="career-art">
        <span className="career-orbit career-orbit-one" />
        <span className="career-orbit career-orbit-two" />
        <span className="career-route" />
        <span className="career-beacon" />
        <span className="career-destination" />
      </div>
    )
  }

  if (type === 'campus') {
    return (
      <div className="campus-art">
        <span className="campus-building campus-building-one" />
        <span className="campus-building campus-building-two" />
        <span className="campus-building campus-building-three" />
        <span className="campus-ground" />
      </div>
    )
  }

  if (type === 'records') {
    return (
      <div className="records-art">
        <span className="records-orb" />
        <span className="records-row records-row-one" />
        <span className="records-row records-row-two" />
        <span className="records-row records-row-three" />
        <span className="records-row records-row-four" />
      </div>
    )
  }

  return (
    <div className="voting-art">
      <span className="ballot-orbit" />
      <div className="ballot-card">
        <span className="ballot-heading" />
        <span className="ballot-option"><i /></span>
        <span className="ballot-option is-selected"><i /></span>
        <span className="ballot-option"><i /></span>
        <span className="ballot-submit" />
      </div>
      <span className="ballot-check">✓</span>
    </div>
  )
}

function ProjectCard({ project, index, reduceMotion, onLinkClick }) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(pointerY, { stiffness: 160, damping: 20 })
  const rotateY = useSpring(pointerX, { stiffness: 160, damping: 20 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    pointerX.set((x - 0.5) * 12)
    pointerY.set((0.5 - y) * 10)
  }

  function resetPointer() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div className="project-card-reveal scroll-reveal">
      <motion.article
        className={`project-card project-card-${project.artwork}`}
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        whileHover={reduceMotion ? undefined : { y: -7, scale: 1.015 }}
        whileFocus={reduceMotion ? undefined : { y: -4 }}
        tabIndex={0}
      >
        <div className="project-visual" aria-hidden="true">
          <div className={`project-artwork project-artwork-${project.artwork}`}>
            <ProjectArtwork type={project.artwork} />
          </div>
          <span className="project-visual-index">
            SELECTED WORK <i> / </i> 0{index + 1}
          </span>
          <span className="project-visual-corner" />
        </div>
        <div className="project-information">
          <div className="project-meta">
            <span>{project.category}</span>
            <span>0{index + 1}</span>
          </div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          {project.features && (
            <ul className="project-features" aria-label={`${project.name} features`}>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}
          <ul className="project-technologies" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          {project.liveUrl && (
            <a
              className="project-live-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={onLinkClick}
              aria-label={`Open ${project.name} live demo (opens in a new tab)`}
            >
              View live project <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </motion.article>
    </div>
  )
}

function App() {
  const shouldReduceMotion = useReducedMotion()
  const portfolioRef = useRef(null)
  const audioContext = useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [soundSupported, setSoundSupported] = useState(true)
  const introTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsLoading(false),
      shouldReduceMotion ? 100 : 1050,
    )

    return () => window.clearTimeout(timer)
  }, [shouldReduceMotion])

  useEffect(
    () => () => {
      if (audioContext.current && audioContext.current.state !== 'closed') {
        void audioContext.current.close()
      }
    },
    [],
  )

  useEffect(() => {
    if (!isMenuOpen) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  useEffect(() => {
    if (!portfolioRef.current) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)
        if (visibleSection) setActiveSection(visibleSection.target.id)
      },
      { rootMargin: '-15% 0px -65% 0px' },
    )
    const sections = portfolioRef.current.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  function playUiSound() {
    if (soundEnabled) playTone(audioContext.current)
  }

  function toggleSound() {
    if (soundEnabled) {
      setSoundEnabled(false)
      if (audioContext.current) {
        void audioContext.current.close()
        audioContext.current = null
      }
      return
    }

    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextConstructor) {
      setSoundSupported(false)
      return
    }

    audioContext.current = new AudioContextConstructor()
    setSoundEnabled(true)
    playTone(audioContext.current)
  }

  function handleNavigation() {
    setIsMenuOpen(false)
    playUiSound()
  }

  useLayoutEffect(() => {
    if (!portfolioRef.current || shouldReduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray('.scroll-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              end: 'top 62%',
              scrub: 0.65,
            },
          },
        )
      })

      gsap.fromTo(
        '.experience-line-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#experience',
            start: 'top 68%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        },
      )

      gsap.utils.toArray('.parallax-element').forEach((element) => {
        gsap.to(element, {
          yPercent: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('.content-scene'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, portfolioRef.current)

    ScrollTrigger.refresh()

    return () => {
      context.revert()
    }
  }, [shouldReduceMotion])

  return (
    <>
    <main className="portfolio-shell" ref={portfolioRef} inert={isLoading}>
      <a className="skip-link" href="#about">Skip to content</a>
      <div className="ambient-glow" aria-hidden="true" />
      <header className="site-header">
        <MagneticAnchor
          className="brand-mark"
          href="#home"
          aria-label="Atul Patel, home"
          onClick={playUiSound}
        >
          AP<span>.</span>
        </MagneticAnchor>
        <span className="header-note">PORTFOLIO <i>—</i> DEVELOPER</span>
        <nav className="site-nav" aria-label="Main navigation">
          {navigationLinks.map((link, index) => (
            <MagneticAnchor
              key={link.href}
              className={`site-nav-link${activeSection === link.href.slice(1) ? ' is-active' : ''}`}
              href={link.href}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
              onClick={handleNavigation}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: !shouldReduceMotion && isLoading ? 0.8 + index * 0.08 : 0,
                duration: shouldReduceMotion ? 0.01 : 0.3,
              }}
            >
              {link.label}
            </MagneticAnchor>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="sound-toggle"
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Turn interface sound off' : 'Turn interface sound on'}
            aria-pressed={soundEnabled}
            disabled={!soundSupported}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>SOUND {soundEnabled ? 'ON' : 'OFF'}</span>
          </button>
          <MagneticAnchor
            className="header-link"
            href="#contact"
            onClick={playUiSound}
          >
            LET&apos;S TALK <ArrowUpRight size={14} strokeWidth={1.7} />
          </MagneticAnchor>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="mobile-nav"
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
            >
              {navigationLinks.map((link) => (
                <MagneticAnchor
                  key={link.href}
                  className={`mobile-nav-link${activeSection === link.href.slice(1) ? ' is-active' : ''}`}
                  href={link.href}
                  aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                  onClick={handleNavigation}
                >
                  {link.label}
                  <ArrowUpRight size={15} />
                </MagneticAnchor>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <nav className="floating-section-nav" aria-label="Jump to section">
        <span className="floating-nav-caption">EXPLORE</span>
        {navigationLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            className={`floating-nav-link${activeSection === href.slice(1) ? ' is-active' : ''}`}
            href={href}
            aria-label={`Jump to ${label}`}
            aria-current={activeSection === href.slice(1) ? 'location' : undefined}
            onClick={handleNavigation}
          >
            <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
            <span className="floating-nav-tooltip">{label}</span>
          </a>
        ))}
        <span className="floating-nav-position" aria-hidden="true">
          {String(navigationLinks.findIndex((link) => link.href === `#${activeSection}`) + 1).padStart(2, '0')}
          <i>/</i>
          {String(navigationLinks.length).padStart(2, '0')}
        </span>
      </nav>

      <section className="hero-shell" id="home">
        <div className="hero-content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...introTransition, delay: 0.12 }}
          >
            <span className="eyebrow-line" />
            SOFTWARE DEVELOPER
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...introTransition, delay: 0.22 }}
          >
            <span className="title-overline">HELLO, I&apos;M</span>
            <span className="title-name">ATUL PATEL</span>
          </motion.h1>
          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...introTransition, delay: 0.38 }}
          >
            Software Developer
          </motion.p>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...introTransition, delay: 0.48 }}
          >
            I build useful web applications and reliable digital systems.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...introTransition, delay: 0.58 }}
          >
            <MagneticAnchor
              className="button button-primary"
              href="#projects"
              onClick={playUiSound}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              View Projects <ArrowUpRight size={16} />
            </MagneticAnchor>
            <MagneticAnchor
              className="button button-secondary"
              href="#contact"
              onClick={playUiSound}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              <Mail size={15} /> Contact Me
            </MagneticAnchor>
          </motion.div>
          <div className="hero-social-links">
            <a href="https://github.com/MrAtul2k5" target="_blank" rel="noreferrer">
              <TechnologyMark skill={{ icon: siGithub }} />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/atul-patel-943b5b36"
              target="_blank"
              rel="noreferrer"
            >
              <img className="technology-mark" src={linkedinLogo} alt="" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
        <HumanDeveloperIllustration reducedMotion={shouldReduceMotion} />
        <div className="hero-index" aria-hidden="true">
          <span>01</span>
          <span className="index-rule" />
          <span>INTRODUCTION</span>
        </div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </a>
      </section>

      <section className="content-scene about-scene" id="about">
        <div className="scene-index scroll-reveal">
          <span>02</span> / ABOUT
        </div>
        <div className="section-inner about-layout">
          <p className="section-aside scroll-reveal parallax-element">
            A DEVELOPER WHO CARES ABOUT THE DETAILS
          </p>
          <div className="about-copy">
            <p className="section-kicker scroll-reveal">A LITTLE ABOUT ME</p>
            <h2 className="section-heading scroll-reveal">
              I&apos;m Atul Patel.
              <br />
              I build with <span>purpose.</span>
            </h2>
            <p className="section-body scroll-reveal">
              I&apos;m a software developer and full stack engineer experienced
              with MERN applications, REST APIs, Java, and Spring Boot. I enjoy
              building useful products across frontend interfaces and backend
              systems.
            </p>
            <p className="section-body section-body-secondary scroll-reveal">
              I&apos;m currently pursuing my MCA while working on backend
              operations and continuous data flow.
            </p>
            <div className="about-note scroll-reveal parallax-element">
              <span className="note-mark" aria-hidden="true">✳</span>
              Practical engineering. Thoughtful experiences.
            </div>
          </div>
        </div>
      </section>

      <section className="content-scene skills-scene" id="skills">
        <div className="scene-index scroll-reveal">
          <span>03</span> / SKILLS
        </div>
        <div className="section-inner skills-section-inner">
          <div className="skills-content">
            <p className="section-kicker scroll-reveal">TOOLS OF THE TRADE</p>
            <h2 className="section-heading scroll-reveal">
              A stack built for <span>shipping.</span>
            </h2>
            <p className="skills-hint scroll-reveal">
              A practical toolkit spanning product interfaces, backend systems,
              and data.
            </p>
          </div>
          <div className="skill-category-grid">
            {skillCategories.map((category, categoryIndex) => (
              <article
                className="skill-category scroll-reveal"
                key={category.name}
                style={{ '--category-index': categoryIndex }}
              >
                <h3>{category.name}</h3>
                <ul>
                  {category.skills.map((skill) => (
                    <motion.li
                      className={`skill-chip${skill.javaLogo ? ' skill-chip-java' : ''}${skill.name === 'Spring Boot' ? ' skill-chip-spring' : ''}`}
                      key={skill.name}
                      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.035 }}
                    >
                      <TechnologyMark skill={skill} />
                      <span>{skill.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-scene experience-scene" id="experience">
        <div className="scene-index scroll-reveal">
          <span>04</span> / EXPERIENCE
        </div>
        <div className="section-inner experience-inner">
          <p className="section-kicker scroll-reveal">CAREER TIMELINE</p>
          <h2 className="section-heading scroll-reveal">
            Experience that moves <span>forward.</span>
          </h2>
          <div className="experience-timeline">
            <div className="experience-line" aria-hidden="true">
              <span className="experience-line-progress" />
            </div>
            <article className="experience-entry scroll-reveal" tabIndex={0}>
              <span className="experience-node" aria-hidden="true" />
              <div className="experience-card">
                <time className="experience-period" dateTime="2026-09">
                  September 2026 – Present
                </time>
                <h3>Vardhman Textiles</h3>
                <p className="experience-role">Backend Engineer</p>
                <ul className="experience-responsibilities">
                  <li>Manage continuous data flow and backend-related operational processes.</li>
                  <li>Handle structured business data, validation, and reporting workflows.</li>
                  <li>Support data processing and coordination across business operations.</li>
                </ul>
              </div>
            </article>
            <article className="experience-entry scroll-reveal" tabIndex={0}>
              <span className="experience-node" aria-hidden="true" />
              <div className="experience-card">
                <time className="experience-period" dateTime="2026-01">
                  January 2026 – August 2026
                </time>
                <h3>Sortiq Solutions Pvt. Ltd. / AllHeartWeb Pvt. Ltd.</h3>
                <p className="experience-role">Product Intern</p>
                <ul className="experience-responsibilities">
                  <li>CMS development using the MERN stack.</li>
                  <li>Frontend integration and backend APIs.</li>
                  <li>Development of core application functionalities.</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="content-scene work-scene" id="projects">
        <div className="scene-index scroll-reveal">
          <span>05</span> / SELECTED WORK
        </div>
        <div className="section-inner work-content">
          <p className="section-kicker scroll-reveal">PROJECT SHOWCASE</p>
          <h2 className="section-heading scroll-reveal">
            Ideas, shaped into <span>experiences.</span>
          </h2>
          <p className="project-intro scroll-reveal">
            Systems and products spanning finance, travel, education, civic
            technology, and career development.
          </p>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                reduceMotion={shouldReduceMotion}
                onLinkClick={playUiSound}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="content-scene education-scene" id="education">
        <div className="scene-index scroll-reveal">
          <span>06</span> / EDUCATION
        </div>
        <div className="section-inner education-inner">
          <p className="section-kicker scroll-reveal">EDUCATION</p>
          <h2 className="section-heading scroll-reveal">
            Learning, <span>in progress.</span>
          </h2>
          <div className="education-grid">
            <article className="education-card scroll-reveal">
              <time className="experience-period" dateTime="2026">
                2026–2028
              </time>
              <h3>Master of Computer Applications (MCA)</h3>
              <p>Pursuing</p>
            </article>
            <article className="education-card scroll-reveal">
              <time className="experience-period" dateTime="2023">
                2023–2026
              </time>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <p>Cyber Security</p>
              <span className="education-grade">CGPA: 9.26/10</span>
            </article>
          </div>
        </div>
      </section>

      <section className="content-scene certifications-scene" id="certifications">
        <div className="scene-index scroll-reveal">
          <span>07</span> / CERTIFICATIONS
        </div>
        <div className="section-inner certifications-inner">
          <p className="section-kicker scroll-reveal">CERTIFICATIONS</p>
          <h2 className="section-heading scroll-reveal">
            Building on <span>practice.</span>
          </h2>
          <div className="certification-grid">
            <article className="certification-card scroll-reveal">
              <span className="certification-mark" aria-hidden="true">
                <Award size={20} />
              </span>
              <p className="experience-period">2026</p>
              <h3>MERN Stack Internship</h3>
              <p>Sortiq Solutions Pvt. Ltd.</p>
            </article>
            <article className="certification-card scroll-reveal">
              <span className="certification-mark certification-mark-java" aria-hidden="true">
                <TechnologyMark skill={{ javaLogo: true }} />
              </span>
              <p className="experience-period">2025</p>
              <h3>Java Spring Boot &amp; Core Spring Internship</h3>
              <p>Codefor Success</p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-scene contact-scene" id="contact">
        <div className="scene-index scroll-reveal">
          <span>08</span> / WHAT&apos;S NEXT
        </div>
        <div className="contact-content">
          <p className="section-kicker scroll-reveal">THE NEXT CHAPTER</p>
          <h2 className="contact-heading scroll-reveal">
            Let&apos;s build
            <br />
            <span>something useful.</span>
          </h2>
          <div className="contact-links scroll-reveal">
            <a href="mailto:anandatul821@gmail.com" onClick={playUiSound}>
              <Mail size={18} aria-hidden="true" />
              <span className="contact-label"><small>Email</small>anandatul821@gmail.com</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="tel:+916230461765" onClick={playUiSound}>
              <Phone size={18} aria-hidden="true" />
              <span className="contact-label"><small>Phone</small>+91 6230461765</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={playUiSound}>
              <span className="contact-social-icon whatsapp-contact-icon">
                <WhatsAppMark />
              </span>
              <span className="contact-label"><small>WhatsApp</small>Chat with me</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/MrAtul2k5"
              target="_blank"
              rel="noreferrer"
              onClick={playUiSound}
            >
              <span className="contact-social-icon">
                <TechnologyMark skill={{ icon: siGithub }} />
              </span>
              <span className="contact-label"><small>GitHub</small>MrAtul2k5</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/atul-patel-943b5b36"
              target="_blank"
              rel="noreferrer"
              onClick={playUiSound}
            >
              <span className="contact-social-icon">
                <img className="technology-mark" src={linkedinLogo} alt="" />
              </span>
              <span className="contact-label"><small>LinkedIn</small>Atul Patel</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <MagneticAnchor
            className="back-to-top scroll-reveal"
            href="#home"
            onClick={playUiSound}
          >
            BACK TO THE BEGINNING <ArrowUpRight size={15} />
          </MagneticAnchor>
        </div>
        <span className="contact-orbit parallax-element" aria-hidden="true" />
        <footer className="site-footer scroll-reveal">
          <div className="footer-signoff">
            <span className="footer-mark">AP<span>.</span></span>
            <span>© {new Date().getFullYear()} ATUL PATEL · MADE WITH INTENTION</span>
          </div>
          <MagneticAnchor
            className="footer-top-link"
            href="#home"
            onClick={playUiSound}
          >
            BACK TO TOP <ArrowUpRight size={14} />
          </MagneticAnchor>
        </footer>
      </section>
    </main>
    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with me on WhatsApp (opens in a new tab)"
      title="Chat with me on WhatsApp"
      onClick={playUiSound}
    >
      <WhatsAppMark />
      <span className="whatsapp-tooltip" aria-hidden="true">Chat with me on WhatsApp</span>
    </a>
    <CustomCursor enabled={!isLoading} />
    <LoadingScreen visible={isLoading} reduceMotion={shouldReduceMotion} />
    </>
  )
}

export default App
