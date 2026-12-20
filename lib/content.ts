/**
 * NaijaDebugger - Portfolio Content
 * Central source of truth for portfolio copy.
 *
 * Completed experience, ongoing programmes and personal initiatives
 * are distinguished in their descriptions.
 */

export const profile = {
  name: 'Chibuikem Victor Ugwu',
  firstName: 'Chibuikem',
  brand: 'NaijaDebugger',
  role: 'Frontend Developer | Aspiring AI Software Engineer & Cloud Engineer',
  shortRole: 'Frontend Developer',
  aspiringRole: 'Aspiring AI & Cloud Engineer',
  location: 'Enugu, Nigeria',
  email: 'cvictorugwu@gmail.com',

  introduction:
    'I am a Computer Science undergraduate at the University of Nigeria, Nsukka, interested in building useful software applications and understanding how technology can solve practical problems. My journey started with frontend development and is expanding into backend engineering and Artificial Intelligence and Machine Learning.',

  education: {
    degree: 'B.Sc. Computer Science',
    school: 'University of Nigeria, Nsukka',
    status: 'Year 3 (300 Level) Undergraduate',
    graduation: '2028 (Expected)',
  },

  bio: [
    'I am a Computer Science undergraduate at the University of Nigeria, Nsukka, with a growing interest in software engineering and building practical technology solutions.',

    'I previously worked as a Frontend Development Intern at Aid for Rural Education Access Initiative (AREAi), where I contributed to web development activities using modern frontend technologies.',

    'I am currently expanding my technical knowledge through the TS Academy Backend Development Programme and the Tech4Youth Advanced ICT Skills Training Programme, where I am exploring Artificial Intelligence and Machine Learning.',

    'Beyond technical development, I participate in developer communities, leadership programmes and initiatives focused on practical learning, collaboration and education.',
  ],

  interests: [
    'Software Engineering',
    'Frontend Development',
    'Backend Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'AI-powered Applications',
    'Cloud Computing',
    'Developer Communities',
  ],
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Community', href: '#community' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export type Project = {
  year: string
  title: string
  summary: string
  stack: string[]
  links: { label: string; href: string }[]
  placeholder?: boolean
}

export const projects: Project[] = [
  {
    year: '2026',
    title: 'Creatorum',
    summary:
      'A creator-audience platform concept connecting content creators with audiences through digital and physical products, mentorships, events and fundraising campaigns. Originally built with React, Vite and TypeScript, and rebuilt with Next.js to explore a different architecture.',
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'TanStack Query',
      'Zustand',
    ],
    links: [
      {
        label: 'Live',
        href: 'https://creatorum.vercel.app',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/creatorum',
      },
    ],
  },
  {
    year: '2026',
    title: 'ServiceConnect Nigeria',
    summary:
      'A digital marketplace connecting local communities with artisans (Nanocodes capstone). As Frontend Team Lead and repository owner, I coordinated feature branches, reviewed pull requests, maintained shared design tokens and built reusable components across customer, artisan and admin dashboards.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub'],
    links: [
      {
        label: 'Live',
        href: 'https://service-connect-nigeria.vercel.app',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/service-connect-nigeria',
      },
    ],
  },
  {
    year: '2026',
    title: 'Shopco',
    summary:
      'A responsive fashion e-commerce frontend featuring product discovery, category browsing, variant selection, fuzzy search with Fuse.js, shopping cart management and checkout flows using React Context for shared state.',
    stack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Router', 'TanStack Query', 'Fuse.js'],
    links: [
      {
        label: 'Live',
        href: 'https://shopco-storefront.vercel.app',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/shopco-storefront',
      },
    ],
  },
  {
    year: '2026',
    title: 'Product CRUD REST API',
    summary:
      'A RESTful backend API built with Node.js and Express.js to manage product records through create, read, update and delete operations. Includes structured routes, JSON responses and request/response testing with Postman.',
    stack: ['JavaScript', 'Node.js', 'Express.js', 'REST API', 'Postman'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/backend-development-learning',
      },
    ],
  },
  {
    year: '2026',
    title: 'Machine Learning Practical Exercises',
    summary:
      'Hands-on exercises covering K-Means clustering for customer segmentation, PCA dimensionality reduction on the Iris dataset, data cleaning and missing-value handling, and a single-layer perceptron for an AND logic gate using NumPy.',
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/ai-ml-learning',
      },
    ],
  },
  {
    year: '2026',
    title: 'NaijaDebugger Portfolio',
    summary:
      'My personal developer portfolio, bringing together my experience, projects, leadership roles, technical interests and ongoing development journey.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/naijadebugger/naijadebugger',
      },
    ],
  },
]

