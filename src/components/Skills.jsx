import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Layers } from 'lucide-react'
import {
  SiReact, SiNextdotjs, SiJavascript, SiHtml5, SiCss, SiTailwindcss,
  SiPython, SiFlask, SiFastapi, SiMysql,
  SiGit, SiGithub, SiNetlify, SiFigma, SiVscodium,
} from 'react-icons/si'
import { techCategories } from '../data/portfolioData'

const iconMap = {
  react:      { Icon: SiReact,           color: '#61DAFB', bg: 'bg-[#20232a]' },
  nextjs:     { Icon: SiNextdotjs,       color: '#ffffff', bg: 'bg-black' },
  javascript: { Icon: SiJavascript,      color: '#F7DF1E', bg: 'bg-[#323330]' },
  html5:      { Icon: SiHtml5,           color: '#E34F26', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  css3:       { Icon: SiCss,             color: '#1572B6', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  tailwind:   { Icon: SiTailwindcss,     color: '#06B6D4', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
  python:     { Icon: SiPython,          color: '#3776AB', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  flask:      { Icon: SiFlask,           color: '#ffffff', bg: 'bg-gray-800' },
  fastapi:    { Icon: SiFastapi,         color: '#009688', bg: 'bg-teal-50 dark:bg-teal-900/20' },
  mysql:      { Icon: SiMysql,           color: '#4479A1', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  git:        { Icon: SiGit,             color: '#F05032', bg: 'bg-red-50 dark:bg-red-900/20' },
  github:     { Icon: SiGithub,          color: '#ffffff', bg: 'bg-gray-900' },
  vscode:     { Icon: SiVscodium,        color: '#007ACC', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  netlify:    { Icon: SiNetlify,         color: '#00C7B7', bg: 'bg-teal-50 dark:bg-teal-900/20' },
  figma:      { Icon: SiFigma,           color: '#F24E1E', bg: 'bg-orange-50 dark:bg-orange-900/20' },
}

function ToolItem({ tool, delay, isInView }) {
  const entry = iconMap[tool.iconKey]
  if (!entry) return null
  const { Icon, color, bg } = entry

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-[#21262d] bg-white/60 dark:bg-[#0d1117]/60 hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all duration-200 group"
    >
      <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
        <Icon size={18} style={{ color }} />
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">
          {tool.name}
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-500 truncate">{tool.desc}</div>
      </div>
    </motion.div>
  )
}

const categoryAccents = [
  { border: 'border-t-indigo-500', badge: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300' },
  { border: 'border-t-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300' },
  { border: 'border-t-orange-500', badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-300' },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="bg-gray-50/50 dark:bg-[#0d1117]">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <Layers size={20} className="text-indigo-500" />
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-widest">Skills</span>
          </div>
          <h2 className="section-title">Tech I enjoy working with</h2>
          <p className="section-subtitle">
            The tools I reach for when building responsive UIs and data-heavy workflows.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {techCategories.map((cat, ci) => {
            const accent = categoryAccents[ci] ?? categoryAccents[0]
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + ci * 0.12 }}
                className={`glass-card overflow-hidden border-t-2 ${accent.border}`}
              >
                <div className="p-5">
                  {/* Card header */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">{cat.title}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${accent.badge}`}>
                      {cat.tools.length} tools
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                    {cat.description}
                  </p>

                  {/* Tools grid */}
                  <div className="space-y-2">
                    {cat.tools.map((tool, ti) => (
                      <ToolItem
                        key={tool.name}
                        tool={tool}
                        isInView={isInView}
                        delay={0.35 + ci * 0.1 + ti * 0.06}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
