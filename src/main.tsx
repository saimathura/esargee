import { StrictMode, type FormEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, FlaskConical, Mail, Menu, ScanLine, Sprout } from 'lucide-react'
import { Wordmark } from '@/components/brand'
import { EditorialColumnShowcase, ShowcaseImage } from '@/components/ui/editorial-column-showcase'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { CONTACT_EMAIL, VISION } from '@/config'
import { founders, imagePath, navigation, showcase, SITE_INTRO } from '@/content'
import { services } from '@/services'
import './index.css'

const bookingUrl = `mailto:${CONTACT_EMAIL}?subject=Call%20request`

function Header() {
  return (
    <header className="site-header">
      <div className="frame header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <Button asChild className="book-button header-book"><a href="#contact">Book a call <ArrowUpRight aria-hidden="true" /></a></Button>
        <div className="mobile-menu">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu" className="menu-trigger"><Menu aria-hidden="true" /></Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>EsArGee</SheetTitle>
                <SheetDescription>Explore the website</SheetDescription>
              </SheetHeader>
              <nav className="sheet-nav" aria-label="Mobile navigation">
                {navigation.map(({ id, label }) => <SheetClose asChild key={id}><a href={`#${id}`}>{label}</a></SheetClose>)}
                <SheetClose asChild><a className="sheet-book" href="#contact">Book a call <ArrowUpRight aria-hidden="true" /></a></SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -36px 0px' }} transition={{ duration: reduced ? 0 : 0.45 }}>
      {children}
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="hero frame" aria-label="EsArGee introduction">
      <div className="hidden md:block">
        <EditorialColumnShowcase
          brandName="EsArGee" taglineTop="Research-led." taglineBottom="Built on trust."
          headlineTop="RIGOROUS SCIENCE," headlineBottom="TRUSTED OUTCOMES"
          ctaLabel="BOOK A CALL" scrollHintLabel="Next" theme="light" sections={showcase}
          onCtaClick={() => document.getElementById('contact')?.scrollIntoView()}
        />
      </div>
      <div className="md:hidden">
        <div className="mobile-hero-intro">
          <p className="hero-kicker">Research-led. Built on trust.</p>
          <h1><span>RIGOROUS SCIENCE,</span><span>TRUSTED OUTCOMES</span></h1>
          <p>{SITE_INTRO}</p>
          <div className="hero-actions">
            <Button asChild className="book-button"><a href="#contact">Book a call <ArrowUpRight aria-hidden="true" /></a></Button>
            <a className="next-link" href="#vision" aria-label="Next section: Vision"><ArrowDown aria-hidden="true" />Next</a>
          </div>
        </div>
        <div className="mobile-showcase">
          {showcase.map((section) => (
            <Card key={section.id} className="mobile-showcase-card">
              <ShowcaseImage image={section.image} className={`showcase-photo-${section.id}`} />
              <div>
                <h2><a href={`#${section.id}`}>Our {section.title}<ArrowUpRight aria-hidden="true" /></a></h2>
                <p>{section.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const pillars = [
  { title: 'Evidence First', description: 'Start with the best available evidence and make the method clear.', icon: FlaskConical },
  { title: 'Trustworthy AI', description: 'Build AI people can interpret, test and use with confidence.', icon: ScanLine },
  { title: 'Real-World Impact', description: 'Focus on questions that matter in food, nutrition and health.', icon: Sprout },
]

const process = [
  { title: 'Understand', description: 'Define the question, the context and what a useful answer would look like.' },
  { title: 'Research', description: 'Choose methods that fit the problem and test the evidence carefully.' },
  { title: 'Deliver', description: 'Explain what the results support, where uncertainty remains and what to do next.' },
]

function Contact() {
  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`EsArGee enquiry from ${String(form.get('name')).trim()}`)
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`)
    // Switch to Formspree or Web3Forms if the site needs hosted submissions later.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
      <Reveal className="frame contact-grid">
        <div>
          <p className="section-label">Contact</p>
          <h2 id="contact-title">Let’s talk</h2>
          <p className="lede">Tell us about a research question, a collaboration or a project you have in mind.</p>
          <Button asChild className="book-button"><a href={bookingUrl}>Book a call <ArrowUpRight aria-hidden="true" /></a></Button>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}><Mail aria-hidden="true" /> {CONTACT_EMAIL}</a>
        </div>
        <Card className="contact-card">
          <form onSubmit={handleContact}>
            <div className="form-row">
              <div><Label htmlFor="name">Name</Label><Input autoComplete="name" id="name" name="name" required /></div>
              <div><Label htmlFor="email">Email</Label><Input autoComplete="email" id="email" name="email" type="email" required /></div>
            </div>
            <div><Label htmlFor="message">Message</Label><Textarea id="message" name="message" rows={5} required /></div>
            <div className="form-action"><Button type="submit" className="send-button">Compose email <ArrowUpRight aria-hidden="true" /></Button><p>Opens your email app.</p></div>
          </form>
        </Card>
      </Reveal>
    </section>
  )
}

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <section id="vision" className="vision section-pad" aria-labelledby="vision-title">
          <Reveal className="frame">
            <h2 id="vision-title" className="section-label">Our vision</h2>
            <p className="vision-statement">{VISION.opening}<em>{VISION.emphasis}</em>{VISION.closing}</p>
            <div className="pillars">
              {pillars.map(({ title, description, icon: Icon }) => (
                <div key={title} className="pillar"><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="about" className="about section-pad" aria-labelledby="about-title">
          <Reveal className="frame about-grid">
            <div>
              <p className="section-label">Our story</p>
              <h2 id="about-title">Why EsArGee<br className="hidden lg:block" /> exists</h2>
            </div>
            <div className="about-copy">
              <p>EsArGee was founded by two researchers from different disciplines who share one standard: work that is evidence-based, transparent and built to last.</p>
              <p>EsArGee was created to help students and early-career researchers choose a research problem, develop a thesis and prepare their work for journal publication. Our next phase will focus on diet counselling and wellbeing.</p>
              <h3>How we work</h3>
              <ol className="process">
                {process.map(({ title, description }, index) => (
                  <li key={title}><h4>{title}{index < process.length - 1 && <ArrowRight aria-hidden="true" />}</h4><p>{description}</p></li>
                ))}
              </ol>
            </div>
          </Reveal>
        </section>
        <section id="founders" className="founders section-pad" aria-labelledby="founders-title">
          <Reveal className="frame">
            <p className="section-label">The team</p>
            <h2 id="founders-title">Our founders</h2>
            <div className="founder-grid">
              {founders.map((person) => (
                <Card className="founder-card" key={person.id}>
                  <div className={`portrait portrait-${person.id}`}><img src={imagePath(person.image)} alt={`Portrait of ${person.name}`} loading="lazy" /></div>
                  <div className="founder-body">
                    <p className="founder-role">{person.role}</p>
                    <h3>{person.name}</h3>
                    <p className="affiliation">{person.affiliation}</p>
                    {person.bio.map((paragraph) => <p className="bio" key={paragraph}>{paragraph}</p>)}
                    <ul className="badges" aria-label="Focus areas">{person.badges.map((badge) => <li key={badge}>{badge}</li>)}</ul>
                    {person.links.length > 0 && <div className="founder-links">{person.links.map(({ label, href }) => (
                      <a href={href} key={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight aria-hidden="true" /></a>
                    ))}</div>}
                  </div>
                </Card>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="services" className="services section-pad" aria-labelledby="services-title">
          <Reveal className="frame">
            <p className="section-label">Our services</p>
            <h2 id="services-title">Coming soon</h2>
            <p className="lede">We’re starting with research guidance. Diet counselling and wellbeing support will follow.</p>
            <div className="service-grid">
              {services.map(({ title, description }) => (
                <Card key={title} className="service-card">
                  <p className="launch-badge"><CheckCircle2 aria-hidden="true" />Launching soon</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Card>
              ))}
            </div>
          </Reveal>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="frame">
          <div className="footer-main">
            <Wordmark />
            <nav aria-label="Footer navigation">{navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          </div>
          <div className="footer-bottom"><small>© 2026 EsArGee</small><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
        </div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
