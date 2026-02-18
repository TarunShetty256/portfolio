import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo">&lt;TS /&gt;</span>
            <p className="footer__tagline">
              Building digital experiences with passion and precision.
            </p>
          </div>

          <div className="footer__socials">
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

        <div className="footer__bottom">
          <p>
            Designed & Built with <FiHeart className="footer__heart" /> by Tarun Shetty
          </p>
          <p className="footer__copy">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
