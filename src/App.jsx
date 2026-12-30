import { useEffect, useRef, useState } from 'react'
import MuseumGallery from './MuseumGallery.jsx'

const projects = [
  {
    n: '01', title: 'Calm Trading', meta: 'Client Website · Web / UI / UX', year: '2026',
    img: 'https://web-masjo.vercel.app/images/perk-class.jpg',
    alt: 'Meja analisis pasar saham komunitas Calm Trading dengan beberapa layar grafik',
    context: 'Website klien untuk komunitas investasi saham Mas Jo dan Mas Kalingga di Surabaya.',
    role: 'Founding Tech Lead untuk web, UI, dan UX.',
    decisions: 'Live market dengan label kejujuran data, carousel testimoni, dan section LCC Mentorship dalam satu halaman yang tetap ringan dibuka.',
    features: 'Live market, testimoni peserta, program LCC Mentorship, dan jalur gabung komunitas.',
    link: 'https://web-masjo.vercel.app/',
  },
  {
    n: '02', title: 'King Ardli Room', meta: 'Personal Workspace · Product Build', year: '2026',
    img: null, alt: '',
    context: 'Workspace produktivitas dan self-management pribadi yang hidup dan diperbarui berkala.',
    role: 'Perancangan dan pembangunan produk secara end-to-end.',
    decisions: 'Data penting persisten di Supabase, bukan lokal saja, dengan update berkala dan notifikasi web.',
    features: 'Supabase Realtime, katalog Opportunities, Catatan K-Conk, dan Daily System.', panelText: 'Opportunities · Daily System',
    link: 'https://self-management-website.vercel.app/',
    assetNote: 'Screenshot autentik di balik login belum tersedia, diminta dari Ardli. Panel ini bukan screenshot pengganti.',
  },
  {
    n: '03', title: 'StressSight', meta: 'Flutter Mobile App · Computer Vision', year: '2026',
    img: null, alt: '',
    context: 'Aplikasi mobile estimasi tingkat stres nirsentuh untuk tugas akhir D4 Manajemen Informatika UNESA.',
    role: 'Perancangan UI dan implementasi aplikasi mobile.',
    decisions: 'rPPG metode CHROM dari ROI dahi dan Eye Aspect Ratio diproses on-device, digabung matriks keputusan berbasis aturan.',
    features: 'Pemindaian 30 detik, protokol pre-test, Stroop, post-test, dan ekspor CSV pengujian.', panelText: 'rPPG CHROM · Eye Aspect Ratio',
    link: null,
    assetNote: 'Screenshot autentik aplikasi Flutter belum tersedia, diminta dari Ardli. Panel ini bukan screenshot pengganti.',
  },
]

export default function App() {
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeRef = useRef(null)
  const lastTriggerRef = useRef(null)

  useEffect(() => {
    if (!selected) return undefined
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lastTriggerRef.current?.focus()
    }
  }, [selected])

  const openCase = (project, event) => {
    lastTriggerRef.current = event.currentTarget
    setSelected(project)
  }

  return (
    <main>
      <header className="nav">
        <a className="logo" href="#top" aria-label="Ardli Kafi Murobby, kembali ke atas">AKM<span>.</span></a>
        <nav className={menuOpen ? 'navLinks open' : 'navLinks'} aria-label="Navigasi utama">
          <a href="#works">Work <sup>03</sup></a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="navStatus"><i className="dot" aria-hidden="true" /> Available for freelance <span>Surabaya, ID</span></p>
        <button className="menuButton" type="button" aria-expanded={menuOpen} aria-label="Buka menu navigasi" onClick={() => setMenuOpen((v) => !v)}>
          <span /><span />
        </button>
      </header>

      <section id="top" className="hero" aria-label="Perkenalan Ardli Kafi Murobby">
        <div className="roomFloor" aria-hidden="true" />
        <div className="heroText">
          <p className="eyebrow"><span aria-hidden="true" />FRONTEND &amp; UI ENGINEER</p>
          <p className="smallCaps">PORTFOLIO — 2026<br />SELECTED WORKS</p>
          <h1><span>Ardli</span><span>Kafi</span><span>Murobby</span></h1>
          <p className="lead">I build precise, calm and human-centred interfaces — where clean code meets thoughtful design.</p>
          <p className="location">Based in Surabaya, Indonesia — working worldwide.</p>
          <div className="heroLinks">
            <a href="#works">View Selected Work <span aria-hidden="true">→</span></a>
            <a href="#about">About Me</a>
          </div>
          <div className="heroFoot" aria-hidden="true">
            <span>EXHIBITION — NO.01</span><span>UI / FRONTEND / INTERACTION</span><span>SCROLL ↓</span>
          </div>
        </div>

        <div className="gallery" id="works">
          <MuseumGallery projects={projects} onOpen={(p) => openCase(p, { currentTarget: document.activeElement })} fallback={(
          <div className="posterRow">
            {projects.map((p) => (
              <article key={p.title} className="poster">
                <button type="button" className="posterButton" onClick={(e) => openCase(p, e)} aria-haspopup="dialog" aria-label={`Buka studi kasus ${p.title}`}>
                  <span className="frame"><span className="mat">
                    {p.img
                      ? <span className="posterArt hasImg"><img src={p.img} alt={p.alt} loading="eager" fetchPriority="high" /></span>
                      : <span className={`posterArt exhibitPanel panel-${p.n}`}>
                          <small className="panelKicker">EXHIBIT {p.n} · PRESENTATION PANEL</small>
                          <strong>{p.title}</strong>
                          <small className="panelMeta">{p.meta}</small>
                          <span className="panelFeatures">{p.panelText}</span>
                        </span>}
                  </span></span>
                </button>
                <p className="caption"><span>{p.n}</span><strong>{p.title}</strong><small>{p.meta}</small><em>{p.year}</em></p>
              </article>
            ))}
          </div>
          )} />
          <div className="captionRow">
            {projects.map((p) => (
              <button key={p.title} type="button" className="captionButton" onClick={(e) => openCase(p, e)} aria-haspopup="dialog" aria-label={`Buka studi kasus ${p.title}`}>
                <span>{p.n}</span><strong>{p.title}</strong><small>{p.meta}</small><em>{p.year}</em>
              </button>
            ))}
          </div>
          <p className="worksOnView" aria-hidden="true">03 WORKS ON VIEW — HALL A</p>
        </div>
      </section>

      {selected && (
        <div className="modalBackdrop" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="caseTitle" onClick={(e) => e.stopPropagation()}>
            <p className="smallCaps">EXHIBIT {selected.n} · {selected.year}</p>
            <h2 id="caseTitle">{selected.title}</h2>
            <p className="caseMeta">{selected.meta}</p>
            {selected.img && <img className="caseImg" src={selected.img} alt={selected.alt} />}
            {selected.assetNote && <p className="assetNote">{selected.assetNote}</p>}
            <h3>Context</h3><p>{selected.context}</p>
            <h3>Role &amp; Contribution</h3><p>{selected.role}</p>
            <h3>Technical Decisions</h3><p>{selected.decisions}</p>
            <h3>Features</h3><p>{selected.features}</p>
            <div className="caseActions">
              {selected.link && <a className="caseLink" href={selected.link} target="_blank" rel="noreferrer">Visit Live Project ↗</a>}
              <button ref={closeRef} type="button" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
