import { FiBookOpen, FiAward } from 'react-icons/fi';
import './Education.css';

const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'RV Institute of Technology and Management, Karnataka',
    status: 'Ongoing',
    grade: 'CGPA: 8.9 (1st Semester)',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'SDM College, Ujire, Karnataka',
    status: 'Completed',
    grade: 'CGPA: 8.29 (A+)',
  },
];

const certifications = [
  { title: 'Node.js Certification', issuer: 'Code Labs', year: '2023' },
  { title: 'JavaScript Certification', issuer: 'Coursera', year: '2024' },
];

const languages = [
  { lang: 'English', level: 'Proficient' },
  { lang: 'Kannada', level: 'Fluent' },
  { lang: 'Hindi', level: 'Fluent' },
];

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="section-container">
        <p className="section-label">Education</p>
        <h2 className="section-title">Academic Background</h2>
        <p className="section-subtitle">
          My educational journey and professional certifications.
        </p>

        <div className="edu__grid">
          {/* Education Cards */}
          <div className="edu__col">
            <h3 className="edu__col-title">
              <FiBookOpen /> Education
            </h3>
            {education.map((edu, i) => (
              <div className={`edu__card animate-in animate-delay-${i + 1}`} key={i}>
                <div className="edu__status-badge">{edu.status}</div>
                <h4 className="edu__degree">{edu.degree}</h4>
                <p className="edu__institution">{edu.institution}</p>
                <p className="edu__grade">{edu.grade}</p>
              </div>
            ))}
          </div>

          {/* Certifications & Languages */}
          <div className="edu__col">
            <h3 className="edu__col-title">
              <FiAward /> Certifications
            </h3>
            {certifications.map((cert, i) => (
              <div className={`edu__card animate-in animate-delay-${i + 2}`} key={i}>
                <h4 className="edu__degree">{cert.title}</h4>
                <p className="edu__institution">{cert.issuer}</p>
                <span className="edu__year">{cert.year}</span>
              </div>
            ))}

            <h3 className="edu__col-title edu__col-title--mt">
              🌐 Languages
            </h3>
            <div className="edu__languages animate-in animate-delay-4">
              {languages.map((l) => (
                <div className="edu__lang-item" key={l.lang}>
                  <span className="edu__lang-name">{l.lang}</span>
                  <span className="edu__lang-level">{l.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
