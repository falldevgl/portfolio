import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Compass, MapPin, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { projectStyles, services } from '../../data/siteData.js'
import { useLanguage } from '../../hooks/useLanguage.js'

function SectionHeading({ label, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><i />{label}</span>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  )
}

export default function HomePage() {
  const { language, t } = useLanguage()

  return (
    <>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <i />{t.hero.eyebrow}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            {language === 'fr' ? <>Je transforme vos idées en <span>expériences digitales.</span></> : <>I turn your ideas into <span>digital experiences.</span></>}
          </motion.h1>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">{t.hero.primary}<ArrowUpRight size={17} /></a>
            <a className="text-link" href="#work">{t.hero.secondary}<ArrowRight size={16} /></a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} />{t.hero.location}</span>
            <span className="meta-divider" />
            <span>{t.hero.focus}</span>
          </div>
        </div>
        <div className="hero-visual" aria-label={t.hero.cardLabel}>
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-glow" />
          <div className="hero-code-card">
            <div className="code-card-top"><span /><span /><span /><small>lamine.fall</small></div>
            <div className="code-lines" aria-hidden="true">
              <span><b>01</b> <em>const</em> creative = <strong>true</strong></span>
              <span><b>02</b> <em>const</em> purpose = <strong>'impact'</strong></span>
              <span><b>03</b></span>
              <span><b>04</b> <em>build</em>(ideas, <strong>withCare</strong>)</span>
              <span><b>05</b> <i>// make it meaningful</i></span>
            </div>
            <div className="code-card-foot"><span><span className="status-dot" /> Available</span><span>SN · 12.35° N</span></div>
          </div>
          <div className="float-chip float-chip--top"><Sparkles size={15} />{t.hero.chip}</div>
          <div className="float-chip float-chip--bottom"><span className="chip-avatar">LF</span><span><b>Lamine Fall</b><small>{t.hero.creator}</small></span><span className="chip-online" /></div>
          <div className="hero-scroll"><ArrowDown size={14} /> SCROLL TO EXPLORE</div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading label={t.sections.aboutLabel} title={t.sections.aboutTitle} />
        <div className="about-grid">
          <p className="about-lead">{t.sections.aboutText}</p>
          <div className="about-note"><Compass size={21} /><span>{t.sections.aboutNote}</span></div>
          <div className="about-stats">
            <div><strong>05<span>+</span></strong><small>{t.sections.statsDomains}</small></div>
            <div><strong>100<span>%</span></strong><small>{t.sections.statsCommitment}</small></div>
            <div><strong>SN</strong><small>{t.sections.statsLocation}</small></div>
          </div>
        </div>
      </section>

      <section className="services-section section-wrap" id="services">
        <SectionHeading label={t.sections.servicesLabel} title={t.sections.servicesTitle} />
        <div className="service-grid">
          {t.services.map((service, index) => {
            const Icon = services[index].icon
            return (
              <article className="service-card" key={service.title}>
                <div className="service-card-top"><span>{services[index].number}</span><Icon size={20} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ArrowUpRight className="service-arrow" size={17} />
              </article>
            )
          })}
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <SectionHeading label={t.sections.workLabel} title={t.sections.workTitle} note={t.sections.workNote} />
        <div className="project-grid">
          {t.projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-art ${projectStyles[index]}`}>
                <span className="project-index">0{index + 1} / CONCEPT</span>
                {index === 0 && <div className="art-shape art-shape--one"><span>n.</span></div>}
                {index === 1 && <div className="art-browser"><div /><div /><div /><div /></div>}
                {index === 2 && <div className="art-type">F<br /><span>FALL</span></div>}
                <span className="art-tag">{project.category}</span>
              </div>
              <div className="project-info"><div><span>{project.category}</span><h3>{project.title}</h3><p>{project.text}</p></div><ArrowUpRight size={18} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <div className="skills-intro">
          <SectionHeading label={t.sections.skillsLabel} title={t.sections.skillsTitle} />
          <p>{t.sections.skillsText}</p>
          <div className="skill-icon"><Code2 size={26} /></div>
        </div>
        <div className="skills-list">
          {t.skills.map((skill, index) => (
            <div className="skill-row" key={skill}><span className="skill-number">0{index + 1}</span><span>{skill}</span><Check size={16} /></div>
          ))}
        </div>
      </section>

      <section className="journey-section section-wrap" id="journey">
        <SectionHeading label={t.sections.journeyLabel} title={t.sections.journeyTitle} />
        <div className="journey-list">
          <article className="journey-item"><span className="journey-dot" /><span className="journey-date">{t.journey.education}</span><div><h3>{t.journey.degree}</h3><p>{t.journey.school}</p></div><span className="journey-mark">01</span></article>
          <article className="journey-item"><span className="journey-dot journey-dot--active" /><span className="journey-date">{t.journey.independent}</span><div><h3>{t.journey.role}</h3><p>{t.journey.detail}</p></div><span className="journey-mark">02</span></article>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-copy">
            <SectionHeading label={t.sections.contactLabel} title={t.sections.contactTitle} />
            <p>{t.sections.contactText}</p>
            <a className="button button-primary" href="mailto:contact@fallledesigner.com">{t.contact.submit}<ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <span className="contact-spark"><Sparkles size={20} /></span>
            <span className="contact-detail-label">{t.contact.email}</span>
            <a href="mailto:contact@fallledesigner.com">contact@fallledesigner.com<ArrowUpRight size={16} /></a>
            <span className="contact-detail-label">{t.contact.location}</span>
            <span className="contact-location"><MapPin size={15} /> {t.contact.location}</span>
          </div>
        </div>
      </section>
    </>
  )
}
