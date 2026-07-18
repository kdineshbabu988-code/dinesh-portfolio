export const profile = {
  name: 'K. Dinesh',
  role: 'Biomedical Engineering Student',
  location: 'Coimbatore, Tamil Nadu',
  phone: '+91 9360438682',
  email: 'kdineshbabu988@gmail.com',
  // Not listed on the resume — replace with your real profile URLs before publishing.
  linkedin: 'https://linkedin.com/in/k-dinesh',
  github: 'https://github.com/k-dinesh',
  whatsapp: 'https://wa.me/919360438682',
  resumeFile: '/K_Dinesh_ATS_Resume.pdf',
  summary:
    'Biomedical Engineering graduate with knowledge of biomedical instrumentation and medical equipment handling. Familiar with MATLAB and Python at a basic level through academic coursework and projects. Quick learner with good communication, teamwork and problem-solving skills, seeking to build technical experience in the healthcare or biomedical industry.',
  shortIntro:
    'I work at the intersection of biomedical instrumentation and healthcare technology — building a foundation in medical equipment, embedded systems, and applied analysis through coursework, training, and hands-on projects.',
}

export const stats = [
  { label: 'CGPA', value: 7.65, suffix: '', decimals: 2 },
  { label: 'Academic Projects', value: 2, suffix: '' },
  { label: 'Industry Trainings', value: 2, suffix: '' },
  { label: 'Leadership Role', value: 1, suffix: '' },
]

export const education = {
  degree: 'B.E. Biomedical Engineering',
  institution: 'Park College of Engineering and Technology, Coimbatore',
  cgpa: '7.65',
  expected: '2027',
}

export const skillGroups = [
  {
    title: 'Biomedical Core',
    icon: 'Activity',
    skills: [
      {
        name: 'Biomedical Instrumentation',
        level: 70,
        description: 'Working knowledge of biomedical instrumentation principles from coursework and hands-on training.',
      },
      {
        name: 'Medical Equipment Handling',
        level: 72,
        description: 'Practical experience handling clinical devices such as ECG, nebulizer, and SpO\u2082 monitors.',
      },
      {
        name: 'Medical Equipment Troubleshooting',
        level: 55,
        description: 'Basic-level troubleshooting of common medical device faults, developed during equipment training.',
      },
      {
        name: 'Embedded Systems',
        level: 50,
        description: 'Basic exposure to embedded systems as applied to biomedical devices.',
      },
    ],
  },
  {
    title: 'Technical & Analysis',
    icon: 'Cpu',
    skills: [
      { name: 'MATLAB', level: 45, description: 'Basic-level MATLAB for image processing and analysis, applied in academic projects.' },
      { name: 'Python', level: 45, description: 'Basic-level Python through academic coursework and projects.' },
    ],
  },
  {
    title: 'Productivity Tools',
    icon: 'LayoutGrid',
    skills: [
      { name: 'Microsoft Excel', level: 75, description: 'Comfortable building and managing spreadsheets for academic and project work.' },
      { name: 'Microsoft Word', level: 80, description: 'Proficient with document formatting and structured reports.' },
      { name: 'Microsoft PowerPoint', level: 80, description: 'Proficient building presentations for academic and symposium work.' },
    ],
  },
]

export const softSkills = [
  'Communication',
  'Teamwork',
  'Problem Solving',
  'Time Management',
  'Adaptability',
  'Quick Learner',
]

export const languages = ['Tamil', 'English']

export const projects = [
  {
    title: 'MRI Image Analysis',
    description:
      'Academic project performing basic MRI image analysis in MATLAB, applying core image-processing concepts such as filtering, segmentation, and enhancement to interpret medical imaging data.',
    tech: ['MATLAB', 'Image Processing', 'Medical Imaging'],
  },
  {
    title: 'Healthcare Management System',
    description:
      'A basic academic healthcare management application built to organize patient records and streamline routine hospital administrative workflows.',
    tech: ['Application Development', 'Database Design', 'Healthcare Workflows'],
  },
]

// Combined chronological record for the Timeline section: education, internships, leadership.
export const timelineItems = [
  {
    type: 'Education',
    title: 'B.E. Biomedical Engineering',
    org: 'Park College of Engineering and Technology, Coimbatore',
    meta: 'Expected Graduation: 2027 · CGPA: 7.65',
  },
  {
    type: 'Training',
    title: 'Biomedical Embedded Systems Training',
    org: 'EMGLITZ Technologies',
    meta: 'Embedded systems fundamentals applied to biomedical devices',
  },
  {
    type: 'Training',
    title: 'Medical Equipment Training',
    org: 'Atheenapandian Private Limited',
    meta: 'ECG, Nebulizer, SpO\u2082 Monitor handling and basic troubleshooting',
  },
  {
    type: 'Leadership',
    title: 'Media Team Lead',
    org: 'BIOFINIX Department Symposium',
    meta: 'Led the media team for the department\u2019s flagship symposium',
  },
]

export const internships = [
  {
    org: 'EMGLITZ Technologies',
    title: 'Biomedical Embedded Systems Training',
    points: ['Embedded systems fundamentals applied to biomedical devices'],
  },
  {
    org: 'Atheenapandian Private Limited',
    title: 'Medical Equipment Training',
    points: ['ECG', 'Nebulizer', 'SpO\u2082 Monitor handling and basic troubleshooting'],
  },
]

export const leadership = {
  role: 'Media Team Lead',
  event: 'BIOFINIX Department Symposium',
  description:
    'Led the media team for the department\u2019s flagship symposium, coordinating visual documentation and communications for the event.',
}

// No certificates are listed on the resume — leave empty rather than inventing any.
// Add entries here ({ name, issuer, date, url }) once available and the Certificates
// section in Certificates.jsx will render them automatically.
export const certificates = []
