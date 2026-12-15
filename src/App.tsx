import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowUpRight,
  Braces,
  Cloud,
  CodeXml,
  Container,
  Database,
  GitBranch,
  LayoutTemplate,
  Menu,
  Network,
  Palette,
  Server,
  Smartphone,
  Wrench,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.699-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.031 1.532 1.031.892 1.529 2.341 1.087 2.91.831.091-.646.349-1.087.635-1.337-2.221-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.563 9.563 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.338 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.02 10.02 0 0 0 22 12c0-5.523-4.477-10-10-10Z" fill="currentColor" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 8.25H3.25V21H6.5V8.25ZM6.75 5.25A1.75 1.75 0 1 0 3.25 5.25a1.75 1.75 0 0 0 3.5 0ZM21 13.8c0-3.84-2.05-5.55-4.79-5.55-2.21 0-3.2 1.22-3.75 2.07V8.25H9.21V21h3.25v-6.32c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H20.5v-7.2h.5Z" fill="currentColor" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
    </svg>
  )
}

const navItems = [
  ['Home', 'home'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Services', 'services'],
  ['Contact', 'contact'],
] as const

interface SkillItem {
  name: string
  icon: LucideIcon
  description: string
}

const skillCategories: { label: string; items: SkillItem[] }[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'HTML5', icon: CodeXml, description: 'Semantic structure for accessible, well-structured interfaces.' },
      { name: 'CSS3', icon: Palette, description: 'Responsive layout, typography and visual styling.' },
      { name: 'JavaScript', icon: Braces, description: 'Dynamic behavior and modern web application logic.' },
      { name: 'TypeScript', icon: Braces, description: 'Type-safe, scalable component and application code.' },
      { name: 'Tailwind CSS', icon: Smartphone, description: 'Utility-driven styling for consistent interfaces.' },
      { name: 'shadcn/ui', icon: Wrench, description: 'Accessible, composable interface components.' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: Server, description: 'Server-side JavaScript and application services.' },
      { name: 'PHP', icon: CodeXml, description: 'Server-side web application development.' },
      { name: 'Python', icon: Braces, description: 'Backend services, automation and data processing.' },
      { name: 'REST APIs', icon: Network, description: 'Clear, maintainable client-server communication.' },
    ],
  },
  {
    label: 'Frameworks',
    items: [
      { name: 'React', icon: LayoutTemplate, description: 'Reusable component architecture and application state.' },
      { name: 'Next.js', icon: Network, description: 'Production-ready React applications and routing.' },
      { name: 'Laravel', icon: Wrench, description: 'Structured PHP applications and web APIs.' },
      { name: 'Django', icon: Network, description: 'Reliable Python applications and rapid development.' },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'MySQL', icon: Database, description: 'Relational data storage and SQL querying.' },
      { name: 'Supabase', icon: Cloud, description: 'Managed database, authentication and APIs.' },
      { name: 'SQL', icon: Database, description: 'Structured data modeling and reporting.' },
    ],
  },
  {
    label: 'Tools & Design',
    items: [
      { name: 'Git', icon: GitBranch, description: 'Version control and collaborative source management.' },
      { name: 'GitHub', icon: GitBranch, description: 'Repositories, reviews and project collaboration.' },
      { name: 'Docker', icon: Container, description: 'Portable application packaging and deployment.' },
      { name: 'Figma', icon: Palette, description: 'Interface design and interactive prototyping.' },
      { name: 'Vercel', icon: Cloud, description: 'Frontend deployment and hosting workflows.' },
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'Retail Sales Intelligence',
    category: 'Business Analytics',
    description: 'Explores retail sales trends and business performance with Python and Streamlit.',
    stack: ['Python', 'Streamlit'],
    visual: 'bars',
  },
  {
    number: '02',
    title: 'Financial Transaction & Fraud Analytics',
    description: 'Explores transaction patterns and fraud analytics using Python and Pandas.',
    stack: ['Python', 'Pandas', 'Visualization'],
    visual: 'map',
  },
  {
    number: '03',
    title: 'HR Analytics',
    category: 'Predictive Analytics',
    description: 'Uses Python and machine learning to explore workforce trends and HR metrics.',
    stack: ['Python', 'Machine Learning'],
    visual: 'portrait',
  },
  {
    number: '04',
    title: 'SkillPath',
    category: 'Learning Platform',
    description: 'A learning platform project developed with PHP, Laravel, and MySQL.',
    stack: ['PHP', 'Laravel', 'MySQL'],
    visual: 'grid',
  },
]

