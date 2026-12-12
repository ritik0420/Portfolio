/** Portfolio data — update `social.github` and project `source` URLs when ready. */

export const profile = {
  name: 'Ritik Kaintura',
  title: 'Full Stack Developer',
  heroTag: 'SOFTWARE DEVELOPER',
  heroHeadline: ['Crafting', 'Digital Masterpieces'],
  heroSub:
    "I'm Ritik Kaintura, a professional full-stack developer dedicated to building high-performance, user-centric web applications with React, Next.js, Node.js, and MongoDB — from REST APIs to Docker deployments.",
  aboutTitle: ['About', 'The Architect'],
  /** Short line for any legacy use; About uses `aboutIntro` + `expertiseAreas`. */
  aboutBio: `I'm Ritik Kaintura, a Full Stack Developer specializing in JavaScript, React, and Node.js ecosystems.`,
  location: 'Dehradun, Uttarakhand, India',
  email: 'ritik.kaintura007@gmail.com',
  phone: '+91-9068402175',
  social: {
    github: 'https://github.com/ritik0420',
    linkedin: 'https://www.linkedin.com/in/ritik-kaintura-27a564117/',
    twitter: 'https://twitter.com/',
  },
  cvPath: '/resume.pdf',
}

export const aboutIntro = {
  greeting: "Hi, I'm Ritik",
  summary:
    'Full-Stack Developer specializing in building scalable, high-performance web applications using modern technologies like React, Node.js, and MongoDB. I focus on creating seamless user experiences and production-ready solutions.',
}

/** Expertise boxes for the About section (titles + body + tag pills). */
export const expertiseAreas = [
  {
    title: 'Frontend Technologies',
    description:
      'Expert in React.js, Next.js, and JavaScript (ES6+) with React Router. Proficient in Tailwind CSS, Material UI, Framer Motion, and Chart.js for stunning interfaces.',
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'Material UI', 'Framer Motion', 'Chart.js'],
  },
  {
    title: 'Backend & Server Technologies',
    description:
      'Experienced with Node.js and Express.js for building robust RESTful APIs. Skilled in JWT Authentication, MongoDB, and MongoDB Atlas database management — server-side logic, middleware, security, and clean endpoints.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'MongoDB Atlas', 'JWT Auth', 'REST API'],
  },
  {
    title: 'DevOps & Deployment',
    description:
      'Proficient in Docker containerization and Traefik reverse proxy. Experienced with VPS hosting (Hostinger, EasyPanel), SSL/TLS, and domain & DNS management — containerization, load balancing, and secure infrastructure.',
    tags: ['Docker', 'Traefik', 'VPS Hosting', 'SSL/TLS', 'EasyPanel', 'DNS'],
  },
  {
    title: 'UI/UX & Tools',
    description:
      'Responsive design, SEO optimization, Google Maps API, TipTap editor, Formik & Yup validation, and Git/GitHub for version control — polished UX with reliable tooling.',
    tags: [
      'Responsive Design',
      'SEO Optimization',
      'Google Maps API',
      'TipTap',
      'Formik',
      'Yup',
      'Git',
      'GitHub',
    ],
  },
]

/** Simple Icons slug → used as https://cdn.simpleicons.org/{slug}/ef4444 */
export const techStack = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'Express', icon: 'express' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
  { name: 'Framer Motion', icon: 'framer' },
  { name: 'REST APIs', icon: 'openapiinitiative' },
  { name: 'VPS / Traefik', icon: 'nginx' },
]

