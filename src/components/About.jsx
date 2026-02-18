import { FiCode, FiServer, FiCloud } from 'react-icons/fi';
import './About.css';

const highlights = [
  {
    icon: <FiCode />,
    title: 'Frontend',
    desc: 'React.js, Tailwind CSS, responsive UI with modern tooling like Vite.js',
  },
  {
    icon: <FiServer />,
    title: 'Backend',
    desc: 'Node.js, Express.js, RESTful APIs, JWT auth & role-based access control',
  },
  {
    icon: <FiCloud />,
    title: 'Cloud & DevOps',
    desc: 'Linux (Ubuntu), cloud-based deployments, server configuration & monitoring',
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-container">
        <p className="section-label">About Me</p>
        <h2 className="section-title">Turning Ideas Into Digital Experiences</h2>
        <p className="section-subtitle">
          I'm a Computer Application graduate and MCA student passionate about
          building scalable, user-centric web applications. With hands-on
          experience across the entire stack, I bring ideas from concept to deployment.
        </p>

        <div className="about__grid">
          {highlights.map((h, i) => (
            <div className={`about__card animate-in animate-delay-${i + 1}`} key={h.title}>
              <div className="about__icon">{h.icon}</div>
              <h3 className="about__card-title">{h.title}</h3>
              <p className="about__card-desc">{h.desc}</p>
            </div>
          ))}
        </div>

        <div className="about__details animate-in animate-delay-4">
          <div className="about__detail-item">
            <span className="about__detail-number">8.9</span>
            <span className="about__detail-label">MCA CGPA<br />(1st Semester)</span>
          </div>
          <div className="about__detail-item">
            <span className="about__detail-number">8.29</span>
            <span className="about__detail-label">BCA CGPA<br />(A+ Grade)</span>
          </div>
          <div className="about__detail-item">
            <span className="about__detail-number">4+</span>
            <span className="about__detail-label">Full Stack<br />Projects</span>
          </div>
          <div className="about__detail-item">
            <span className="about__detail-number">2</span>
            <span className="about__detail-label">Industry<br />Certifications</span>
          </div>
        </div>
      </div>
    </section>
  );
}
