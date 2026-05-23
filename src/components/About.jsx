import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Mail, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { personalInfo } from '../data/portfolioData'

const stats = [
  { value: '2+', label: 'Projects Built' },
  { value: '5+', label: 'Technologies' },
  { value: '100%', label: 'Dedication' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="bg-gray-50/50 dark:bg-[#0d1117]">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <Sparkles size={20} className="text-indigo-500" />
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-widest">About Me</span>
          </div>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">A little bit about my background and what drives me</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Hi! I'm <span className="font-semibold text-indigo-600 dark:text-indigo-400">Om Keerthi Saadu</span>, a passionate
                frontend developer who loves building elegant and performant web experiences.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I specialize in <strong className="text-gray-900 dark:text-white">React</strong> and modern JavaScript, bringing designs
                to life with clean, maintainable code. I also have backend experience with Python and Flask, making me
                comfortable across the full stack.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I'm always eager to learn new technologies, collaborate with teams, and contribute to meaningful projects.
                When I'm not coding, I enjoy exploring new design trends and experimenting with creative UIs.
              </p>
            </div>

            {/* Contact info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: <MapPin size={15} />, label: personalInfo.location },
                { icon: <Mail size={15} />, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <FaGithub size={15} />, label: 'saaduomkeerthi', href: personalInfo.github },
                { icon: <FaLinkedinIn size={15} />, label: 'LinkedIn Profile', href: personalInfo.linkedin },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href || '#'}
                  target={item.href && !item.href.startsWith('mailto') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-[#30363d] bg-white dark:bg-[#161b22] hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 group"
                >
                  <span className="text-indigo-500 group-hover:scale-110 transition-transform">{item.icon}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors truncate">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Stats & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6 flex flex-col"
          >
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="glass-card p-5 text-center"
                >
                  <div className="text-3xl font-extrabold text-gradient mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* What I bring */}
            <div className="glass-card p-6 flex flex-col flex-1">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">What I bring to the table</h3>
              <div className="flex flex-col justify-between flex-1 gap-3">
                {[
                  { emoji: '⚡', title: 'Performance First', desc: 'Optimized code that loads fast and runs smooth' },
                  { emoji: '🔧', title: 'Clean Code', desc: 'Readable, maintainable, and well-structured codebase' },
                  { emoji: '📱', title: 'Mobile Responsive', desc: 'Seamless experience across all screen sizes' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-[#0d1117] transition-colors flex-1">
                    <span className="text-xl">{item.emoji}</span>
                    <div>
                      <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.title}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
