'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Transition } from 'framer-motion'
import { Brain, Trophy, Snowflake, Building2, Wand2, Zap, FileSearch, Activity, Languages, CalendarClock, Compass, Mail, Menu, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './components/BrandIcons'

/* The card for a project has this id, so the story tabs can jump straight to it. */
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* ─── Project data ──────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    icon:      <Brain size={20} className="text-cyan-400" />,
    iconLarge: <Brain size={32} className="text-cyan-400" />,
    iconColor: 'text-cyan-400/60',
    title:     'Mentorful',
    desc:      'Matches teachers into peer co-mentoring pairs and shows principals privacy-safe proof that collaboration grew over the school year',
    descHero:  'Peer teacher co-mentoring, matched, tracked and reported',
    tag:       'Next.js · Supabase · TypeScript',
    tags:      ['Next.js', 'Supabase', 'TypeScript', 'PowerPoint/PDF reports'],
    link:      'https://team-mentorful-demo.vercel.app',
    repo:      'https://github.com/Tatopapi3/mentorful-app',
    note:      'Capstone for a real edtech client, built as tech lead of a 4-person team. The demo is protected by an access code because it is client work. Contact me for the code.',
  },
  {
    icon:      <Wand2 size={20} className="text-violet-400" />,
    iconLarge: <Wand2 size={32} className="text-violet-400" />,
    iconColor: 'text-violet-400/60',
    title:     'VibePath',
    desc:      'AI app builder paired with a structured coding curriculum',
    descHero:  'Generate apps with AI, then learn the fundamentals behind them',
    tag:       'Next.js · Claude API · Supabase',
    tags:      ['Next.js', 'Claude API', 'Supabase'],
    link:      'https://vibepath-olive.vercel.app',
    repo:      'https://github.com/Tatopapi3/VibePath',
  },
  {
    icon:      <Languages size={20} className="text-fuchsia-400" />,
    iconLarge: <Languages size={32} className="text-fuchsia-400" />,
    iconColor: 'text-fuchsia-400/60',
    title:     'TalkLengua',
    desc:      'AI language tutor you can talk to: Korean (Hangul, 13 grammar units, pronunciation quests) and Brazilian Portuguese (sounds, 10 grammar units, quests), with an AI conversation partner and corrections',
    descHero:  'Speak, get corrected, and have your pronunciation graded. Korean and Portuguese',
    tag:       'Next.js · Claude API · Supabase',
    tags:      ['Next.js', 'Claude API', 'Supabase', 'Speech recognition'],
    link:      'https://talklengua.vercel.app',
    repo:      'https://github.com/Tatopapi3/TalkLengua#readme',
    note:      'Korean and Portuguese courses are playable. Use Chrome for the microphone features.',
  },
  {
    icon:      <FileSearch size={20} className="text-rose-400" />,
    iconLarge: <FileSearch size={32} className="text-rose-400" />,
    iconColor: 'text-rose-400/60',
    title:     'TalentFlow',
    desc:      'Advisory AI agent that pre-screens resumes against a job description',
    descHero:  'Cites evidence for every match — never auto-rejects a candidate',
    tag:       'Python · Claude API · Strands',
    tags:      ['Python', 'Claude API', 'Strands Agents'],
    link:      'https://talentflow-demo-265875573641.us-east1.run.app',
    repo:      'https://github.com/Tatopapi3/talentflow-agent',
    note:      'Public demo on Google Cloud Run, using fictional sample resumes and capped at a few screenings per visitor per day. The first load can take about 15 seconds while it wakes up.',
  },
  {
    icon:      <Zap size={20} className="text-green-400" />,
    iconLarge: <Zap size={32} className="text-green-400" />,
    iconColor: 'text-green-400/60',
    title:     'Clean Hour',
    desc:      'Tells you the best hour today to run appliances or charge devices, using live grid carbon intensity and electricity price for California, Texas and New York',
    descHero:  'Tells you when clean energy is actually worth it, by the hour',
    tag:       'Next.js · EIA API · PWA',
    tags:      ['Next.js', 'EIA Open Data', 'PWA'],
    link:      'https://clean-hour.vercel.app',
    repo:      'https://github.com/Tatopapi3/clean-hour',
  },
  {
    icon:      <Activity size={20} className="text-emerald-400" />,
    iconLarge: <Activity size={32} className="text-emerald-400" />,
    iconColor: 'text-emerald-400/60',
    title:     'MoundVisit AI',
    desc:      'Baseball mechanics coach: upload a swing or pitch video, get AI feedback, drills, and a side-by-side comparison of two sessions',
    descHero:  'Upload a clip, get coaching feedback, and track your progress',
    tag:       'Next.js · Claude API · Supabase',
    tags:      ['Next.js', 'Claude API (vision)', 'Supabase'],
    link:      'https://mound-visit-ai.vercel.app',
    repo:      'https://github.com/Tatopapi3/MoundVisitAi',
    note:      'Analysis and drills work without an account. Sign-in and the leaderboard are paused while I move the database to a paid plan.',
  },
  {
    icon:      <Building2 size={20} className="text-orange-400" />,
    iconLarge: <Building2 size={32} className="text-orange-400" />,
    iconColor: 'text-orange-400/60',
    title:     'Property-OS',
    desc:      'Real-estate command center — CSV leads to a ranked morning briefing',
    descHero:  'AI-ranked property leads and a live real-estate workspace',
    tag:       'Cloudflare Workers · D1 · Leaflet',
    tags:      ['Cloudflare Workers', 'D1', 'Leaflet', 'NYC Open Data'],
    link:      'https://property-os-morning-briefing.property-os.workers.dev',
    // Team repo is private, so no source link. The live app opens to a sign-in screen.
    note:      'Team build. The live app opens to a sign-in screen, so create an account to explore it.',
  },
  {
    icon:      <CalendarClock size={20} className="text-indigo-400" />,
    iconLarge: <CalendarClock size={32} className="text-indigo-400" />,
    iconColor: 'text-indigo-400/60',
    title:     'Deadline Dashboard',
    desc:      'Personal deadline tracker ranked by real urgency, with recurring deadlines, reminders, calendar export and two small Claude features',
    descHero:  'Everything that is due, in one place, ranked by urgency',
    tag:       'Next.js · Tailwind · Claude API',
    tags:      ['Next.js', 'Tailwind', 'Claude API', 'Vitest'],
    link:      'https://deadline-dashboard-one.vercel.app',
    repo:      'https://github.com/Tatopapi3/deadline-dashboard#readme',
    note:      'No sign-up: your deadlines stay in your browser. 116 tests run in three time zones in CI.',
  },
  {
    icon:      <Compass size={20} className="text-teal-400" />,
    iconLarge: <Compass size={32} className="text-teal-400" />,
    iconColor: 'text-teal-400/60',
    title:     'MVP Clarity',
    desc:      'Guided, AI-assisted flow that turns a raw idea into three competing MVP lanes, scores them with weighted criteria, and ends in a one-page commitment',
    descHero:  'Decide what is worth building first',
    tag:       'React · Vite · Supabase · Claude API',
    tags:      ['React', 'Vite', 'Supabase', 'Claude API'],
    link:      'https://mvp-clarity.vercel.app',
    repo:      'https://github.com/Tatopapi3/mvp-clarity#readme',
    note:      'Sign in with an email to try the full flow.',
  },
  {
    icon:      <Snowflake size={20} className="text-sky-300" />,
    iconLarge: <Snowflake size={32} className="text-sky-300" />,
    iconColor: 'text-sky-300/60',
    title:     'SnowAngel',
    desc:      'Accessibility-first snow removal marketplace — won a hackathon',
    descHero:  'Connecting elderly & disabled neighbors with local snow-removal help',
    tag:       'React · Node.js · Won',
    tags:      ['React', 'TypeScript', 'Node.js', 'Express'],
    link:      'https://snow-angel.vercel.app/',
    repo:      'https://github.com/Tatopapi3/Snow-Angel',
  },
  {
    icon:      <Trophy size={20} className="text-yellow-400" />,
    iconLarge: <Trophy size={32} className="text-yellow-400" />,
    iconColor: 'text-yellow-400/60',
    title:     'Amplif.ai',
    desc:      'Hyperlocal NYC community platform — won 2 consecutive hackathons',
    descHero:  'Hyperlocal NYC neighbor-connection platform · Won 2 hackathons in a row',
    tag:       'Claude API · RAG · Won 2×',
    tags:      ['Claude API', 'RAG', 'Next.js'],
    link:      'https://home-block-amplified.lovable.app',
    repo:      'https://github.com/Tatopapi3/Amplif.ai',
  },
] as const

