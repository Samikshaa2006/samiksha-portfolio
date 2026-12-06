import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown,
  ArrowUp,
  Award,
  BarChart3,
  Bug,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  Code2,
  Camera,
  BriefcaseBusiness,
  Mail,
  MapPin,
  Menu,
  Palette,
  Sparkles,
  X,
} from 'lucide-react'
import './styles.css'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Interests', 'interests'],
  ['Internships', 'internships'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

const interests = [
  {
    number: '01',
    title: 'UI/UX Design',
    icon: Palette,
    copy: 'Turning ideas into clear, thoughtful interfaces through user-centered design principles.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'UX Principles'],
  },
  {
    number: '02',
    title: 'Software Testing',
    icon: Bug,
    copy: 'Reviewing application workflows carefully to find issues and improve the experience.',
    tags: ['Bug Reporting', 'Workflow Review', 'Attention to Detail'],
  },
  {
    number: '03',
    title: 'Data Analysis',
    icon: BarChart3,
    copy: 'Exploring data and communicating patterns through visualization and analytical thinking.',
    tags: ['Python', 'Data Visualization', 'Machine Learning Basics'],
  },
]

const internships = [
  {
    number: '01',
    role: 'Digital Marketing Intern',
    company: 'Rajagiri Information Systems',
    location: 'Madurai',
    duration: '15 Days',
    accent: 'lavender',
    points: [
      'Performed software testing and reported bugs.',
      'Reviewed patient and doctor application workflows.',
      'Researched healthcare data, clinics and hospitals.',
      'Created Canva posters and SEO-based digital content.',
    ],
  },
  {
    number: '02',
    role: 'UI/UX Design Intern',
    company: 'Ozie Technology Pvt. Ltd.',
    location: 'Madurai',
    duration: '15 Days',
    accent: 'pink',
    points: [
      'Designed a UI/UX concept for the COZYCREW application using Figma.',
      'Gained practical exposure to wireframing and prototyping.',
      'Applied UX principles in a collaborative design workflow.',
    ],
  },
  {
    number: '03',
    role: 'Product Marketing Intern',
    company: 'S.V.S Foods',
    location: 'Madurai',
    duration: '15 Days',
    accent: 'gold',
    award: 'Internship Prize Winner',
    points: [
      'Created an advertisement for an S.V.S Foods product.',
      'Researched competitors and market trends.',
      'Prepared product-focused marketing materials, website copy and emails.',
    ],
  },
]

const skillGroups = [
  {
    title: 'Software Testing',
    items: ['Software Testing', 'Bug Reporting', 'Application Workflow Review'],
  },
  {
    title: 'UI/UX & Design',
    items: ['UI/UX Design', 'Figma', 'Wireframing', 'Prototyping', 'UX Principles', 'Canva', 'Web Design'],
  },
  {
    title: 'Programming',
    items: ['Python', 'HTML', 'Flask'],
  },
  {
    title: 'Data & Technology',
    items: ['Database Fundamentals', 'Data Visualization', 'Machine Learning Basics'],
  },
  {
    title: 'Professional Skills',
    items: ['Communication', 'Teamwork', 'Adaptability', 'Problem-Solving'],
  },
]

const certifications = [
  'ChatGPT for Everyone',
  'Python',
  'Introduction to Data Engineering and Big Data',
  'Additional Courses through Infosys Springboard',
]

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </Reveal>
  )
}

