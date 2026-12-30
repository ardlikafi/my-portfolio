import { useEffect, useRef, useState } from 'react'

const projects = [
  { title: 'Calm Trading', meta: 'Web Experience · Founding Tech Lead', body: 'Client website for Mas Jo and Mas Kalingga, live on Vercel. Web, UI, and UX direction.' },
  { title: 'King Ardli Room', meta: 'Creative Opportunity OS · Product Design & Build', body: 'Opportunities catalogue, resources, daily system, and career map in one living workspace.' },
  { title: 'StressSight', meta: 'Mobile Health Interface · Flutter & Computer Vision', body: 'Contactless stress estimation using rPPG CHROM and Eye Aspect Ratio on mobile.' },
]
const experience = [
  ['2026', 'Facilitator — Google Skills Arcade 2026', '#1 Google Skills Arcade Facilitator 2026. Coordinated and mentored learners across Indonesia in cloud computing fundamentals and hands-on labs.'],
  ['2026', 'Software Engineering Intern — MM Galleri', 'Sidoarjo, on-site. Maintenance and internal operational system support.'],
  ['2025', 'Facilitator — Google Cloud Arcade 2025', 'Remote facilitator for Google Cloud learning.'],
  ['2024', 'Digital Content & Web Support Volunteer — UNESA', 'Digital content management and web platform customization for the study program and academic journal.'],
  ['2024', 'Moderator Assistant — 1st ICASVI', 'Hybrid parallel sessions in Surabaya.'],
]

export default function App() {
  const [selected, setSelected] = useState(null)
  const heroRef = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), i * 90)
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    const onScroll = () => {
      if (heroRef.current) heroRef.current.style.transform = `translateY(${window.scrollY * 0.08}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  const magnetic = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`
  }
  const resetMagnetic = (e) => { e.currentTarget.style.transform = '' }
  return (
    <main>
      <nav>
        <strong>ARDLI KAFI MUROBBY</strong>
        <div><a href="#works">Works</a><a href="#process">Process</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div>
      </nav>
      <section className="hero">
        <div className="available"><i /><div>AVAILABLE FOR FREELANCE &amp; FULL-TIME<small>Based in Indonesia — Working Worldwide</small></div></div>
        <h1 ref={heroRef} className="reveal">Ardli Kafi<br />Murobby</h1>
        <div className="red" />
        <p className="lead">Frontend &amp; UI Engineer. An exhibition of selected works, systems, and community leadership.</p>
        <a className="btn" href="#works" onMouseMove={magnetic} onMouseLeave={resetMagnetic}>Enter Exhibition</a>
        <div className="gallery reveal" aria-label="Museum gallery of selected works">
          <div className="spotlights"><span /><span /><span /></div>
          <div className="wallFrames">
            {projects.map((p, i) => (
              <article key={p.title} className={`wallFrame art${i + 1}`} onClick={() => setSelected(p)}>
                <div className="artwork"><strong>{p.title}</strong><small>{p.meta}</small></div>
                <p className="museumLabel">{p.title}<br />{p.meta}</p>
              </article>
            ))}
          </div>
          <div className="bench" />
          <div className="floor" />
        </div>
      </section>
      <section id="works">
        <h2 className="reveal">Selected Works</h2>
        <div className="frames">
          {projects.map((p, i) => (
            <article key={p.title} className={`frame reveal art${i + 1}`} onClick={() => setSelected(p)}>
              <div className="artwork"><strong>{p.title}</strong><small>{p.meta}</small></div>
              <h3>0{i + 1} {p.title}</h3><p>{p.meta}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="process">
        <h2 className="reveal">How I Work</h2>
        <div className="rooms">
          {[['Discover', 'Understand people, goals, constraints.'], ['Design', 'Art direction, hierarchy, interaction.'], ['Build', 'React, Flutter, motion, responsive systems.'], ['Refine', 'Test, critique, remove what does not work.']].map(([t, b]) => (
            <div key={t} className="room reveal"><h3>{t}</h3><p>{b}</p></div>
          ))}
        </div>
        <p className="skills">React · Flutter · UI Design · Motion · Google Cloud</p>
      </section>
      <section id="experience">
        <h2 className="reveal">Experience</h2>
        <div className="exp">
          {experience.map(([year, title, body]) => (
            <article key={title} className="reveal"><strong>{year}</strong><div><h3>{title}</h3><p>{body}</p></div></article>
          ))}
        </div>
      </section>
      <section id="contact">
        <h2 className="reveal">Let&apos;s Work Together</h2>
        <div className="ticket reveal">
          <p>EXHIBITION TICKET</p><h3>Ardli Kafi Murobby</h3>
          <p>Frontend &amp; UI Engineer · Indonesia</p>
          <p><a href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b">LinkedIn</a> · <a href="https://github.com/ardlikafi">GitHub</a></p>
          <a className="btn" href="https://www.linkedin.com/in/ardli-kafi-murobby-a89a8a19b" onMouseMove={magnetic} onMouseLeave={resetMagnetic}>Contact Ardli</a>
        </div>
      </section>
      {selected && (
        <div className="modalBackdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{selected.title}</h3><p>{selected.meta}</p><p>{selected.body}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </main>
  )
}