/* ─── Hero "train stops" — each swaps the background video AND the headline/
   subtext, telling the career arc one stop at a time ─────────────────────── */
const STOPS = [
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
    title: 'Where It Started',
    subtitle: '7 years placing software engineers and AI practitioners at high-growth startups — then I moved into building AI products.',
    links: [{ label: 'Read my story', href: '#about' }],
  },
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
    title: 'Hackathon Season',
    subtitle: 'Amplif.ai won two hackathons in a row and SnowAngel won another, all built under pressure with strangers who became a team overnight.',
    links: [
      { label: 'Amplif.ai', href: `#${slug('Amplif.ai')}` },
      { label: 'SnowAngel', href: `#${slug('SnowAngel')}` },
    ],
  },
  {
    video: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
    title: 'Building in Production',
    subtitle: 'Mentorful, VibePath, TalkLengua, TalentFlow, Clean Hour, MoundVisit, Property-OS — real products with live links, not portfolio filler.',
    links: ['Mentorful', 'VibePath', 'TalkLengua', 'TalentFlow', 'Clean Hour', 'MoundVisit AI', 'Property-OS'].map(t => ({ label: t, href: `#${slug(t)}` })),
  },
  {
    video: 'https://videos.pexels.com/video-files/3029469/3029469-hd_1920_1080_24fps.mp4',
    title: "What's Next",
    subtitle: "A ninja game built in Unreal Engine is next. Stay tuned. Meanwhile I'm open to AI product engineer roles, freelance projects, and collaborations that push what's possible.",
    links: [],
    // Shown as a teaser until the project exists. Give it an href to turn it into a link.
    comingSoon: { label: 'Ninja game · Unreal Engine · Stay tuned' } as { label: string; href?: string },
  },
] as const