export type TimelineImage = {
  src: string
  alt: string
  caption?: string
  type?: 'image' | 'video'
  poster?: string
  fit?: 'cover' | 'contain'
}

export type TimelineEntry = {
  period: string
  title: string
  org: string
  points: string[]
  images?: TimelineImage[]
  placeholder?: boolean
}

export const experience: TimelineEntry[] = [
  {
    period: '2024 – Present',
    title: 'B.Sc. Computer Science',
    org: 'University of Nigeria, Nsukka',
    points: [
      'Currently in Year 3 (300 Level).',
      'Pursuing a Bachelor of Science degree in Computer Science.',
      'Expected graduation: 2028.',
    ],
  },
  {
    period: 'January 2025 – December 2025 · On-site',
    title: 'Frontend Development Trainee',
    org: 'Nanocodes Programming Limited',
    points: [
      'Completed on-site, hands-on training in frontend web development.',
      'Built responsive user interfaces using HTML, CSS, JavaScript, TypeScript, React and Tailwind CSS.',
      'Used Git and GitHub for version control and project collaboration.',
    ],
    images: [
      {
        src: '/images/nanocodes/nanocodes-frontend-certificate.jpg',
        alt: 'Nanocodes Programming Limited Frontend Development certificate awarded to Chibuikem Victor Ugwu',
        caption: 'Frontend Development Certificate · 2026',
        fit: 'contain',
      },
    ],
  },
  {
    period: 'June 15th 2026 - October 15th 2026',
    title: 'Frontend Development Intern',
    org: 'Aid for Rural Education Access Initiative (AREAi)',
    points: [
      'Contributed to the development of user-facing web application features.',
      'Worked with React, JavaScript, TypeScript and Tailwind CSS.',
      'Used Vite and Git/GitHub within the development workflow.',
      'Collaborated with other developers on frontend implementation and interface improvements.',
    ],
  },
  {
    period: 'October 30th 2026 – February 10th 2027 (Expected)',
    title: 'Backend Development Trainee',
    org: 'TS Academy – Aurora Cohort',
    points: [
      'Undertaking structured training in backend development.',
      'Learning server-side development with Node.js and Express.js.',
      'Building REST APIs and practising CRUD operations.',
      'Working with Git, GitHub and database fundamentals.',
      'Currently exploring MongoDB and data persistence.',
    ],
  },
  {
    period: 'November 2nd 2026 – January 29th 2027 (Expected)',
    title: 'AI & Machine Learning Trainee',
    org: 'Tech4Youth – TechQuest STEM Academy',
    points: [
      'Participating in the Advanced ICT Skills Training Programme under the AI and Machine Learning track.',
      'Practising data cleaning, preprocessing and missing-value handling.',
      'Exploring K-Means clustering and Principal Component Analysis.',
      'Implemented a basic perceptron for an AND logic gate using Python and NumPy.',
    ],
    images: [
      {
        src: '/images/tech4youth-ai-ml/unsupervised-learning.JPG',
        alt: 'Unsupervised learning presentation slide and hands-on machine learning session at Tech4Youth',
        caption: 'Unsupervised learning · Hands-on ML',
      },
      {
        src: '/images/tech4youth-ai-ml/kmeans-clusters.png', // <-- match exact filename & extension
        alt: 'Age vs Family Size K-Means clustering scatter plot from customer segmentation model on GitHub',
        caption: 'K-Means clustering',
        fit: 'contain',
      },
    ],
  },
]

export const skills = {
  current: {
    label: 'Previously used / Working with',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Git',
      'GitHub',
    ],
  },

  learning: {
    label: 'Currently learning and exploring',
    items: [
      'Node.js',
      'Express.js',
      'REST API Development',
      'MongoDB Fundamentals',
      'Python',
      'NumPy',
      'Data Preprocessing',
      'K-Means Clustering',
      'Principal Component Analysis',
      'Machine Learning Fundamentals',
    ],
  },

  tools: {
    label: 'Tools and development environment',
    items: [
      'Visual Studio Code',
      'Postman',
      'Linux',
    ],
  },
}

