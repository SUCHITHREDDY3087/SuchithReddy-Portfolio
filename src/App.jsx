import React from "react";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X, Sparkles, Send, ExternalLink } from "lucide-react";
import "./App.css";

const projects = [
  { number: "01", title: "E-Commerce Business Intelligence", type: "DATA / STRATEGY", description: "An end-to-end analytics system uncovering sales performance, customer segments, and high-leverage growth opportunities.", stack: "Python · Pandas · SQL · MySQL", link: "https://github.com/SUCHITHREDDY3087/Ecommerce-Business-Intelligence", tone: "violet" },
  { number: "02", title: "NovaMart", type: "SYSTEMS / DEVOPS", description: "A containerized three-tier commerce experience, built as a clean conversation between frontend, backend, and database.", stack: "Docker · Flask · MySQL · Nginx", link: "https://github.com/SUCHITHREDDY3087/novamart-devops", tone: "cyan" },
  { number: "03", title: "House Price Prediction", type: "MACHINE LEARNING", description: "A regression model that turns exploratory data into confident, explainable property price predictions.", stack: "Python · Scikit-learn · Seaborn", link: "https://github.com/SUCHITHREDDY3087/HousePricePrediction", tone: "rose" },
  { number: "04", title: "Netflix Recommendation System", type: "AI / PERSONALIZATION", description: "Collaborative filtering with SVD that transforms a large-scale ratings dataset into personal Top-N recommendations.", stack: "Python · SVD · SciPy · Jupyter", link: "https://github.com/SUCHITHREDDY3087/Netflix-project", tone: "amber" },
];