export const experience = [
  {
    role: 'Full Stack Developer & Trainer',
    company: 'InsureTech Skills',
    period: 'Dec 2025 — Present',
    location: 'Dehradun, India',
    link: 'https://insuretechskills.tech',
    highlights: [
      'Redeveloped the company WordPress site into a full-stack app with React, Next.js, Node.js, MongoDB, and REST APIs.',
      'Collaborated  with UK clients on requirements for a MERN-based LMS platform.',
      'Delivered hands-on training and live sessions on frontend, backend, and full stack development.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Paradise Yatra',
    period: 'Aug 2025 — Oct 2025',
    location: 'Dehradun, India',
    link: 'https://paradiseyatra.com',
    highlights: [
      'Built a travel platform with Next.js, Node.js, Express, MongoDB, and Docker; secure admin with CMS and SEO.',
      'Implemented 50+ REST APIs with JWT, validation, and MongoDB Atlas.',
      'Deployed with Docker, Traefik, SSL, DNS, and domain mapping on VPS.',
    ],
  },
  {
    role: 'MERN Stack Developer',
    company: 'Delonix Travels',
    period: 'May 2025 — Aug 2025',
    location: 'Dehradun, India',
    highlights: [
      'CRM dashboards with analytics, charts, and responsive layouts.',
      'TripBazaar.in frontend refactor with modular components and API-driven architecture.',
      'Booking features, GST, invoices; deployment on Hostinger VPS with Docker and EasyPanel.',
    ],
  },
]

export const projects = [
  {
    title: 'Paradise Yatra',
    subtitle: 'Travel Booking Platform',
    domain: 'paradiseyatra.com',
    url: 'https://paradiseyatra.com',
    description:
      'Complete full-stack travel booking platform featuring package listings, search, an admin CMS panel, and 50+ REST APIs deployed for high performance.',
    highlights: [
      'Built a complete travel website with package listings, search, and booking-related features.',
      'Developed an admin panel to manage website content and travel packages.',
      'Created 50+ APIs and connected them with the frontend.',
      'Managed server setup, deployment, and website performance.',
    ],
    tags: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    accent: 'pink',
    sector: 'TRAVEL // HOSPITALITY',
  },
  {
    title: 'InsureTech Skills',
    subtitle: 'Training & LMS Platform',
    domain: 'insuretechskills.tech',
    url: 'https://insuretechskills.tech',
    description:
      'Redesigned company platform and online learning management system with student & admin portals, authentication, course workflows, and automated server deployments.',
    highlights: [
      'Developed and redesigned the company website with a modern and responsive interface.',
      'Worked on an online learning platform with student and admin features.',
      'Built login systems, course-related features, and APIs.',
      'Managed website updates, deployment, and server configuration.',
    ],
    tags: ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'Docker'],
    accent: 'cyan',
    sector: 'EDTECH // LMS PLATFORM',
  },
  {
    title: "My Child's Planner",
    subtitle: 'Education & Family Management Platform',
    domain: 'Web & Mobile Platform',
    description:
      'Cross-platform web and mobile ecosystem for parents, students, and schools — powering OTP authentication, role-based access, mobile builds, and AWS infrastructure.',
    highlights: [
      'Contributed to the development and improvement of a web and mobile application for parents, students, and schools.',
      'Worked on backend APIs, login and OTP verification, and user access.',
      'Supported Android and iOS application builds and testing.',
      'Fixed application issues and worked on AWS deployment and server maintenance.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Flutter', 'AWS', 'Docker'],
    accent: 'orange',
    sector: 'EDTECH // WEB & MOBILE',
  },
  {
    title: 'TripBazaar',
    subtitle: 'Hotel Booking Platform',
    domain: 'tripbazaar.in',
    url: 'https://tripbazaar.in',
    description:
      'Responsive hotel booking platform featuring room selection, automated GST invoices and vouchers, interactive calendars, search filters, and map integration.',
    highlights: [
      'Developed responsive hotel booking pages and improved the overall website experience.',
      'Added booking features such as GST calculations, invoices, vouchers, and room selection.',
      'Improved search filters, calendars, and map integration.',
      'Assisted with website deployment and server management.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    accent: 'gold',
    sector: 'TRAVEL // HOTEL ENGINE',
  },
]

export const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '5+', label: 'Live Projects' },
  { value: '50+', label: 'APIs & Features Built' },
]

export const education = [
  {
    degree: 'Master of Computer Applications',
    school: 'Graphic Era Deemed to be University, Dehradun',
    period: 'Jul 2022 — Jun 2024',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'Graphic Era Deemed to be University, Dehradun',
    period: 'Jul 2019 — Jun 2022',
  },
]
