import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { Mail, ArrowUp, Code2, Heart } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { personalInfo } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-[#0a0d12] border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm">
                omkeerthi<span className="text-indigo-400">.dev</span>
              </span>
            </div>
            <p className="text-xs text-gray-500">Frontend Developer ·</p>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {['hero', 'about', 'skills', 'projects', 'contact'].map((section) => (
              <Link
                key={section}
                to={section}
                smooth
                duration={500}
                className="text-xs text-gray-500 hover:text-indigo-400 capitalize cursor-pointer transition-colors"
              >
                {section === 'hero' ? 'Home' : section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            ))}
          </div>

          {/* Social + back to top */}
          <div className="flex items-center gap-3">
            <a href={personalInfo.github} target="_blank" rel="noreferrer"
               className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-white transition-colors">
              <FaGithub size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
               className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-blue-400 transition-colors">
              <FaLinkedinIn size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
               className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-indigo-400 transition-colors">
              <Mail size={16} />
            </a>

            <div className="w-px h-5 bg-gray-700 mx-1" />

            <Link to="hero" smooth duration={800}>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <ArrowUp size={14} />
              </motion.button>
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-xs text-gray-600 flex items-center justify-center gap-1">
            Built with <Heart size={10} className="text-red-400 fill-red-400" /> by Om Keerthi Saadu ·{' '}
            <span className="font-mono">React + Vite + Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
