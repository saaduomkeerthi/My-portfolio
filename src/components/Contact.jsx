import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MessageSquare, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiNetlify } from 'react-icons/si'
import { personalInfo } from '../data/portfolioData'

const contacts = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    sub: 'Drop me a mail',
    icon: <Mail size={18} className="text-white" />,
    iconBg: 'bg-indigo-600',
    cardBg: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-900/40 hover:border-indigo-400 dark:hover:border-indigo-600',
  },
  {
    label: 'GitHub',
    value: 'saaduomkeerthi',
    href: personalInfo.github,
    sub: 'See my code',
    icon: <FaGithub size={18} className="text-white dark:text-gray-900" />,
    iconBg: 'bg-gray-900 dark:bg-white',
    cardBg: 'bg-gray-50 dark:bg-[#161b22] border-gray-200 dark:border-[#30363d] hover:border-gray-400 dark:hover:border-gray-500',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'omkeerthi-saadu',
    href: personalInfo.linkedin,
    sub: 'Let\'s connect',
    icon: <FaLinkedinIn size={18} className="text-white" />,
    iconBg: 'bg-blue-600',
    cardBg: 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 hover:border-blue-400 dark:hover:border-blue-600',
    external: true,
  },
  {
    label: 'Netlify',
    value: 'saaduomkeerthi',
    href: personalInfo.netlify,
    sub: 'My deployments',
    icon: <SiNetlify size={18} className="text-white" />,
    iconBg: 'bg-teal-500',
    cardBg: 'bg-teal-50 dark:bg-teal-900/10 border-teal-100 dark:border-teal-900/30 hover:border-teal-400 dark:hover:border-teal-600',
    external: true,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="bg-gray-50/50 dark:bg-[#0d1117]">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <MessageSquare size={20} className="text-indigo-500" />
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-widest">Contact</span>
          </div>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">I'd love to connect with like-minded people — feel free to reach out anytime.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className={`flex flex-col items-center gap-4 p-6 rounded-2xl border transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg ${c.cardBg}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${c.iconBg} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                {c.icon}
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{c.sub}</div>
                <div className="font-bold text-gray-900 dark:text-white text-sm">{c.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[140px]">{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center gap-2 mt-8 text-sm text-gray-500 dark:text-gray-400"
        >
          <MapPin size={14} />
          <span>Based in {personalInfo.location}</span>
        </motion.div>
      </div>
    </section>
  )
}
