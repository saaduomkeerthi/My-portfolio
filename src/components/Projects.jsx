import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, FolderOpen, Star } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { projects } from '../data/portfolioData'

function ProjectCard({ project, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
      className="group glass-card overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Card top gradient bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-md`}>
              <FolderOpen size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h3>
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-xs text-amber-500 font-medium">
                  <Star size={10} fill="currentColor" /> Featured
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#30363d] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-200"
                title="View on GitHub"
              >
                <FaGithub size={15} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-[#30363d] text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200"
                title="Live Demo"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="tag text-xs">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="bg-white dark:bg-[#0d1117]">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <FolderOpen size={20} className="text-indigo-500" />
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-widest">Projects</span>
          </div>
          <h2 className="section-title">Things I've Built</h2>
          <p className="section-subtitle">A selection of projects that showcase my skills and experience</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isInView={isInView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
            More projects on my GitHub profile
          </p>
          <a
            href="https://github.com/saaduomkeerthi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 btn-secondary"
          >
            <FaGithub size={16} />
            View GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  )
}
