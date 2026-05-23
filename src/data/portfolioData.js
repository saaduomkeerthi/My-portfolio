export const personalInfo = {
  name: 'Omkeerthi Saadu',
  role: 'Frontend Developer',
  tagline: "I'm a Frontend Developer",
  bio: "I'm a passionate frontend developer focused on crafting beautiful, responsive web experiences with React and modern JavaScript. I love turning creative ideas into clean, performant applications.",
  email: 'saaduomkeerthi@gmail.com',
  github: 'https://github.com/saaduomkeerthi',
  linkedin: 'https://www.linkedin.com/in/omkeerthi-saadu',
  netlify: 'https://app.netlify.com/teams/saaduomkeerthi/overview',
  location: 'Bengaluru, Karnataka, India',
}

export const experiences = [
  {
    id: 1,
    company: 'SirpiDataScience',
    totalDuration: 'Dec 2025 – Present · 6 mos',
    location: 'Bengaluru, Karnataka, India · On-site',
    tech: ['React.js', 'FastAPI', 'Full Stack'],
    website: 'https://sirpi.io',
    roles: [
      {
        title: 'Frontend Developer',
        type: 'Full-time',
        duration: 'May 2026 – Present · 1 mo',
        description:
          'Currently working as a Frontend Developer at Sirpi Data Science, contributing to the development of responsive and user-friendly web applications. Working with technologies like React, Angular, and modern front-end tools.',
      },
      {
        title: 'Frontend Developer',
        type: 'Internship',
        duration: 'Dec 2025 – Apr 2026 · 5 mos',
        description:
          'Worked as a Frontend Developer Intern at Sirpi Data Science, contributing to the development of responsive, user-friendly, and scalable web applications. Collaborated on real-world projects using modern technologies and deployment workflows.',
      },
    ],
  },
]

export const techCategories = [
  {
    title: 'Frontend',
    description: 'Building fast, responsive UIs with modern React tooling.',
    tools: [
      { name: 'React', desc: 'Component-driven UIs', iconKey: 'react' },
      { name: 'JavaScript', desc: 'Core language of the web', iconKey: 'javascript' },
      { name: 'HTML5', desc: 'Semantic markup', iconKey: 'html5' },
      { name: 'CSS3', desc: 'Modern styling', iconKey: 'css3' },
      { name: 'Tailwind CSS', desc: 'Utility-first CSS framework', iconKey: 'tailwind' },
    ],
  },
  {
    title: 'Backend & Database',
    description: 'Server-side logic and data management.',
    tools: [
      { name: 'Python', desc: 'Backend scripting and logic', iconKey: 'python' },
      { name: 'Flask', desc: 'Lightweight web framework', iconKey: 'flask' },
      { name: 'FastAPI', desc: 'Modern API development', iconKey: 'fastapi' },
      { name: 'MySQL', desc: 'Relational database management', iconKey: 'mysql' },
    ],
  },
  {
    title: 'Tools & Hosting',
    description: 'Development tools and deployment platforms.',
    tools: [
      { name: 'Git & GitHub', desc: 'Version control', iconKey: 'git' },
      { name: 'VS Code', desc: 'Primary code editor', iconKey: 'vscode' },
      { name: 'Netlify', desc: 'Static & JAMstack hosting', iconKey: 'netlify' },
    ],
  },
]

export const projects = [
  {
    id: 1,
    title: 'Event Management System',
    description:
      'A full-featured web application for managing events with multi-role support — Admin, Organizer, Participant, and Volunteer. Includes user authentication, event creation, and detailed reporting.',
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/saaduomkeerthi/Event-Management-System',
    live: null,
    featured: true,
    color: 'from-indigo-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Online Story Creator',
    description:
      'A web platform for creating and managing stories with full CRUD operations. Users can create, read, update, and delete stories through a clean and intuitive interface.',
    tech: ['Python', 'Flask', 'HTML', 'CSS'],
    github: 'https://github.com/saaduomkeerthi/Online-Story-Creator',
    live: null,
    featured: false,
    color: 'from-emerald-500 to-teal-600',
  },
]

export const techStack = ['React', 'JavaScript', 'Python', 'Flask', 'MySQL']
