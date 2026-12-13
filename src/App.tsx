import { useEffect, useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, Braces, Code2, Clapperboard,
  Database, Figma, Mail, Menu, Monitor, Phone, Sparkles, X, MessageCircle, Download
} from 'lucide-react';

const skills = [
  ['HTML5', 'Development'], ['CSS3', 'Development'],
  ['JavaScript', 'Development'], ['MySQL', 'Development'],
  ['Python', 'Development'], ['Frontend development', 'Practice'],
  ['Website creation', 'Practice'], ['UI/UX design', 'Creative'],
  ['Video editing', 'Creative']
];

const services = [
  { title: 'Frontend development', text: 'Responsive, accessible interfaces built with clean HTML, CSS and JavaScript.', icon: Code2 },
  { title: 'Website creation', text: 'Turning ideas into clear, useful websites that work across screen sizes.', icon: Monitor },
  { title: 'UI/UX design', text: 'Thoughtful layouts and user flows that make digital products easier to use.', icon: Figma },
  { title: 'Video editing', text: 'Shaping raw footage into engaging visual stories with a clear rhythm.', icon: Clapperboard }
];

function App() {
  const [workPage, setWorkPage] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [workPage]);

  const goHome = () => {
    setWorkPage(false);
    setMenuOpen(false);
  };

  const openWork = () => {
    setWorkPage(true);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={goHome}>PO<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={goHome}>About</a>
          <a href="#skills" onClick={goHome}>Skills</a>
          <a href="#services" onClick={goHome}>Services</a>
          <button onClick={openWork}>Work</button>
          <a href="#contact" onClick={goHome}>Contact</a>
          <a className="nav-cta" href="mailto:peculiarogungbade03@gmail.com" onClick={() => setMenuOpen(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {workPage ? (
        <main className="work-empty-page section-wrap">
          <button className="text-link work-back" onClick={goHome}>
            <ArrowDownRight size={16} /> Back to portfolio
          </button>
          <div className="section-label"><span>04</span> PROJECT SHOWCASE</div>
          <div className="work-intro reveal">
            <p className="eyebrow">SELECTED COLLABORATION</p>
            <h1>Work in<br /><em>progress.</em></h1>
            <p className="work-empty-copy">A selection of projects I have contributed to through learning, experimentation and teamwork.</p>
          </div>
          <article className="project-card reveal">
            <div className="project-visual" aria-hidden="true">
              <div className="project-visual-grid" />
              <div className="project-dashboard">
                <div className="dashboard-topline"><span /><span /><span /></div>
                <div className="dashboard-title">MEMBER OVERVIEW</div>
                <div className="dashboard-stats"><i /><i /><i /></div>
                <div className="dashboard-chart"><b /><b /><b /><b /><b /><b /><b /></div>
                <div className="dashboard-caption">GYM MANAGEMENT / CLIENT APP</div>
              </div>
              <span className="project-visual-index">PROJECT 01 / TEAM BUILD</span>
            </div>
            <div className="project-details">
              <div className="project-meta"><span>TEAM PROJECT</span><span>FRONTEND DEVELOPMENT</span></div>
              <h2>Gym Membership<br /><em>Management System</em></h2>
              <p className="project-description">Collaborated with a team of frontend developers to build the client-side interface for a gym management application. Contributed to the shared codebase and overall user interface development.</p>
              <div className="project-tags">
                {['React', 'TypeScript', 'Vite', 'Material UI', 'React Query', 'Axios'].map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-actions">
                <a className="button button-primary" href="https://github.com/tycoontee/gym-management-client-react-main" target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16} /></a>
                <span className="project-role">MY ROLE · FRONTEND TEAM CONTRIBUTOR</span>
              </div>
            </div>
          </article>
        </main>
      ) : (
        <main>
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
              <p className="hero-kicker">PORTFOLIO / 2026</p>
              <h1>Building for<br /><em>the digital</em> <span className="hero-world">world</span><span className="accent-dot">.</span></h1>
              <p className="hero-intro">
                I’m <strong>Peculiar Ogungbade</strong> — a frontend developer and creative problem-solver blending code, design and visual storytelling.
              </p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={openWork}>Explore my work <ArrowDownRight size={17} /></button>
                <a className="button button-outline" href="/Peculiar_Ogungbade_Entry_Level_CV.pdf" download>Download CV <Download size={16} /></a>
                <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Abstract geometric artwork">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-core"><span>PO</span><small>DESIGN × CODE</small></div>
              <div className="art-index">FIG. 01 — CREATIVE SYSTEMS</div>
              <div className="art-coordinate">07° 23' N<br />03° 55' E</div>
              <Sparkles className="art-spark" size={25} />
            </div>
            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 05</span></div>
          </section>

          <section className="about section-wrap section-block reveal" id="about">
            <div className="section-label"><span>01</span> ABOUT</div>
            <div className="about-grid">
              <h2>Curiosity-led.<br /><em>Detail-driven.</em></h2>
              <div className="about-text">
                <p className="lead">I enjoy making digital experiences that look considered, feel intuitive and work beautifully.</p>
                <p>I’m a Computer Science student at Lead City University with interests across frontend development, website creation, UI/UX design and video editing. I like moving between the logic of code and the creativity of visual design.</p>
                <p>My approach is simple: keep learning, pay attention to the details, and build things that solve real problems.</p>
                <div className="about-meta">
                  <div><span>BASED IN</span><strong>Ibadan, Nigeria</strong></div>
                  <div><span>FOCUS</span><strong>Code + Creativity</strong></div>
                  <div><span>EDUCATION</span><strong>B.Sc. Computer and Information Science</strong><small>2024–2028 · Lead City University</small></div>
                </div>
              </div>
            </div>
          </section>

          <section className="skills-section section-block reveal" id="skills">
            <div className="section-wrap">
              <div className="section-label"><span>02</span> TOOLKIT</div>
              <div className="section-heading-row">
                <h2>Skills &amp; <em>tools.</em></h2>
                <p>A growing toolkit for turning ideas into digital experiences.</p>
              </div>
              <div className="skill-layout reveal">
                <div className="skill-feature">
                  <Braces size={31} /><span>01 / TECHNICAL</span>
                  <h3>Code with<br />purpose.</h3>
                  <p>Building the structure, interactions and data foundations behind the experience.</p>
                </div>
                <div className="skill-list">
                  {skills.map(([name, group]) => (
                    <div className="skill-row" key={name}>
                      <span className="skill-name">{name}</span><span className="skill-group">{group}</span><span className="skill-level">CORE SKILL</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="technology-stack reveal">
                <div className="technology-heading"><span>TECHNOLOGY STACK</span><p>Tools I use and continue to develop with.</p></div>
                <p className="technology-tags">
                  {['HTML5', 'CSS3', 'JavaScript', 'Python', 'MySQL', 'React', 'TypeScript', 'Vite'].join(' · ')}
                </p>
              </div>
            </div>
          </section>

          <section className="section-wrap section-block reveal" id="services">
            <div className="section-label"><span>03</span> WHAT I DO</div>
            <div className="section-heading-row">
              <h2>Creative thinking.<br /><em>Practical execution.</em></h2>
              <p>Different disciplines, one goal: make the end result work for people.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return <article className="service-card reveal" key={service.title}>
                  <div className="service-top"><span>0{index + 1}</span><Icon size={23} /></div>
                  <h3>{service.title}</h3><p>{service.text}</p><ArrowUpRight className="service-arrow" size={18} />
                </article>;
              })}
            </div>
          </section>

          <section className="contact-section section-wrap section-block reveal" id="contact">
            <div className="section-label"><span>05</span> CONTACT</div>
            <div className="contact-content">
              <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
              <h2>Let’s make<br /><em>something matter.</em></h2>
              <p className="contact-copy">Open to learning opportunities, collaborations, internships and interesting projects.</p>
              <div className="contact-choices">
                <a className="button button-primary contact-button" href="https://wa.me/2348155723437" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={17} /></a>
                <a className="button button-outline contact-button" href="mailto:peculiarogungbade03@gmail.com"><Mail size={17} /> Gmail <ArrowUpRight size={17} /></a>
              </div>
            </div>
            <div className="contact-bottom">
              <span>PECULIAR OGUNGBADE</span><span>IBADAN, NIGERIA</span>
              <a href="https://wa.me/2348155723437" target="_blank" rel="noreferrer"><MessageCircle size={15} /> WHATSAPP</a>
              <a href="mailto:peculiarogungbade03@gmail.com"><Mail size={15} /> GMAIL</a>
            </div>
          </section>
        </main>
      )}

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home" onClick={goHome}>PO<span>.</span></a>
        <span>Designed with curiosity. Built with code.</span><span>© 2026</span>
      </footer>
    </div>
  );
}

export default App;