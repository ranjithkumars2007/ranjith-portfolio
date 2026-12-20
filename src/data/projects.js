/**
 * Complete project catalog combining Ranjithkumar S's verified public GitHub
 * repositories and resume-documented engineering projects.
 * Zero invented URLs — liveDemo links only appear for deployments returning HTTP 200.
 */

import whiteMistPreview from '../assets/projects/white-mist.svg';
import tvkPreview from '../assets/projects/tvk.svg';
import freshCateringPreview from '../assets/projects/fresh-catering.svg';
import salesforcePreview from '../assets/projects/salesforce-crm.svg';
import uipathPreview from '../assets/projects/uipath-rpa.svg';
import patientRecordsPreview from '../assets/projects/patient-records.svg';

export const PROJECTS = [
  {
    id: 'tvk-web-project',
    title: 'TVK – Constituency Digital Service Website',
    shortTitle: 'TVK Portal',
    category: 'Gradix Internship',
    year: '2026',
    image: tvkPreview,
    imageAlt: 'TVK constituency digital service portal preview',
    description:
      'A constituency-focused digital service website built with React and Vite featuring appointment booking, volunteer registration, grievance center, welfare checker, and works completed modules.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
    githubUrl: 'https://github.com/ranjithkumars2007/TVK',
    liveUrl: 'https://tvk-rk28.vercel.app',
  },
  {
    id: 'white-mist',
    title: 'White Mist – Detergent E-commerce Website',
    shortTitle: 'White Mist',
    category: 'E-commerce Web App',
    year: '2026',
    image: whiteMistPreview,
    imageAlt: 'White Mist detergent e-commerce website preview',
    description:
      'A product-focused e-commerce website featuring detergent product presentation, shopping-style user experience, wishlist, cart drawer, checkout, invoices, and admin dashboard components.',
    techStack: ['React', 'Vite', 'JavaScript', 'CSS'],
    githubUrl: 'https://github.com/ranjithkumars2007/white-mist',
    // Note: GitHub homepage `https://white-mist-red.vercel.app` returned HTTP 404 during verification.
    liveUrl: null,
  },
  {
    id: 'fresh-catering',
    title: 'Fresh Catering – Catering Website',
    shortTitle: 'Fresh Catering',
    category: 'Web Application',
    year: '2026',
    image: freshCateringPreview,
    imageAlt: 'Fresh Catering website preview',
    description:
      'A catering website developed to showcase catering services and establish an online business presence with menu, services, gallery, testimonials, and enquiry workflows.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/ranjithkumars2007/fresh-catering-',
    liveUrl: null,
  },
  {
    id: 'smart-accommodation-crm',
    title: 'Smart Accommodation & Food Services Platform',
    shortTitle: 'Accommodation CRM',
    category: 'Salesforce CRM',
    year: '2026',
    image: salesforcePreview,
    imageAlt: 'Smart accommodation and food services Salesforce CRM preview',
    description:
      'Created a CRM application for properties, rooms, bookings, payments, resident details, resident services, and food providers.',
    techStack: ['Salesforce CRM'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'college-fee-rpa',
    title: 'College Fee Due Reminder Automation',
    shortTitle: 'Fee Reminder RPA',
    category: 'UiPath RPA',
    year: '2026',
    image: uipathPreview,
    imageAlt: 'College fee due reminder UiPath RPA workflow preview',
    description:
      'Worked on automating college fee due reminder activities using UiPath Studio to streamline recurring notification workflows.',
    techStack: ['UiPath RPA', 'UiPath Studio'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'patient-medical-records',
    title: 'Patient Medical Record System',
    shortTitle: 'Medical Records',
    category: 'Java Application',
    year: '2026',
    image: patientRecordsPreview,
    imageAlt: 'Patient medical record system Java OOP preview',
    description:
      'Developed an application to store and manage patient details using object-oriented programming concepts in Java.',
    techStack: ['Java', 'OOP'],
    githubUrl: null,
    liveUrl: null,
  },
];
