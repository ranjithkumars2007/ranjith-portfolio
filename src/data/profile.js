/**
 * Central portfolio configuration populated directly from Ranjithkumar S's
 * verified resume PDF, internship certificates, and public GitHub repositories.
 */

import gradixCertificate from '../assets/certificates/gradix-certificate.jpg';
import skylenaCertificate from '../assets/certificates/skylena-certificate.jpg';
import profileCutout from '../assets/images/profile-cutout.png';

export const PROFILE = {
  name: 'Ranjithkumar S',
  displayName: 'Ranjith Kumar',
  firstName: 'Ranjith',
  lastName: 'Kumar',
  shortName: 'RK',
  roles: ['Student', 'Developer', 'Builder', 'Engineer'],
  heroDescription:
    'Information Technology undergraduate with internship experience in web development and full-stack development — building practical solutions with React, Node.js, Java, Salesforce CRM, and UiPath RPA.',
  availabilityBadge: 'Seeking Entry-Level Software Opportunities',

  storyHeading: 'Building meaningful digital solutions.',
  introParagraphs: [
    'Information Technology undergraduate with internship experience in web development and full-stack development. Hands-on exposure to React.js, Node.js, Express.js, MongoDB, SQL, and REST APIs.',
    'Experienced in developing academic and personal projects using web technologies, Java, Salesforce CRM, and UiPath RPA. Seeking an entry-level software development opportunity.',
  ],

  marqueeWords: [
    'Full-Stack Development',
    'React & Node.js',
    'Salesforce CRM',
    'UiPath RPA',
    'Java & SQL',
  ],

  // Transparent editorial studio cutout prepared from Ranjith's uploaded portrait.
  profileImage: profileCutout,

  // Real resume PDF copied into `public/Ranjith_Kumar_Resume.pdf`.
  resumeUrl: '/Ranjith_Kumar_Resume.pdf',

  // Real contact details from resume.
  email: 'ranjithkumar20245@gmail.com',
  phone: '+91 9342588864',
  phoneHref: 'tel:+919342588864',

  // Optional form backend URL (e.g., Formspree or your API endpoint).
  contactEndpoint: '',

  socials: {
    github: 'https://github.com/ranjithkumars2007',
    githubHandle: '@ranjithkumars2007',
    linkedin: 'https://www.linkedin.com/in/ranjith-kumar-63848732b',
    linkedinHandle: 'linkedin.com/in/ranjith-kumar-63848732b',
  },

  principles: [
    {
      index: '01',
      title: 'B.Tech in Information Technology · 2024 – 2028',
      body: 'K. S. Rangasamy College of Technology — CGPA: 7.6/10 (up to Semester IV).',
    },
    {
      index: '02',
      title: 'Higher Secondary (HSC) · 2024',
      body: 'S.V.B. Matric Higher Secondary School — 82.6%.',
    },
    {
      index: '03',
      title: 'Secondary School (SSLC) · 2022',
      body: 'S.P.B. Matric Higher Secondary School — 55.4%.',
    },
    {
      index: '04',
      title: 'Core Focus & Interests',
      body: 'Full-Stack Web Development, Software Engineering, Data Structures, Computer Networks, Salesforce CRM, and UiPath RPA.',
    },
  ],

  // Strictly factual snapshot directly from resume & GitHub verification.
  snapshotFacts: [
    { value: '7.6', label: 'B.Tech IT CGPA (up to Sem IV)' },
    { value: '02', label: 'Completed Tech Internships' },
    { value: '06', label: 'Selected Engineering Projects' },
    { value: '05', label: 'Certifications & Hackathon' },
  ],
};

