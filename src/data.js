// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: 'Jothi T',
  headline: ['Software Developer', 'Python Developer', 'Full Stack Development Enthusiast'],
  intro: "I'm a passionate Information Technology student interested in building innovative software solutions and user-friendly web applications. I enjoy exploring new technologies, solving problems, and transforming ideas into practical digital experiences.",
  degree: 'B.Tech Information Technology',
  college: 'Adhi College of Engineering & Technology',
  location: 'Kanchipuram, Tamil Nadu, India',
  email: import.meta.env.VITE_CONTACT_EMAIL || '', // set in the .env file
  phone: '+91 6380327884',
  linkedin: 'https://linkedin.com/in/jothi-thandavarayan-2421b4332',
  cgpa: '8.02',
}

// Set to true only after enabling form detection in your Netlify site settings.
export const USE_NETLIFY_FORMS = false

export const strengths = [
  ['Problem solving', 'Breaking a problem into parts and working through them logically.'],
  ['Communication', 'Explaining ideas clearly, both spoken and written.'],
  ['Technical writing', 'Documenting technical work clearly.'],
  ['Software development', 'A strong interest in building software that is useful.'],
  ['Team collaboration', 'Working well with others toward a shared goal.'],
  ['Continuous learning', 'Always picking up new tools and technologies.'],
]

export const skills = [
  { group: 'Programming languages', items: [['Python'], ['C', 'Basic'], ['Java', 'Basic']] },
  { group: 'Web development', items: [['HTML'], ['CSS']] },
  { group: 'Database', items: [['SQL']] },
  { group: 'Productivity tools', items: [['Microsoft Excel'], ['Microsoft Word']] },
]

export const filters = ['All', 'Web', 'HTML and CSS', 'SQL', 'Python', 'Machine learning', 'Arduino']

export const projects = [
  {
    id: 'sakhi', title: 'Sakhi', subtitle: 'Menstrual cycle phase prediction application', art: 'voice',
    description: 'A machine learning pipeline in Python that captures and analyzes acoustic features from vocal patterns to predict physiological cycle phases.',
    points: ['Machine learning integration', 'Voice-based feature analysis', 'Approximately 60% classification accuracy', 'Related research published in an IEEE conference proceeding'],
    tech: ['Python', 'Machine Learning'], tags: ['Python', 'Machine learning'], research: true,
  },
  {
    id: 'amirdham', title: 'Amirdham Water Bottle Website', subtitle: 'Brand and product showcase', art: 'water',
    description: 'A responsive website developed to showcase a water bottle brand and its products.',
    points: ['Responsive layout', 'Brand and product presentation', 'Hosted on Netlify'],
    tech: [], tags: ['Web'], live: 'https://amirdhamwaterbottle.netlify.app/', image: 'amirdham',
  },
  {
    id: 'parking', title: 'Smart Residential Parking', subtitle: 'Residential parking marketplace system', art: 'parking',
    description: 'A responsive residential parking application, using HTML and CSS for an intuitive user interface and layout.',
    points: ['Structured SQL database', 'Real-time parking tracking', 'Parking allocation updates', 'Reservation scheduling'],
    tech: ['HTML', 'CSS', 'SQL'], tags: ['Web', 'HTML and CSS', 'SQL'],
  },
  {
    id: 'tap', title: 'Smart Touchless Water Tap', subtitle: 'Arduino-based IoT sanitization tap', art: 'tap',
    description: 'An IoT-enabled touchless tap built with an Arduino microcontroller, ultrasonic distance sensors and precision servo motors.',
    points: ['Contactless water dispensing', 'Ultrasonic sensor integration', 'Automated water control', 'Reduced potential water wastage by up to 40%'],
    tech: ['Arduino', 'Ultrasonic Sensors', 'Servo Motors'], tags: ['Arduino'],
  },
]

// `file` is the file name (without extension) to look for in src/assets/certificates/
export const certificates = [
  { file: 'novitech', title: 'Advanced Technical Training Certification', by: 'Issued by Novitech', focus: 'Core programming, problem solving and logic building.' },
  { file: 'tareega', title: 'Corporate & Human Resource Skills Workshop', by: 'Conducted by Tareega Global Solution Pvt. Ltd.', focus: 'Corporate leadership, communication and workplace dynamics.' },
  { file: 'testing', title: 'Software Testing & Automation Foundation', by: 'Conducted by Academic Lab Initiative', focus: 'Automated test suites and execution fundamentals.' },
]

export const publication = {
  title: 'Menstrual Cycle Phase Prediction Using Voice Analysis',
  role: 'Co-Author',
  venue: 'IEEE International Conference Digital Library',
  description: 'Research exploring healthcare informatics, voice analysis and signal processing for menstrual cycle phase prediction.',
  link: '', // paste the IEEE Xplore or DOI link here to show a "Read the paper" button
}

export const education = [
  { title: 'B.Tech, Information Technology', place: 'Adhi College of Engineering & Technology', when: 'Undergraduate', score: 'CGPA 8.02' },
  { title: 'Higher Secondary (HSC)', place: 'Bharathidaasan Matriculation School', when: 'Batch of 2023', score: '67%' },
  { title: 'Secondary (SSLC)', place: 'Bharathidaasan Matriculation School', when: 'Batch of 2021', score: '100%' },
]

export const competencies = ['Verbal and written communication', 'Agile methodologies', 'Technical writing', 'Team leadership', 'Analytical problem solving']
export const languages = [['English', 'Professional proficiency'], ['Tamil', 'Native speaker']]