function HeroSculpture() {
  return (
    <motion.div
      className="sculpture-wrap"
      initial={{ opacity: 0, scale: 0.88, rotateY: -12 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="orbital orbital-one" />
      <div className="orbital orbital-two" />
      <div className="sculpture">
        <div className="sculpture-core" />
        <div className="sculpture-ring ring-one" />
        <div className="sculpture-ring ring-two" />
        <div className="sculpture-ring ring-three" />
        <span className="sculpture-node node-one" />
        <span className="sculpture-node node-two" />
        <span className="sculpture-node node-three" />
      </div>
      <div className="sculpture-label">
        <Sparkles size={14} />
        <span>Curiosity / Craft / Clarity</span>
      </div>
    </motion.div>
  )
}

function InterestCard({ item, index }) {
  const Icon = item.icon

  function handleMove(event) {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty('--rotate-x', `${y * -7}deg`)
    event.currentTarget.style.setProperty('--rotate-y', `${x * 7}deg`)
  }

  function handleLeave(event) {
    event.currentTarget.style.setProperty('--rotate-x', '0deg')
    event.currentTarget.style.setProperty('--rotate-y', '0deg')
  }

  return (
    <motion.article
      className="interest-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="card-grid" />
      <span className="card-number">{item.number}</span>
      <div className="interest-icon"><Icon size={22} /></div>
      <div className="interest-preview" aria-hidden="true">
        {index === 0 && <><span /><span /><span /><i /></>}
        {index === 1 && <><b><CheckCircle2 /></b><b><Bug /></b><b><Eye /></b></>}
        {index === 2 && <><i /><i /><i /><i /></>}
      </div>
      <h3>{item.title}</h3>
      <p>{item.copy}</p>
      <div className="tag-list">
        {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </motion.article>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1200)
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    sections.forEach((section) => observer.observe(section))

    const cursor = document.querySelector('.cursor-dot')
    const handleMove = (event) => {
      if (cursor) {
        cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      }
    }
    window.addEventListener('pointermove', handleMove)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('pointermove', handleMove)
    }
  }, [])

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="cursor-dot" aria-hidden="true" />

      {loading && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.85, duration: 0.4 }}
          onAnimationComplete={() => document.querySelector('.loader')?.remove()}
        >
          <span>S</span>
          <p>Curating experience</p>
        </motion.div>
      )}

      <header className="navbar">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to home">
          SAMIKSHA <span>S</span>
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <button
              key={id}
              className={activeSection === id ? 'active' : ''}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <a className="nav-contact" href="mailto:samikshasenthilkumarr@gmail.com">
          <span>Let's talk</span><ChevronRight size={16} />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-noise" />
          <div className="hero-copy">
            <motion.div
              className="hero-kicker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span /> Creative Technology Enthusiast
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              Designing <em>Experiences.</em>
              <br />Testing Possibilities.
              <br />Discovering <em>Insights.</em>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58 }}
            >
              A creative technology enthusiast passionate about UI/UX design, software quality and data-driven thinking. I enjoy transforming ideas into meaningful digital experiences.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72 }}
            >
              <button className="button button-primary" onClick={() => scrollTo('projects')}>
                Explore My Work <ArrowDown size={16} />
              </button>
              <a className="button button-ghost" href="mailto:samikshasenthilkumarr@gmail.com">
                Let's Connect
              </a>
              <a className="resume-link" href="/Samiksha-S-Resume.txt" download>
                <Download size={15} /> Download Resume
              </a>
            </motion.div>
          </div>
          <HeroSculpture />
          <button className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to about">
            <span>Scroll to explore</span><i />
          </button>
        </section>

        <section className="about-section section" id="about">
          <div className="about-layout">
            <Reveal className="about-portrait">
              <div className="portrait-frame">
                <img src="/samiksha-portrait.png" alt="Samiksha S" />
                <span className="portrait-caption">Based in Madurai, India</span>
              </div>
            </Reveal>
            <Reveal className="about-copy" delay={0.08}>
              <span className="eyebrow">01 / About Me</span>
              <h2>Curious by nature.<br /><em>Intentional by practice.</em></h2>
              <p>I am a female computer science student with internship exposure across software testing, UI/UX design and product marketing.</p>
              <p>My interests connect creative thinking, analytical exploration and practical technology. I have worked with Python, HTML and Flask, and I am especially interested in interfaces that are useful, clear and thoughtfully designed.</p>
              <blockquote>“I believe great technology is not just about functionality. It is about creating experiences that are useful, thoughtful and meaningful.”</blockquote>
            </Reveal>
          </div>
        </section>

        <section className="interests-section section" id="interests">
          <SectionHeading eyebrow="02 / Professional Focus" title="Three disciplines. One point of view." copy="A multidisciplinary practice shaped by empathy, precision and curiosity." />
          <div className="interest-grid">
            {interests.map((item, index) => <InterestCard key={item.title} item={item} index={index} />)}
          </div>
        </section>

        <section className="internships-section section" id="internships">
          <SectionHeading eyebrow="03 / Internship Journey" title="Learning through real experiences." copy="Three 15-day internships, each offering a distinct view of creative and technical work." />
          <div className="timeline">
            {internships.map((item, index) => (
              <motion.article
                className={`timeline-card ${item.accent}`}
                key={item.role}
                initial={{ opacity: 0, x: index % 2 ? 36 : -36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, delay: index * 0.08 }}
              >
                <div className="timeline-marker"><span>{item.number}</span></div>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span>{item.duration}</span>
                    <span>{item.location}</span>
                  </div>
                  {item.award && <div className="award-badge"><Award size={16} /> {item.award}</div>}
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <ul>
                    {item.points.map((point) => <li key={point}><CheckCircle2 size={14} /> <span>{point}</span></li>)}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="project-section section" id="projects">
          <div className="project-layout">
            <Reveal className="project-copy">
              <span className="eyebrow">04 / Featured Project</span>
              <h2>AI-Powered Digital<br /><em>Accessibility Platform</em></h2>
              <p className="project-summary">A real-time meeting communication concept that converts speech into live captions and recognizes sign language through a camera, supporting inclusive communication between hearing and hearing-impaired participants.</p>
              <div className="project-detail-grid">
                <div><span>Challenge</span><p>Communication barriers in real-time meetings.</p></div>
                <div><span>Concept</span><p>Combine speech-to-text and camera-based sign recognition.</p></div>
              </div>
              <div className="project-tech">
                {['Speech-to-Text', 'Live Captions', 'Sign Language Recognition', 'Camera Recognition', 'AI Accessibility'].map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </Reveal>

            <Reveal className="project-visual" delay={0.12}>
              <div className="mockup-window">
                <div className="mockup-bar"><i /><i /><i /><span>Inclusive Meeting / Live</span></div>
                <div className="meeting-grid">
                  <div className="speaker-view">
                    <div className="avatar-orb">S</div>
                    <span className="live-label">LIVE</span>
                    <div className="caption-box">“Let every idea be understood.”</div>
                  </div>
                  <aside>
                    <span className="aside-label">CAPTION STREAM</span>
                    <div className="caption-line"><i /><p>Hello, welcome to the meeting.</p></div>
                    <div className="caption-line"><i /><p>I am sharing an update.</p></div>
                    <div className="sign-panel">
                      <div className="signal-rings"><span /><span /><span /></div>
                      <b>Sign detected</b>
                      <small>Camera recognition active</small>
                    </div>
                  </aside>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="skills-section section" id="skills">
          <SectionHeading eyebrow="05 / Skills & Technologies" title="A practical creative toolkit." />
          <div className="skills-layout">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-panel"
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.07 }}
              >
                <span>0{index + 1}</span>
                <h3>{group.title}</h3>
                <div>
                  {group.items.map((item) => <p key={item}><CheckCircle2 size={13} /> {item}</p>)}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="education-section section" id="education">
          <div className="education-layout">
            <Reveal>
              <span className="eyebrow">06 / Education</span>
              <h2>Building a foundation<br /><em>in computer science.</em></h2>
            </Reveal>
            <Reveal className="education-card" delay={0.1}>
              <div className="education-year">3rd YEAR</div>
              <div>
                <p className="degree">B.Sc. Computer Science & Analytics</p>
                <p className="institution">Manikam Ramasamy College of Arts and Science (MRCAS)</p>
                <p className="location"><MapPin size={14} /> Madurai, India</p>
              </div>
              <div className="cgpa"><strong>7.9</strong><span>/10 CGPA</span></div>
            </Reveal>
          </div>
        </section>

        <section className="certifications-section section" id="certifications">
          <SectionHeading eyebrow="07 / Certifications" title="Continually expanding my lens." />
          <div className="certificate-grid">
            {certifications.map((certificate, index) => (
              <motion.article
                className="certificate-card"
                key={certificate}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className="certificate-seal"><Award size={22} /></div>
                <span>GUVI / INFOSYS SPRINGBOARD</span>
                <h3>{certificate}</h3>
                <div className="certificate-line" />
              </motion.article>
            ))}
          </div>
        </section>

        <section className="achievements-section section" id="achievements">
          <SectionHeading eyebrow="08 / Achievements & Activities" title="Moments beyond the classroom." />
          <div className="achievement-list">
            <article><span>01</span><h3>Inter-college Hackathons</h3><p>Participated and developed technology solution concepts.</p></article>
            <article><span>02</span><h3>Google Developer Workshops</h3><p>Participated in technical workshops and developer events.</p></article>
            <article className="achievement-award"><span>03</span><div><Award size={22} /><h3>Internship Prize</h3></div><p>An advertisement created for S.V.S Foods won an internship prize.</p></article>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <Reveal className="contact-card">
            <div className="contact-orb" />
            <span className="eyebrow">09 / Start a conversation</span>
            <h2>Have an Idea?<br /><em>Let's Create Something Meaningful.</em></h2>
            <p>I am open to opportunities, collaborations and conversations around design, testing and data.</p>
            <a className="button button-primary" href="mailto:samikshasenthilkumarr@gmail.com">
              <Mail size={16} /> Email Me
            </a>
            <div className="contact-meta">
              <a href="mailto:samikshasenthilkumarr@gmail.com"><Mail size={15} /> samikshasenthilkumarr@gmail.com</a>
              <span><MapPin size={15} /> Madurai, India</span>
            </div>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn placeholder"><BriefcaseBusiness size={18} /><span>LinkedIn</span></a>
              <a href="#" aria-label="GitHub placeholder"><Code2 size={18} /><span>GitHub</span></a>
              <a href="#" aria-label="Instagram placeholder"><Camera size={18} /><span>Instagram</span></a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>
        <button className="footer-brand" onClick={() => scrollTo('home')}>SAMIKSHA S</button>
        <p>Designed with curiosity. Built with creativity.</p>
        <div className="footer-links">
          {navItems.slice(0, 6).map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </div>
        <div className="footer-bottom">
          <span>Copyright 2026 Samiksha S.</span>
          <button onClick={() => scrollTo('home')}><ArrowUp size={14} /> Back to top</button>
        </div>
      </footer>
    </>
  )
}

export default App