export const community: TimelineEntry[] = [
  {
    period: '13–14 November 2026',
    title: 'Volunteer',
    org: 'SWIS Africa – SWIS Hub Pop-Up Innovation Labs',
    points: [
      'Volunteered during the SWIS Hub Pop-Up Innovation Labs at the University of Nigeria, Nsukka.',
      'Supported event logistics including sorting and preparing participant lanyards, badges and printed materials.',
      'Assisted with setting up presentation and projector equipment and managing event supplies.',
      'Contributed to the smooth delivery of a STEM learning programme focused on AI, Machine Learning and Data Science.',
    ],
    images: [
      {
        src: '/images/swis-hub/lanyard-prep.JPG',
        alt: 'Sorting participant lanyards, badges and printed materials with fellow SWIS Hub volunteers',
        caption: 'Preparing participant kits',
      },
      {
        src: '/images/swis-hub/av-setup.jpg',
        alt: 'Setting up projector and presentation equipment during the SWIS Hub Pop-Up Innovation Labs',
        caption: 'AV & projector setup',
      },
    ],
  },
  {
    period: '2026',
    title: 'Millennium Fellow',
    org: 'Millennium Fellowship - Class of 2026, Cohort B',
    points: [
      'Participated in the Millennium Fellowship with a focus on Sustainable Development Goal 4: Quality Education.',
      'Engaged with ideas around educational access, student development and practical learning opportunities.',
      'Connected directly to the work being developed through the UNN Practical Systems Lab (see Leadership & Initiatives above).',
    ],
images: [
      {
        src: '/images/millennium-fellowship/session.jpg',
        alt: 'Millennium Fellowship Class of 2026 cohort session at the University of Nigeria, Nsukka',
        caption: 'Cohort session · SDG 4',
        // fit: 'contain',
      },
      {
        src: '/images/millennium-fellowship/whiteboard.JPG',
        alt: 'Whiteboard notes from a Millennium Fellowship reflection session',
        caption: 'Session notes & planning',
        // fit: 'contain',
      },
    ],
  },
]

export const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/naijadebugger',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chibuikem-victor-ugwu',
  },
  {
    label: 'X / Twitter',
    href: 'https://twitter.com/naijadebugger',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/naijadebugger',
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/naijadebugger',
  },
]

export const leadership: TimelineEntry[] = [
  {
    period: '2026 – Present',
    title: 'Technical Lead',
    org: 'Google Developer Groups on Campus – UNN',
    points: [
      'Contribute to technical activities and engagement within the student developer community.',
      'Participate in organising technical learning opportunities and community activities.',
      'Worked as part of the organising team for DevFest Nsukka 2026.',
    ],
    images: [
      {
        src: '/images/gdg-unn/technical-lead.PNG',
        alt: 'GDG On Campus UNN Core Team graphic featuring Chibuikem Ugwu as Technical Lead',
        caption: 'Technical Lead · GDG UNN',
        fit: 'contain',
      },
      {
        src: '/images/gdg-unn/core-team.PNG',
        alt: 'GDG On Campus UNN Core Team announcement listing Chibuikem Ugwu as Technical Lead',
        caption: 'GDGoC UNN Core Team',
        fit: 'contain',
      },
    ],
  },
  {
    period: 'In Development',
    title: 'Initiator / Lead',
    org: 'UNN Practical Systems Lab',
    points: [
      'Initiated a student-led initiative to encourage practical learning and peer knowledge-sharing among Computer Science students.',
      'Developing practical learning activities around networking, Linux, databases and system administration.',
      'Working towards creating opportunities for students to explore practical computing beyond classroom theory.',
    ],
    images: [
      {
        src: '/images/practical-systems-lab/lab-demo.mp4',
        type: 'video',
        poster: '/images/practical-systems-lab/session-1.jpg',
        alt: 'Demo clip from a UNN Practical Systems Lab session',
        caption: 'Hands-on lab walkthrough',
      },
      {
        src: '/images/practical-systems-lab/session-1.jpg',
        alt: 'Students collaborating during a UNN Practical Systems Lab session',
        caption: 'Lab session & peer learning',
      },
    ],
  },
]

export type Certification = {
  title: string
  issuer: string
  year: string
  description?: string
  image?: string
  credentialUrl?: string
}

export const certifications: Certification[] = [
  {
    title: 'Frontend Development',
    issuer: 'Nanocodes',
    year: '2026',
    description: 'Training',
    credentialUrl: '/certificates/frontend-development/nanocodes-frontend.pdf',
  },
  {
    title: 'AZ-900: Cloud Computing',
    issuer: 'Microsoft',
    year: '2026',
    description: 'Cloud',
    credentialUrl: '/certificates/cloud-computing/az900-cloud-computing.pdf',
  },
  {
    title: 'NACOS 2025 Hackathon',
    issuer: 'NACOS UNN',
    year: '2025',
    description: 'Hackathon',
    credentialUrl: '/certificates/hackathons/nacos-2025-hackathon.pdf',
  },
  {
    title: 'NAFEST 2026 Career Centre',
    issuer: 'NAFEST 2026',
    year: '2026',
    description: 'Event',
    credentialUrl: '/certificates/event-certificates/nafest-2026-career-centre.png',
  },
]