import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, ExternalLink, MapPin } from 'lucide-react'
import { experiences } from '../data/portfolioData'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="bg-white dark:bg-[#0d1117]">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <Briefcase size={20} className="text-indigo-500" />
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-widest">Experience</span>
          </div>
          <h2 className="section-title">Where I've Worked</h2>
          <p className="section-subtitle">A quick look at where I've been learning, building, and shipping.</p>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass-card p-6 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5"
            >
              {/* Company header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-md">
                    S
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">
                      {exp.company}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      <span className="text-sm text-gray-500 dark:text-gray-400">{exp.totalDuration}</span>
                      <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-medium text-indigo-500 hover:text-indigo-400 transition-colors whitespace-nowrap"
                  >
                    Visit website <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* Roles list */}
              <div className="space-y-5 pl-2 border-l-2 border-gray-100 dark:border-[#21262d] ml-2">
                {exp.roles.map((role, j) => (
                  <div key={j} className="relative pl-6">
                    {/* Dot on timeline */}
                    <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500" />

                    <div className="mb-0.5">
                      <span className="font-semibold text-gray-900 dark:text-white text-sm">{role.title}</span>
                      <span className="ml-2 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-[#21262d] px-2 py-0.5 rounded-full">
                        {role.type}
                      </span>
                    </div>
                    <div className="text-xs text-indigo-500 dark:text-indigo-400 font-medium mb-2">
                      {role.duration}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
