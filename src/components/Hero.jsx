import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { Mail, ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiNetlify } from 'react-icons/si'
import { personalInfo, techStack } from '../data/portfolioData'

const TYPING_LINES = [
  { prompt: 'whoami', output: 'Om Keerthi Saadu', type: 'white' },
  { prompt: 'cat role.txt', output: 'Frontend Developer', type: 'green' },
  { prompt: 'ls skills/', output: null, type: null },
]

function TerminalLine({ prompt, output, color, show }) {
  if (!show) return null
  return (
    <div className="mb-3">
      <div className="flex items-center gap-1">
        <span className="text-green-400 font-mono text-sm">omkeerthi</span>
        <span className="text-gray-500 font-mono text-sm"> ~ $ </span>
        <span className="text-blue-300 font-mono text-sm">{prompt}</span>
      </div>
      {output && (
        <div
          className={`font-mono text-base font-semibold mt-1 ml-0 ${
            color === 'green' ? 'text-green-300' : 'text-white'
          }`}
        >
          {output}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [showTags, setShowTags] = useState(false)
  const [cursorBlink, setCursorBlink] = useState(true)

  useEffect(() => {
    const timers = []
    timers.push(setTimeout(() => setVisibleLines(1), 400))
    timers.push(setTimeout(() => setVisibleLines(2), 1200))
    timers.push(setTimeout(() => setVisibleLines(3), 2000))
    timers.push(setTimeout(() => setShowTags(true), 2400))
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setCursorBlink((b) => !b), 530)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden bg-white dark:bg-[#0d1117]">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-transparent to-purple-50/50 dark:from-indigo-950/20 dark:via-transparent dark:to-purple-950/20" />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
                <span className="w-8 h-px bg-indigo-500" />
                {personalInfo.tagline}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mb-8"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
              <Link to="projects" smooth duration={500}>
                <button className="btn-primary">View Projects</button>
              </Link>
              <Link to="experience" smooth duration={500}>
                <button className="btn-secondary">View Experience</button>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-[#30363d] text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-[#30363d] text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-[#30363d] text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail size={18} />
              </a>
              <a
                href={personalInfo.netlify}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-[#30363d] text-gray-600 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-200 hover:-translate-y-0.5"
              >
                <SiNetlify size={16} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <div className="relative animate-float">
              {/* Terminal window */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-[#30363d] shadow-2xl shadow-black/20 dark:shadow-black/60 bg-white dark:bg-[#161b22]">
                {/* Terminal header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-[#21262d] border-b border-gray-200 dark:border-[#30363d]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      LIVE
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 bg-gray-200 dark:bg-[#30363d] px-2 py-0.5 rounded">zsh</span>
                  </div>
                </div>

                {/* Terminal body */}
                <div className="p-5 min-h-[280px] font-mono">
                  {TYPING_LINES.map((line, i) => (
                    <TerminalLine
                      key={i}
                      prompt={line.prompt}
                      output={line.output}
                      color={line.type}
                      show={visibleLines > i}
                    />
                  ))}

                  {/* Tech stack tags */}
                  {showTags && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap gap-2 mt-2 mb-3"
                    >
                      {techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 rounded-md border border-gray-200 dark:border-[#30363d] text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-[#0d1117]"
                        >
                          {tech}
                        </span>
                      ))}
                    </motion.div>
                  )}

                  {/* Cursor line */}
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-green-400 font-mono text-sm">omkeerthi</span>
                    <span className="text-gray-500 font-mono text-sm"> ~ $ </span>
                    <span
                      className="inline-block w-2 h-5 bg-indigo-400"
                      style={{ opacity: cursorBlink ? 1 : 0, transition: 'opacity 0.1s' }}
                    />
                  </div>
                </div>

                {/* Terminal footer */}
                <div className="flex items-center px-4 py-2 bg-gray-50 dark:bg-[#21262d] border-t border-gray-200 dark:border-[#30363d] text-xs text-gray-400">
                  <span>UTF-8</span>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute -top-4 -right-4 bg-white dark:bg-[#161b22] border border-gray-200 dark:border-[#30363d] rounded-xl px-3 py-2 shadow-lg"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300">
                  <span className="text-lg">⚡</span>
                  Fast & Responsive
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-600"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
