import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      {/* Cosmic orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="section-container hero__container">
        <div className="hero__content">
          <p className="hero__greeting animate-in">Hello, I'm</p>
          <h1 className="hero__name animate-in animate-delay-1">
            Tarun <span className="hero__name--accent">Shetty</span>
          </h1>
          <h2 className="hero__role animate-in animate-delay-2">
            Full Stack Developer
          </h2>
          <p className="hero__desc animate-in animate-delay-3">
            Building scalable web applications with the MERN stack,
            cloud deployments, and a passion for clean, efficient code.
          </p>

          <div className="hero__actions animate-in animate-delay-4">
            <Link to="contact" smooth duration={500} offset={-70} className="hero__btn hero__btn--primary">
              Get In Touch
            </Link>
            <Link to="experience" smooth duration={500} offset={-70} className="hero__btn hero__btn--outline">
              View My Work
            </Link>
          </div>

          <div className="hero__socials animate-in animate-delay-5">
            <a href="https://github.com/TarunShetty256" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/itstarunshetty" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href="mailto:tarunshetty256@gmail.com" aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>

        <div className="hero__visual animate-in animate-delay-3">
          <div className="hero__code-card">
            <div className="hero__code-dots">
              <span /><span /><span />
            </div>
            <pre className="hero__code">
{`const developer = {
  name: "Tarun Shetty",
  role: "Full Stack Dev",
  stack: ["React", "Node",
          "MongoDB", "Express"],
  passion: "Building things
            that matter"
};`}
            </pre>
          </div>
        </div>
      </div>

      <Link to="about" smooth duration={500} offset={-70} className="hero__scroll">
        <FiArrowDown />
      </Link>
    </section>
  );
}