export const EXPERIENCE = [
  {
    id: 'gradix-internship',
    role: 'Web Development Intern',
    company: 'Gradix Technologies',
    duration: 'Aug 2026 – Nov 2026',
    exactDates: '12 August 2026 – 12 November 2026',
    type: 'Internship',
    description:
      'Completed a three-month Web Development internship participating in assigned web tasks and building practical frontend deliverables.',
    highlights: [
      'Participated in assigned web development tasks during a three-month internship.',
      'Gained practical exposure to web development workflows and professional development practices.',
      'Delivered web project work including the TVK Constituency Digital Service Website.',
    ],
    certificateId: 'gradix-web-dev-2026',
  },
  {
    id: 'skylena-internship',
    role: 'Full Stack Development Intern',
    company: 'Skylena Info Technology Pvt. Ltd.',
    duration: '18 Jun 2026 – 18 Jul 2026',
    exactDates: '18 June 2026 – 18 July 2026 (30 Days)',
    type: 'Internship',
    description:
      'Completed a 30-day Full Stack Development internship at Skylena Info Technology Pvt. Ltd., Coimbatore, covering modern frontend interfaces, backend APIs, databases, and deployment workflows.',
    highlights: [
      'Gained hands-on exposure to frontend development using HTML, CSS, JavaScript, and React.js.',
      'Explored backend development using Node.js, Express.js, MongoDB, SQL, and REST APIs.',
      'Learned authentication, authorization, Git workflows, and application deployment fundamentals.',
    ],
    certificateId: 'skylena-fullstack-2026',
  },
];

export const EDUCATION = [
  {
    id: 'btech-it',
    degree: 'B.Tech in Information Technology',
    institution: 'K. S. Rangasamy College of Technology',
    duration: '2024 – 2028',
    score: 'CGPA: 7.6/10 (up to Semester IV)',
    status: 'Currently Pursuing',
    summary:
      'Undergraduate coursework covering Data Structures, Computer Networks, Full-Stack Development, Application Development, and Object-Oriented Programming.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'S.V.B. Matric Higher Secondary School',
    duration: '2024',
    score: '82.6%',
    status: 'Completed',
    summary: 'Completed Higher Secondary education with 82.6%.',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'S.P.B. Matric Higher Secondary School',
    duration: '2022',
    score: '55.4%',
    status: 'Completed',
    summary: 'Completed Secondary School education with 55.4%.',
  },
];

export const CERTIFICATES = [
  {
    id: 'gradix-web-dev-2026',
    title: 'Certificate of Completion',
    organization: 'Gradix Technologies',
    domain: 'Web Development Internship',
    duration: '12 August 2026 – 12 November 2026',
    recipient: 'Ranjith Kumar',
    image: gradixCertificate,
    note: 'Successfully completed the Web Development internship program at Gradix Technologies from 12 August 2026 to 12 November 2026.',
  },
  {
    id: 'skylena-fullstack-2026',
    title: 'Internship Completion Certificate',
    organization: 'Skylena Info Technology Pvt. Ltd.',
    domain: 'Full Stack Development (30 Days)',
    duration: '18 June 2026 – 18 July 2026',
    recipient: 'Ranjith Kumar S',
    image: skylenaCertificate,
    note: 'Completed a 30-day Full Stack Development internship covering HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, SQL, REST APIs, Git, and deployment fundamentals.',
  },
  {
    id: 'infosys-c',
    title: 'C Programming Certification',
    organization: 'Infosys',
    domain: 'Programming Fundamentals',
    duration: 'Completed',
    recipient: 'Ranjithkumar S',
    image: null,
    note: 'Certified in C Programming by Infosys.',
  },
  {
    id: 'infosys-java',
    title: 'Java Foundation Certification',
    organization: 'Infosys',
    domain: 'Java & OOP',
    duration: 'Completed',
    recipient: 'Ranjithkumar S',
    image: null,
    note: 'Certified in Java Foundation by Infosys.',
  },
  {
    id: 'nptel-ac',
    title: 'NPTEL Affective Computing',
    organization: 'NPTEL',
    domain: 'Elite · Score: 63%',
    duration: 'Jan – Apr 2026',
    recipient: 'Ranjithkumar S',
    image: null,
    note: 'Earned Elite certification with a 63% score during Jan–Apr 2026.',
  },
  {
    id: 'nptel-hci',
    title: 'Design & Implementation of Human-Computer Interfaces',
    organization: 'NPTEL',
    domain: 'Score: 57%',
    duration: 'Jul – Oct 2026',
    recipient: 'Ranjithkumar S',
    image: null,
    note: 'Completed NPTEL HCI course with a 57% score during Jul–Oct 2026.',
  },
  {
    id: 'kpr-hackathon',
    title: 'National-Level Hackathon',
    organization: 'KPR Institute of Engineering and Technology',
    domain: 'Participant',
    duration: 'Achievement',
    recipient: 'Ranjithkumar S',
    image: null,
    note: 'Participated in the National-Level Hackathon hosted at KPR Institute of Engineering and Technology.',
  },
];