const designConcepts = [
  {
    title: 'Analytics Dashboard',
    type: 'Desktop UI',
    description: 'A demo concept for presenting key metrics and trends at a glance.',
    variant: 'dashboard',
  },
  {
    title: 'Learning App',
    type: 'Mobile UI',
    description: 'A demo concept for browsing courses and tracking learning progress.',
    variant: 'learning',
  },
  {
    title: 'Studio Storefront',
    type: 'Web UI',
    description: 'A demo concept for a product landing page and catalog.',
    variant: 'storefront',
  },
]

const services = [
  ['01', 'Full-stack development'],
  ['02', 'Frontend engineering'],
  ['03', 'Backend & APIs'],
  ['04', 'UI/UX design'],
  ['05', 'Data analytics'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-shell', { y: -24, opacity: 0, duration: 0.8, ease: 'power3.out' })
      gsap.from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.09, delay: 0.35, ease: 'power4.out' })
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.from('.hero-role', { y: 14, opacity: 0, duration: 0.7, delay: 0.9, ease: 'power3.out' })
      }
      gsap.from('.hero-actions', { y: 18, opacity: 0, duration: 0.7, delay: 1 })

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('.project-image').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 1,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        })
      })
    }, root)

    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    const observers = navItems.map(([, id]) => {
      const section = document.getElementById(id)
      if (!section) return null
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActiveSection(id),
        { rootMargin: '-35% 0px -55% 0px' },
      )
      observer.observe(section)
      return observer
    })

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', onScroll)
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const data = new FormData(form)
    const email = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || ''
    if (!email) {
      setFormStatus('Email delivery is not configured yet. Please use the email link beside this form.')
      return
    }
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setFormStatus('Your email application should open with this message.')
  }

  return (
    <div ref={root}>
      <header className={`nav-shell ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#home" aria-label="Rohan Chaudhary, home">ROHAN<span>.</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-button" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={22} />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <button type="button" aria-label="Close menu" onClick={closeMenu}><X /></button>
        <nav aria-label="Mobile navigation">
          {navItems.map(([label, id], index) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}><span>0{index + 1}</span>{label}</a>
          ))}
          <a className="mobile-menu-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16} /></a>
        </nav>
      </div>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-main">
              <h1 aria-label="Rohan Chaudhary, Full-Stack Developer">
                <span className="line-mask"><span className="hero-line">Rohan</span></span>
                <span className="line-mask"><span className="hero-line">Chaudhary<em>.</em></span></span>
                <span className="hero-role">Full-Stack Developer</span>
              </h1>
              <div className="hero-bottom">
                <p className="hero-description">I build responsive web applications and data-driven experiences across the frontend, backend, and database layers.</p>
                <div className="hero-actions">
                  <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="technologies section" id="skills">
          <div className="technology-heading reveal">
            <h2>Technologies</h2>
          </div>
          <div className="technology-grid">
            {skillCategories.map((category) => (
              <article className="technology-card reveal" key={category.label}>
                <header className="technology-card-header">
                  <h3>{category.label}</h3>
                </header>
                <ul>
                  {category.items.map((skill) => {
                    const Icon = skill.icon
                    return (
                      <li className="reveal" key={skill.name}>
                        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                        <span>{skill.name}</span>
                      </li>
                    )
                  })}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="projects-heading reveal">
            <h2>Projects</h2>
          </div>
          <div className="stacking-project-list">
            {projects.map((project, index) => (
              <article className={`stacking-project reveal stacking-project-${index + 1}`} key={project.title}>
                <div className="stacking-project-copy">
                  {project.category && <span>{project.category}</span>}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div>{project.stack.map((item) => <b key={item}>{item}</b>)}</div>
                </div>
                <div className={`stacking-project-preview preview-${project.visual}`}>
                  {project.visual === 'bars' && <div className="mini-bars">{[42, 68, 52, 84, 72, 96].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>}
                  {project.visual === 'map' && <div className="mini-ledger">{[1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div>}
                  {project.visual === 'portrait' && <div className="mini-ring"><strong>18%</strong></div>}
                  {project.visual === 'grid' && <div className="mini-courses">{[1, 2, 3, 4].map((n) => <i key={n} />)}</div>}
                </div>
              </article>
            ))}
          </div>
          <div className="design-showcase">
            <div className="design-heading reveal">
              <div className="section-label">Figma showcase</div>
              <h2>Design concepts.</h2>
              <p>These are demo UI concepts, not linked Figma files. Replace them with your own screens and prototype links when ready.</p>
            </div>
            <div className="stacking-project-list design-grid">
              {designConcepts.map((concept, index) => (
                <article className={`stacking-project reveal stacking-project-${index + 1} design-project`} key={concept.title}>
                  <div className="stacking-project-copy design-card-copy">
                    <span>{concept.type} · Demo concept</span>
                    <h3>{concept.title}</h3>
                    <p>{concept.description}</p>
                  </div>
                  <div className={`stacking-project-preview design-preview design-preview-${concept.variant}`} aria-hidden="true">
                    {concept.variant === 'dashboard' && (
                      <div className="design-demo-window">
                        <div className="design-browser-bar"><i /><i /><i /><span>dashboard</span></div>
                        <div className="design-dashboard">
                          <aside><i /><i /><i /><i /></aside>
                          <div className="design-dashboard-content">
                            <b>Overview</b>
                            <div className="design-metrics"><i /><i /><i /></div>
                            <div className="design-chart">{[34, 58, 44, 75, 52, 86, 66, 94].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
                          </div>
                        </div>
                      </div>
                    )}
                    {concept.variant === 'learning' && (
                      <div className="design-phone">
                        <div className="design-phone-status">9:41 <span>•••</span></div>
                        <b>Good morning,<br />Alex</b>
                        <div className="design-progress">
                          <span>Weekly goal</span>
                          <strong>4 of 5 days</strong>
                          <i><em /></i>
                        </div>
                        <small>Continue learning</small>
                        <div className="design-course"><i /><span><b>Product design</b><small>Lesson 04 · 12 min</small></span></div>
                        <div className="design-course"><i /><span><b>Design systems</b><small>Lesson 02 · 8 min</small></span></div>
                      </div>
                    )}
                    {concept.variant === 'storefront' && (
                      <div className="design-storefront">
                        <nav><b>FORME</b><span>SHOP&nbsp;&nbsp; ABOUT&nbsp;&nbsp; BAG (0)</span></nav>
                        <div className="design-storefront-content">
                          <div><small>SPRING COLLECTION</small><b>Objects<br />for living.</b><span>Explore the collection</span></div>
                          <i />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-label reveal">Services</div>
          <h2 className="reveal">What I can help you build.</h2>
          <div className="service-list reveal">
            {services.map(([number, title]) => (
              <div className="service-row" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <ArrowUpRight size={22} />
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label reveal">Contact</div>
          <div className="contact-grid">
            <div className="contact-main reveal">
              <h2>Have an idea?<br /><em>Let's build it.</em></h2>
              <p>Use the form to share a few details about your project or question.</p>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <label>
                <span>Name</span>
                <input name="name" type="text" required placeholder="Your name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" required placeholder="you@company.com" />
              </label>
              <label>
                <span>Subject</span>
                <input name="subject" type="text" required placeholder="Project inquiry" />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" required rows={4} placeholder="Tell me about the project" />
              </label>
              <button type="submit">Send message <ArrowUpRight size={18} /></button>
              <p className="form-status" aria-live="polite">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-intro">
            <a className="brand footer-brand" href="#home">ROHAN<span>.</span></a>
            <p>Full-stack developer &amp; data analyst.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <span>Navigation</span>
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="footer-contact">
            <span>Connect</span>
            <a href="https://github.com/" target="_blank" rel="noreferrer"><span className="footer-social-link"><GitHubIcon /> GitHub</span></a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><span className="footer-social-link"><LinkedInIcon /> LinkedIn</span></a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer"><span className="footer-social-link"><InstagramIcon /> Instagram</span></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rohan Chaudhary</span>
        </div>
      </footer>
    </div>
  )
}

export default App
