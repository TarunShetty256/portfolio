import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';
import './Contact.css';

const contactInfo = [
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'tarunshetty256@gmail.com',
    href: 'mailto:tarunshetty256@gmail.com',
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    value: '+91 8296974406',
    href: 'tel:+918296974406',
  },
  {
    icon: <FiMapPin />,
    label: 'Location',
    value: 'Bengaluru, Karnataka, India',
    href: null,
  },
];

const socialLinks = [
  {
    icon: <FiLinkedin />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/itstarunshetty',
  },
  {
    icon: <FiGithub />,
    label: 'GitHub',
    href: 'https://github.com/TarunShetty256',
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-container">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's Work Together</h2>
        <p className="section-subtitle">
          I'm currently looking for entry-level Software Engineer / Full Stack
          Developer opportunities. Feel free to reach out!
        </p>

        <div className="contact__grid">
          <div className="contact__info">
            {contactInfo.map(({ icon, label, value, href }, i) => (
              <div className={`contact__item animate-in animate-delay-${i + 1}`} key={label}>
                <div className="contact__item-icon">{icon}</div>
                <div>
                  <p className="contact__item-label">{label}</p>
                  {href ? (
                    <a href={href} className="contact__item-value">{value}</a>
                  ) : (
                    <p className="contact__item-value">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="contact__socials animate-in animate-delay-4">
              {socialLinks.map(({ icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact__social-btn">
                  {icon}
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form animate-in animate-delay-2" onSubmit={(e) => e.preventDefault()}>
            <div className="contact__form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Your name" />
            </div>
            <div className="contact__form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="your@email.com" />
            </div>
            <div className="contact__form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Your message..." />
            </div>
            <button type="submit" className="contact__submit">
              <FiSend /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