const skills = [["Python", 85], ["Data Analytics", 85], ["SQL", 80], ["Prompt Engineering", 80], ["Machine Learning", 75], ["Generative AI", 75], ["LLMs + RAG", 70], ["Power BI", 80]];
const reveal = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, .36, 1] } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -220]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const jump = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const submit = (event) => { event.preventDefault(); setSent(true); window.location.href = `mailto:suchithreddy191@gmail.com?subject=Let's build something together&body=${encodeURIComponent(event.target.message.value)}`; };

  return <div className="site-shell">
    <div className="noise" aria-hidden="true" />
    <motion.div className="ambient-orb orb-one" style={{ y: orbY }} aria-hidden="true" />
    <motion.div className="ambient-orb orb-two" style={{ y: orbY }} aria-hidden="true" />
    <header className="nav-wrap">
      <nav className="nav" aria-label="Primary navigation">
        <button className="brand" onClick={() => jump("top")} data-testid="brand-home-button"><span className="brand-mark">S<span>R</span></span><span className="brand-name">SUCHITH<span>/</span>REDDY</span></button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {[['about', 'About'], ['work', 'Work'], ['skills', 'Skills'], ['contact', 'Contact']].map(([id, label]) => <button key={id} onClick={() => jump(id)} data-testid={`nav-${id}-button`}>{label}</button>)}
          <a href="mailto:suchithreddy191@gmail.com" className="nav-cta" data-testid="nav-email-link">Let's talk <ArrowUpRight size={15} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" data-testid="mobile-menu-button">{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>

    <main id="top">
      <section className="hero section-pad">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial="hidden" animate="visible" variants={reveal}><span className="pulse-dot" /> Available for thoughtful collaborations <span className="mono">/ 2025—26</span></motion.div>
          <h1 className="hero-title"><span className="line-mask"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: .25, duration: .9, ease: [.22, 1, .36, 1] }}>Curious mind.</motion.span></span><span className="line-mask"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: .38, duration: .9, ease: [.22, 1, .36, 1] }}>Built for <em>what's next.</em></motion.span></span></h1>
          <motion.p className="hero-intro" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .65 }}>I’m Suchith — a computer science student exploring the electric space between <strong>AI, data, and the web.</strong></motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .82 }}><button className="button button-primary" onClick={() => jump("work")} data-testid="hero-work-button">Explore the work <ArrowUpRight size={17} /></button><button className="text-link" onClick={() => jump("contact")} data-testid="hero-contact-button">Start a conversation <span>↗</span></button></motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .5, duration: 1.2 }} aria-label="Abstract neon orbit artwork">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="core"><span>SR</span></div><div className="art-label label-top">AI / DATA / WEB</div><div className="art-label label-bottom">17° 26' 52" N<br /><span>HYDERABAD, IN</span></div>
        </motion.div>
        <div className="hero-scroll"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <div className="marquee" aria-label="Areas of interest"><div className="marquee-track">ARTIFICIAL INTELLIGENCE <i>✦</i> DATA STORIES <i>✦</i> HUMAN-CENTERED WEB <i>✦</i> ARTIFICIAL INTELLIGENCE <i>✦</i> DATA STORIES <i>✦</i> HUMAN-CENTERED WEB <i>✦</i></div></div>

      <section className="about section-pad" id="about"><motion.div className="section-kicker" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><span>01</span> About the builder</motion.div><div className="about-grid"><motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>Turning curiosity<br /><span>into <em>capability.</em></span></motion.h2><motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}><p className="lead">I’m a third-year Computer Science Engineering student who likes to learn by making the invisible useful.</p><p>My world lives at the intersection of Artificial Intelligence, Data Science, and modern web technologies. I experiment with ideas, translate them into practical systems, and keep improving the details until they feel clear.</p><p>My approach is simple: stay curious, think creatively, build in public, and never stop improving.</p><div className="location"><MapPin size={16} /> Hyderabad, Telangana, India <span className="availability"><span /> Open to opportunities</span></div></motion.div></div></section>

      <section className="skills section-pad" id="skills"><div className="section-kicker"><span>02</span> The toolkit</div><div className="skills-head"><h2>Tools for <em>thinking</em><br />in systems.</h2><p>From a clean Python notebook to a production-ready interface, I’m always looking for the next useful connection.</p></div><div className="skills-grid">{skills.map(([name, value], i) => <motion.div className="skill-row" key={name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * .06 }}><div className="skill-meta"><span>{name}</span><span className="mono">{String(value).padStart(2, '0')}%</span></div><div className="skill-track"><motion.div className="skill-fill" initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ delay: .2 + i * .06, duration: 1, ease: "easeOut" }} /></div></motion.div>)}</div></section>

      <section className="work section-pad" id="work"><div className="section-kicker"><span>03</span> Selected experiments</div><div className="work-head"><h2>Proof of <em>practice.</em></h2><p>Small, purposeful systems built to answer real questions with data, code, and a little imagination.</p></div><div className="projects-grid">{projects.map((project, i) => <motion.a className={`project-card ${project.tone}`} href={project.link} target="_blank" rel="noreferrer" key={project.title} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={reveal} transition={{ delay: i * .08 }} data-testid={`project-${i + 1}-card`}><div className="project-top"><span className="project-number">{project.number}</span><ExternalLink size={18} /></div><div className="project-art"><div className="art-grid" /><div className="project-glyph">{i === 0 ? "◒" : i === 1 ? "⌘" : i === 2 ? "⌁" : "◎"}</div></div><div className="project-info"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-stack">{project.stack}</span></div></motion.a>)}</div></section>

      <section className="contact section-pad" id="contact"><div className="contact-card"><div className="contact-orbit" /><div className="section-kicker"><span>04</span> Open channel</div><h2>Have an idea<br />worth <em>building?</em></h2><p>Have an interesting idea or exciting opportunity? Let’s connect and build something meaningful together.</p><form onSubmit={submit} className="contact-form"><label htmlFor="message">Write a quick note</label><div className="form-row"><input id="message" name="message" required placeholder="I'm reaching out because…" data-testid="contact-message-input" /><button className="button button-primary" type="submit" data-testid="contact-submit-button">Send note <Send size={16} /></button></div>{sent && <span className="sent-message" data-testid="contact-success-message">Opening your email composer — see you there.</span>}</form><div className="contact-footer"><a className="email-link" href="mailto:suchithreddy191@gmail.com" data-testid="contact-email-link"><Mail size={17} /> suchithreddy191@gmail.com</a><span className="socials"><a href="https://linkedin.com/in/suchith-reddy-8b0989369" target="_blank" rel="noreferrer" data-testid="linkedin-link"><Linkedin size={18} /></a><a href="https://github.com/SUCHITHREDDY3087" target="_blank" rel="noreferrer" data-testid="github-link"><Github size={18} /></a></span></div></div></section>
    </main>
    <footer className="footer"><span>© 2025 Suchith Reddy</span><span className="footer-mark"><Sparkles size={14} /> Built with curiosity</span><button onClick={() => jump("top")} data-testid="back-to-top-button">Back to top ↑</button></footer>
  </div>;
}

export default App;
