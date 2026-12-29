// Update personal details here. Empty optional links stay hidden.
export const profile = {
  name: 'Nimmaluri Revanth',
  initials: 'NR',
  role: 'Aspiring Full Stack Developer',
  intro: 'Computer Science student building web applications and exploring the intersection of software engineering and AI.',
  college: 'Andhra Loyola Institute of Engineering and Technology',
  location: 'Andhra Pradesh, India',
  degree: 'B.Tech · Computer Science & Engineering',
  years: '2023 – 2027',
  cgpa: '8.56',
  email: '23hp1a05i9@gmail.com',
  github: '', // Replace with your full GitHub profile URL.
  linkedin: '', // Replace with your full LinkedIn profile URL.
  resume: '', // Add your PDF to public/ and set this to '/resume.pdf'.
  photo: '/revanth.png', // Add your photo to public/ and set this to '/revanth.jpg'.
}

export const navigation = [
  { id: 'work', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const projects = [
  {
    id: 'multidub',
    name: 'MultiDub Studio',
    type: 'AI & Video Processing',
    status: 'In development',
    headline: 'Make video speak more languages.',
    description: 'A multilingual video dubbing platform designed to translate spoken audio and synchronize generated speech with the original video.',
    stack: ['Python', 'React', 'Whisper', 'FFmpeg', 'PostgreSQL'],
    details: 'Our final-year team project explores an end-to-end AI dubbing workflow for English, Telugu and Hindi. The goal is to offer video upload or authorized video links, language selection, a dubbed output preview and download. Voice similarity depends on the supported model.',
    features: ['Extract audio with FFmpeg and generate timestamped transcripts.', 'Translate speech segments and synthesize target-language speech.', 'Align speech to original timestamps and export a synchronized video.'],
    github: '',
    demo: '',
  },
  {
    id: 'shopsphere',
    name: 'ShopSphere',
    type: 'Full Stack Web',
    status: 'Personal project',
    headline: 'A smoother shopping experience.',
    description: 'A responsive e-commerce application with a product catalog, category search, product details and shopping cart.',
    stack: ['React', 'Node.js', 'Express', 'CSS'],
    details: 'ShopSphere is a full-stack learning project that connects a React storefront to a Node.js and Express product API. Its focus is on navigation, consistent product data, responsive layouts and managing a shopping cart.',
    features: ['Browse and search the product catalog.', 'View individual product details and add products to a cart.', 'Connect the frontend to a local REST API.'],
    github: '',
    demo: '',
  },
  {
    id: 'typing',
    name: 'Typing Speed Test',
    type: 'Interactive Web',
    status: 'Mini project',
    headline: 'Practice. Improve. Repeat.',
    description: 'An interactive typing challenge that measures words per minute, accuracy and errors with real-time feedback.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    details: 'A browser-based mini project designed to make typing practice engaging. Timed challenges, sentence prompts and immediate performance feedback help users track their progress.',
    features: ['Timed sentence-based typing challenges.', 'Real-time WPM and accuracy measurements.', 'Error tracking and immediate feedback.'],
    github: '',
    demo: '',
  },
]

export const skills = [
  { title: 'Programming', icon: 'code', items: ['Python', 'JavaScript', 'Java'] },
  { title: 'Frontend', icon: 'layout', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'] },
  { title: 'Backend & Data', icon: 'database', items: ['Node.js', 'REST APIs', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools & AI', icon: 'terminal', items: ['Git', 'GitHub', 'VS Code', 'PyCharm', 'AI fundamentals'] },
]

export const education = [
  { period: '2023 – 2027', title: 'B.Tech in Computer Science & Engineering', school: 'Andhra Loyola Institute of Engineering and Technology', score: 'CGPA 8.56' },
  { period: '2021 – 2023', title: 'Intermediate (MPC)', school: 'Vijaya Kranti Junior College', score: '93%' },
  { period: '2020 – 2021', title: 'Secondary School Certificate', school: 'ZP High School, Mopidevi', score: '90%' },
]

export const certifications = [
  { name: 'AI Skills Passport', issuer: 'EY & Microsoft' },
  { name: 'Agentic AI Certification', issuer: 'APSSDC' },
  { name: 'Design & Implementation of Human-Computer Interfaces', issuer: 'NPTEL' },
  { name: 'The Joy of Computing Using Python', issuer: 'NPTEL' },
  { name: 'Basic Programming · 3-star badge', issuer: 'HackerEarth' },
]
