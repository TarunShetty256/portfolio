import './Skills.css';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['JavaScript', 'Java', 'Python', 'PHP', 'C'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'HTML5', 'Tailwind CSS', 'Vite.js'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'RBAC'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'MySQL', 'Oracle'],
  },
  {
    title: 'Cloud & Systems',
    skills: ['Cloud Computing', 'Linux', 'Ubuntu', 'Server Deployment'],
  },
  {
    title: 'Tools & Others',
    skills: ['Git', 'Google Sheets API', 'EJS', 'Multer', 'TypeScript'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">My Tech Arsenal</h2>
        <p className="section-subtitle">
          Technologies and tools I work with to build modern, scalable applications.
        </p>

        <div className="skills__grid">
          {skillCategories.map((cat, i) => (
            <div className={`skills__category animate-in animate-delay-${(i % 6) + 1}`} key={cat.title}>
              <h3 className="skills__category-title">{cat.title}</h3>
              <div className="skills__tags">
                {cat.skills.map((skill) => (
                  <span className="skills__tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
