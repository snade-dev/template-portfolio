import { useEffect, useState } from 'react';
import heroImage from './fond.jpg';
import aboutImage from './photo pro.png';
import projectOne from './allinone.png';
import projectTwo from './awsapp.png';
import projectThree from './awsqcm.png';
import projectFour from './cbm.png';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/snade-dev', short: 'Gh' },
  { label: 'Vercel', href: 'https://vercel.com/dembele-lamine-alphoussenys-projects/awsqcm', short: 'Vc' },
  { label: 'CBM Edu', href: 'https://cbm-edu.com/dashboard', short: 'Cb' },
];

const skills = [
  'Next.js',
  'React',
  'PostgreSQL',
  'Fullstack',
  'API Design',
  'Responsive UI',
];

const stats = [
  { value: '5+', label: 'technos majeures maitrisees au quotidien' },
  { value: '4', label: 'projets reels ajoutes dans ce portfolio' },
  { value: 'Fullstack', label: 'frontend, backend et logique metier' },
];

const projects = [
  {
    title: 'All In One',
    type: 'Plateforme web deployee sur Vercel',
    image: projectOne,
    href: 'https://all-in-one-two-nu.vercel.app/',
    stack: 'Next.js, React',
  },
  {
    title: 'AWS App Etudiant',
    type: 'Espace etudiant et interface applicative',
    image: projectTwo,
    href: 'https://awsapp-eta.vercel.app',
    stack: 'React, dashboard',
  },
  {
    title: 'AWS QCM',
    type: 'Projet heberge sur Vercel',
    image: projectThree,
    href: 'https://awsqcm.vercel.app/',
    stack: 'App web, workflow Vercel',
  },
  {
    title: 'CBM EDU Dashboard',
    type: 'Tableau de bord et espace de gestion',
    image: projectFour,
    href: 'https://cbm-edu.com',
    stack: 'Dashboard, fullstack',
  },
];

const services = [
  {
    title: 'Frontend moderne',
    text: 'Je construis des interfaces React et Next.js claires, rapides et responsives.',
  },
  {
    title: 'Backend et API',
    text: 'Je developpe la logique metier et les API avec Python, Express et d autres outils serveur.',
  },
  {
    title: 'Applications completes',
    text: 'Je realise des projets fullstack de l interface jusqu au deploiement et a la mise en production.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const featuredProject = projects[0];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Nouveau contact portfolio - ${formData.name || 'Sans nom'}`);
    const body = encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    window.location.href = `mailto:dembelelamine491@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page-shell">
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <a className="brand" href="#accueil" onClick={closeMenu}>
          JB
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
          <a href="#a-propos" onClick={closeMenu}>A propos</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projets" onClick={closeMenu}>Projets</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section id="accueil" className="hero">
          <div className="hero__backdrop" style={{ backgroundImage: `url(${heroImage})` }} />
          <div className="hero__overlay" />

          <div className="container hero__content">
            <div className="hero__text" data-reveal>
              <p className="eyebrow">Developpeur Fullstack</p>
              <h1>Je cree des produits web fullstack qui allient impact, clarté et performance.</h1>
              <p className="hero__lead">
                Je suis un developpeur fullstack et je travaille avec Next.js, React, Python,
                Express et Java pour creer des experiences solides cote frontend comme cote backend.
              </p>

              <div className="hero__highlights">
                <span>Next.js</span>
                <span>React</span>
                <span>Python</span>
                <span>Express</span>
                <span>Java</span>
              </div>

              <div className="hero__actions">
                <a className="button button--primary" href="#projets">Voir mes projets</a>
                <a className="button button--ghost" href="https://github.com/snade-dev" target="_blank" rel="noreferrer">
                  Voir mon GitHub
                </a>
              </div>

              <div className="hero__socials">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                    <span>{link.short}</span>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="hero__card" data-reveal>
              <div className="hero__card-top">
                <p className="hero__card-label">Projet en avant</p>
                <a href={featuredProject.href} target="_blank" rel="noreferrer">
                  Ouvrir
                </a>
              </div>
              <h2>{featuredProject.title}</h2>
              <p>{featuredProject.type}</p>

              <div className="hero__project-meta">
                <strong>{featuredProject.stack}</strong>
                <span>Disponible en ligne</span>
              </div>

              <ul className="tag-list">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="a-propos" className="about section">
          <div className="container about__grid">
            <div className="about__media" data-reveal>
              <div className="about__image-wrap">
                <img src={aboutImage} alt="Illustration du profil" className="about__image" />
              </div>
            </div>

            <div className="about__content" data-reveal>
              <p className="eyebrow">A propos</p>
              <h2>Je developpe des solutions fullstack avec une attention forte sur l experience utilisateur.</h2>
              <p>
                Mon travail va de la conception d'interfaces modernes a la mise en place de la
                logique applicative. J'aime construire des produits coherents, performants et
                agreables a utiliser.
              </p>
              <p>
                Ce portfolio met maintenant en avant mes vrais projets, mon GitHub et les stacks
                que j'utilise le plus souvent: Next.js, React, Python, Express et Java.
              </p>

             
            </div>
          </div>
        </section>

        <section id="services" className="section section--muted">
          <div className="container">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Services</p>
              <h2>Une approche fullstack pour livrer des produits web complets.</h2>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="service-card"
                  data-reveal
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <span className="service-card__index">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projets" className="section">
          <div className="container">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Portfolio</p>
              <h2>Quelques projets et plateformes sur lesquels j ai travaille.</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <a
                  key={project.title}
                  className="project-card"
                  data-reveal
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <img src={project.image} alt={project.title} />
                  <div className="project-card__overlay">
                    <p>{project.type}</p>
                    <h3>{project.title}</h3>
                    <strong>{project.stack}</strong>
                    <span>Ouvrir le projet</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section--contact">
          <div className="container contact-panel" data-reveal>
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Disponible pour des projets web, dashboards, APIs et applications fullstack.</h2>
              <p>
                Retrouve aussi mon code et mes autres travaux sur
                {' '}
                <a href="https://github.com/snade-dev" target="_blank" rel="noreferrer">GitHub</a>.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Parlez-moi de votre projet"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
              <button type="submit" className="button button--primary">Envoyer un email</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
