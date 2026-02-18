import { FiFolder } from 'react-icons/fi';
import './Experience.css';

const experiences = [
  {
    role: 'Full Stack Developer (Project)',
    company: 'ADVAYA 2026 — Event Management & Tracking System',
    period: '2025 – Present',
    points: [
      'Developed a real-world event management and tracking system using the MERN stack.',
      'Implemented event registration, admin-side monitoring, and secure data handling workflows.',
      'Integrated Google Sheets API to synchronize MongoDB data with Google Sheets for real-time reporting.',
      'Designed and consumed RESTful APIs for event, user, and registration management.',
      'Worked in Linux (Ubuntu) environments for application setup, deployment, and testing in a cloud-based setup.',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Google Sheets API', 'Linux'],
  },
  {
    role: 'Full Stack Developer (Project)',
    company: 'TeamSync — B2B Project Management SaaS',
    period: 'Project',
    points: [
      'Built a scalable MERN-based SaaS platform using MongoDB, Express.js, React.js, Node.js, and TypeScript.',
      'Implemented Google OAuth and email-password authentication with secure sessions.',
      'Developed workspace, project, epic, and task management with role-based access control.',
      'Added filters, search, pagination, and analytics dashboards.',
      'Designed responsive UI using Tailwind CSS, Shadcn UI, and Vite.js.',
    ],
    tags: ['TypeScript', 'React.js', 'Tailwind CSS', 'OAuth', 'RBAC'],
  },
  {
    role: 'Full Stack Developer (Project)',
    company: 'Blogging Web Application — MEEN Stack',
    period: 'Project',
    points: [
      'Developed a blogging platform using Node.js, Express.js, MongoDB, and EJS.',
      'Implemented JWT-based authentication and role-based authorization.',
      'Enabled CRUD operations with image uploads using Multer.',
      'Designed RESTful APIs for user and blog management.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'JWT'],
  },
  {
    role: 'Cloud Computing Intern',
    company: 'Rooman Technologies',
    period: 'Internship',
    points: [
      'Gained hands-on exposure to cloud computing fundamentals and server management.',
      'Worked with Linux (Ubuntu) systems for basic server configuration and deployment tasks.',
      'Assisted in application hosting, monitoring, and environment setup.',
    ],
    tags: ['Cloud Computing', 'Linux', 'Server Management'],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-container">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Where I've Built Things</h2>
        <p className="section-subtitle">
          Real-world projects and professional experiences that shaped my engineering skills.
        </p>

        <div className="exp__timeline">
          {experiences.map((exp, i) => (
            <div className={`exp__card animate-in animate-delay-${(i % 4) + 1}`} key={i}>
              <div className="exp__card-header">
                <div className="exp__card-icon">
                  <FiFolder />
                </div>
                <div>
                  <h3 className="exp__role">{exp.role}</h3>
                  <p className="exp__company">{exp.company}</p>
                  <span className="exp__period">{exp.period}</span>
                </div>
              </div>

              <ul className="exp__points">
                {exp.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>

              <div className="exp__tags">
                {exp.tags.map((tag) => (
                  <span className="exp__tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