const OVERLAY_PNG = 'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png'

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Experiments', href: '/experiments' },
]
const STATS = ['7 Years in Tech Recruiting', '3× Hackathon Winner', 'NYC-Based']

const goToEmail = () => { window.location.href = 'mailto:juan.fernandez@pursuit.org' }

/* ─── Animation helpers ─────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 40 },
  whileInView:{ opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut', delay } as Transition,
  viewport:   { once: true, margin: '-100px' },
})

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // "Deep Woods" (index 2) is the one video where the hero content flips to a dark palette
  const isDark = activeVideo === 2
  const heroColor = isDark ? '#182C41' : '#ffffff'
  // The background videos change under the text, so give it a halo that contrasts with
  // the active text colour (light halo behind the dark text, dark halo behind white text).
  const textShadow = isDark ? '0 1px 14px rgba(255,255,255,0.7)' : '0 1px 14px rgba(0,0,0,0.6)'
  const glassBacking = isDark ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.30)'

  const switchVideo = (i: number) => {
    if (i === activeVideo || isTransitioning) return
    setActiveVideo(i)
    setIsTransitioning(true)
    setTimeout(() => setIsTransitioning(false), 1000)
  }

  return (
    <>
      {/* ── Styles injected once ─────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');

        html { scroll-behavior: smooth; }
        .project-card:target { box-shadow: 0 0 0 2px rgba(255,255,255,0.55), 0 0 40px rgba(255,255,255,0.18); }
        .liquid-glass {
          background: rgba(255,255,255,0.01);
          background-blend-mode: luminosity;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
          position: relative;
          overflow: hidden;
        }
        .liquid-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(
            180deg,
            rgba(255,255,255,0.45)  0%,
            rgba(255,255,255,0.15) 20%,
            rgba(255,255,255,0)    40%,
            rgba(255,255,255,0)    60%,
            rgba(255,255,255,0.15) 80%,
            rgba(255,255,255,0.45) 100%
          );
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .liquid-glass-strong {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.15);
          position: relative;
          overflow: hidden;
        }
        .liquid-glass-strong::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(
            180deg,
            rgba(255,255,255,0.55)  0%,
            rgba(255,255,255,0.2)  20%,
            rgba(255,255,255,0)    40%,
            rgba(255,255,255,0)    60%,
            rgba(255,255,255,0.2)  80%,
            rgba(255,255,255,0.55) 100%
          );
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        @keyframes train-bob {
          0%, 100% { transform: translateY(0) scale(1.03); }
          50%      { transform: translateY(-6px) scale(1.03); }
        }
        .overlay-bob { animation: train-bob 3s ease-in-out infinite; }
      `}</style>

      {/* ══════════════════════════════════════════════════════════════════
          HERO — fullscreen cinematic, train-stop video crossfade
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full h-screen overflow-hidden bg-black">
        {/* Background videos — only the active stop's video is visible */}
        {STOPS.map((s, i) => (
          <video
            key={s.video}
            src={s.video}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
            style={{ opacity: activeVideo === i ? 1 : 0 }}
          />
        ))}

        {/* Scrim */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Foreground parallax overlay */}
        <img
          src={OVERLAY_PNG}
          alt=""
          aria-hidden="true"
          className="overlay-bob absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Content layer */}
        <div className="relative z-10 flex flex-col h-full">
          {/* ── Navigation ───────────────────────────────────────────────── */}
          <nav className="px-6 sm:px-10 py-6">
            <div className="flex items-center justify-between max-w-5xl mx-auto">
              <span
                className="text-white text-xl sm:text-2xl"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
              >
                Juan Fernandez
              </span>

              {/* Desktop nav pill */}
              <div className="hidden md:flex liquid-glass rounded-full px-6 py-3 items-center gap-8">
                {NAV_LINKS.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-white/90 hover:text-white text-sm transition-colors"
                    style={{ fontFamily: 'system-ui, sans-serif' }}
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  onClick={goToEmail}
                  className="bg-white text-black rounded-full px-5 py-2 text-sm font-medium hover:bg-white/90 transition-colors"
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  Get In Touch
                </button>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(o => !o)}
                aria-label="Toggle menu"
                className="md:hidden liquid-glass rounded-full p-3"
              >
                <div className="relative w-5 h-5">
                  <Menu
                    size={20}
                    className="absolute inset-0 text-white transition-all duration-300"
                    style={{
                      transform: mobileMenuOpen ? 'rotate(90deg) scale(0.75)' : 'rotate(0deg) scale(1)',
                      opacity:   mobileMenuOpen ? 0 : 1,
                    }}
                  />
                  <X
                    size={20}
                    className="absolute inset-0 text-white transition-all duration-300"
                    style={{
                      transform: mobileMenuOpen ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.75)',
                      opacity:   mobileMenuOpen ? 1 : 0,
                    }}
                  />
                </div>
              </button>
            </div>
          </nav>

          {/* ── Mobile menu overlay ──────────────────────────────────────── */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-8"
                onClick={() => setMobileMenuOpen(false)}
              >
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="text-white text-3xl"
                    style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: 0.1 + NAV_LINKS.length * 0.05, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  onClick={(e) => { e.stopPropagation(); goToEmail() }}
                  className="bg-white text-black rounded-full px-8 py-3 font-medium mt-4"
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  Get In Touch
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Hero content ─────────────────────────────────────────────── */}
          <div
            className="flex-1 flex flex-col items-center justify-center px-6 text-center transition-colors duration-700"
            style={{ color: heroColor }}
          >
            {/* Badge */}
            <div className="liquid-glass rounded-full px-4 py-2 mb-8">
              <span className="text-sm" style={{ fontFamily: 'system-ui, sans-serif', color: heroColor, opacity: 0.85 }}>
                AI Product Engineer · Former Technical Recruiter · NYC
              </span>
            </div>

            {/* Heading + subtext — swap per stop */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVideo}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <h1
                  className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-tight mb-6 max-w-4xl"
                  style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', textShadow }}
                >
                  {STOPS[activeVideo].title}
                </h1>

                {/* Semi-opaque glass panel + heavier weight so the copy stays readable
                    as the video behind it changes */}
                <p
                  className="text-base max-w-xl mb-6 font-medium leading-relaxed rounded-2xl px-6 py-4"
                  style={{
                    fontFamily: 'system-ui, sans-serif',
                    color: heroColor,
                    textShadow,
                    background: glassBacking,
                    backdropFilter: 'blur(6px)',
                    WebkitBackdropFilter: 'blur(6px)',
                  }}
                >
                  {STOPS[activeVideo].subtitle}
                </p>

                {/* Where this stop of the story leads */}
                {(() => {
                  const stop: typeof STOPS[number] = STOPS[activeVideo]
                  const chip = 'liquid-glass rounded-full px-3.5 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm font-medium transition-colors'
                  const style = { fontFamily: 'system-ui, sans-serif', color: heroColor, textShadow }
                  const soon = 'comingSoon' in stop ? stop.comingSoon : null
                  return (
                    <nav aria-label={`${stop.title} projects`} className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-10 max-w-2xl">
                      {stop.links.map(l => (
                        <a key={l.href} href={l.href} className={`${chip} hover:bg-white/15`} style={style}>
                          {l.label} <span aria-hidden>→</span>
                        </a>
                      ))}
                      {soon && (soon.href ? (
                        <a href={soon.href} className={`${chip} hover:bg-white/15`} style={style}>{soon.label} <span aria-hidden>→</span></a>
                      ) : (
                        <span className={`${chip} opacity-90`} style={style}>{soon.label}</span>
                      ))}
                    </nav>
                  )
                })()}
              </motion.div>
            </AnimatePresence>

            {/* Primary CTA */}
            <button
              onClick={goToEmail}
              className="liquid-glass rounded-full px-8 py-3 sm:px-10 sm:py-4 font-medium text-base hover:bg-white/10 transition-colors mb-6 sm:mb-10"
              style={{ fontFamily: 'system-ui, sans-serif', color: heroColor }}
            >
              Let&apos;s Build Something →
            </button>

            {/* Train-stop switcher */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {STOPS.map((s, i) => {
                const active = activeVideo === i
                return (
                  <button
                    key={s.title}
                    onClick={() => switchVideo(i)}
                    className="text-xs sm:text-sm pb-1 border-b-2 transition-all duration-300"
                    style={{
                      fontFamily: 'system-ui, sans-serif',
                      // The tabs sit on the dark train floor under every video, so they stay white
                      // even on the slide where the headline switches to a dark palette.
                      color: '#ffffff',
                      opacity: active ? 1 : 0.8,
                      textShadow: '0 1px 10px rgba(0,0,0,0.7)',
                      borderColor: active ? '#ffffff' : 'transparent',
                      fontWeight: active ? 700 : 500,
                    }}
                    onMouseEnter={e => { if (!active) e.currentTarget.style.opacity = '1' }}
                    onMouseLeave={e => { if (!active) e.currentTarget.style.opacity = '0.8' }}
                  >
                    {s.title}
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── Bottom stats ─────────────────────────────────────────────── */}
          <div className="pb-20 md:pb-8 px-6 flex justify-center">
            <div
              className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center text-white/90 text-xs sm:text-sm font-medium"
              style={{ fontFamily: 'system-ui, sans-serif', textShadow: '0 1px 10px rgba(0,0,0,0.65)' }}
            >
              {STATS.map((s, i) => (
                <span key={s} className="flex items-center gap-3 sm:gap-4">
                  {s}
                  {i < STATS.length - 1 && <span className="hidden sm:inline text-white/30">|</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2 — PROJECTS DEEP DIVE
      ══════════════════════════════════════════════════════════════════ */}
      <section id="projects" className="relative min-h-screen bg-black">
        <div className="relative z-10 max-w-4xl mx-auto px-8 py-24">
          <motion.p
            {...fadeUp(0)}
            className="text-white/50 text-sm tracking-widest uppercase mb-4"
          >
            // Selected Work
          </motion.p>

          <motion.h2
            {...fadeUp(0.15)}
            className="text-6xl text-white mb-16"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
          >
            What I&apos;m Building
          </motion.h2>

          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              id={slug(p.title)}
              {...fadeUp(i * 0.15)}
              className="project-card scroll-mt-24 liquid-glass rounded-2xl p-8 mb-6 flex items-start gap-6 hover:bg-white/5 transition-all"
            >
              {/* Large icon */}
              <div className="liquid-glass rounded-2xl p-4 shrink-0">
                {p.iconLarge}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p
                  className="text-white text-2xl font-semibold"
                  style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
                >
                  {p.title}
                </p>
                <p className="text-white/70 text-base mt-1">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {p.tags.map(tag => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-xs text-white/60">
                      {tag}
                    </span>
                  ))}
                </div>

                {'note' in p && p.note && (
                  <p className="text-white/55 text-sm leading-relaxed mt-3 max-w-xl">{p.note}</p>
                )}

                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                  {'link' in p && p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-white text-sm transition-colors w-fit inline-block"
                    >
                      {p.link.includes('github.com') ? 'View on GitHub →' : 'Visit live site →'}
                    </a>
                  )}
                  {'repo' in p && p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/45 hover:text-white text-sm transition-colors w-fit inline-block"
                    >
                      Source on GitHub →
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3 — ABOUT
      ══════════════════════════════════════════════════════════════════ */}
      <section id="about" className="relative min-h-screen bg-black flex items-center">
        <div className="relative z-10 max-w-2xl mx-auto px-8 py-24 text-center w-full">
          <motion.p
            {...fadeUp(0)}
            className="text-white/50 text-sm tracking-widest uppercase mb-4"
          >
            // About
          </motion.p>

          <motion.h2
            {...fadeUp(0.15)}
            className="text-6xl text-white mb-8"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
          >
            The Intersection
          </motion.h2>

          <motion.p
            {...fadeUp(0.30)}
            className="text-white/70 text-lg leading-relaxed mb-12 font-light"
          >
            7 years placing software engineers and AI practitioners at
            high-growth startups. Now building the tools I always wished
            existed. A former technical recruiter, now an AI product engineer.
          </motion.p>

          <motion.div
            {...fadeUp(0.45)}
            className="grid grid-cols-2 gap-6"
          >
            <div className="liquid-glass rounded-2xl p-6 text-center">
              <p
                className="text-5xl text-white"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
              >
                7
              </p>
              <p className="text-white/50 text-sm mt-1">Years in Tech Recruiting</p>
            </div>
            <div className="liquid-glass rounded-2xl p-6 text-center">
              <p
                className="text-5xl text-white"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
              >
                3×
              </p>
              <p className="text-white/50 text-sm mt-1">Hackathon Winner</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4 — CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative min-h-screen bg-black flex items-center justify-center">
        <div className="max-w-xl mx-auto px-8 text-center flex flex-col items-center">
          <motion.h2
            {...fadeUp(0)}
            className="text-7xl text-white mb-6"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
          >
            Let&apos;s Build Something
          </motion.h2>

          <motion.p
            {...fadeUp(0.15)}
            className="text-white/50 text-base mb-12"
          >
            Open to AI product engineer roles, freelance projects, and
            collaborations that push what&apos;s possible.
          </motion.p>

          <motion.div
            {...fadeUp(0.30)}
            className="flex gap-4 mb-12"
          >
            <button
              className="liquid-glass-strong rounded-full px-8 py-4 text-white font-medium hover:bg-white/10 transition-colors"
              onClick={goToEmail}
            >
              Get In Touch →
            </button>
            <a
              href="/Juan_Fernandez_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass rounded-full px-8 py-4 text-white/70 hover:text-white hover:bg-white/5 transition-colors"
            >
              View Resume
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.45)}
            className="flex gap-4"
          >
            {[
              { Icon: GithubIcon,   href: 'https://github.com/Tatopapi3' },
              { Icon: LinkedinIcon, href: 'https://www.linkedin.com/in/juan-fernandez-336977172/' },
              { Icon: Mail,         href: 'mailto:juan.fernandez@pursuit.org' },
            ].map(({ Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full p-4 text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
