import { useEffect, useState } from 'react'

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Gelateria+dolce+idea%2C+Via+Regia%2C+41%2C+35010+Vigonza+PD&query_place_id=ChIJwwpIAFjFfkcRMM85I0PQ9U0'
const PHONE_DISPLAY = '049 261 5175'
const PHONE_TEL = 'tel:+390492615175'


const NAV = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Prezzi' },
  { href: '#faq', label: 'FAQ' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
]

const SERVICES = [
  { name: "Gelato artigianale", desc: "Tanti gusti freschi, con ingredienti di qualità." },
  { name: "Torte gelato", desc: "Torte gelato per feste e compleanni, su ordinazione." },
  { name: "Dolci monoporzioni", desc: "Monoporzioni e specialità della vetrina, dal tiramisù ai semifreddi." },
  { name: "Panna montata della casa", desc: "Panna montata fresca da accompagnare a tutto." }
]

// Listino di ESEMPIO: prezzi finti, da confermare col cliente
const PREZZI = [
  { name: "Cono o coppetta", price: "da 2,50" },
  { name: "Vaschetta da 500 g", price: "da 6,50" },
  { name: "Torta gelato su ordinazione", price: "da 25" },
  { name: "Monoporzioni", price: "da 3,50" }
]

// FAQ di ESEMPIO: risposte da confermare col cliente
const FAQS = [
  { q: "Fate torte gelato?", a: "Sì, su ordinazione con qualche giorno d'anticipo: chiamaci e la prepariamo su misura." },
  { q: "Quali gusti trovate?", a: "I classici e gusti particolari di stagione: chiedici i gusti del giorno." },
  { q: "Accettate carte?", a: "Sì, accettiamo contanti e carte." },
  { q: "Dove siete?", a: "In Via Regia 41 a Vigonza: facile da raggiungere, con parcheggio nei dintorni." }
]

// Galleria: foto di esempio, da sostituire con le foto vere
const GALLERY = [
  { src: "./gallery/gallery-1.jpg", alt: "Interno della gelateria" },
  { src: "./gallery/gallery-2.jpg", alt: "La vetrina dei dolci monoporzione" },
  { src: "./gallery/gallery-3.jpg", alt: "Torta gelato vista dall'alto" }
]

function Badge() {
  return (
    <p className="rating">
      <strong>285</strong> recensioni su Google
    </p>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">Gelateria Dolce Idea<span className="brand-sub"> Gelateria · Vigonza</span></a>
      <nav className="nav-links">
        {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="./hero.jpg" alt="Vetrina della gelateria con torte e monoporzioni" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Gelateria · Dolci · Vigonza</p>
        <h1>Gelato, torte e piccole <em>tentazioni</em>.</h1>
        <Badge />
        <div className="hero-cta">
          <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>

          <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Trovasi su Google Maps</a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="servizi">
      <div className="section-head">
        <p className="eyebrow">Servizi</p>
        <h2>Cosa trovi da noi</h2>
      </div>
      <div className="grid">
        {SERVICES.map((s) => (
          <article className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Prices() {
  return (
    <section className="section" id="prezzi">
      <div className="section-head">
        <p className="eyebrow">Prezzi</p>
        <h2>Il listino</h2>
      </div>
      <div className="prezzi">
        {PREZZI.map((p) => (
          <div className="prezzo-row" key={p.name}>
            <span>{p.name}</span>
            <span className="prezzo-dots" aria-hidden="true" />
            <span className="prezzo-val">€ {p.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Domande frequenti</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  const [open, setOpen] = useState(-1)
  const [visibili, setVisibili] = useState(6)
  useEffect(() => {
    const onKey = (e) => {
      if (open < 0) return
      if (e.key === 'Escape') setOpen(-1)
      else if (e.key === 'ArrowRight') setOpen((open + 1) % GALLERY.length)
      else if (e.key === 'ArrowLeft') setOpen((open + GALLERY.length - 1) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <section className="section" id="galleria">
      <div className="section-head">
        <p className="eyebrow">Galleria</p>
        <h2>La gelateria</h2>
      </div>
      <div className="gallery-grid">
        {GALLERY.slice(0, visibili).map((g, i) => (
          <button key={g.src} className="gallery-item" onClick={() => setOpen(i)} aria-label={g.alt}>
            <img src={g.src} alt={g.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {visibili < GALLERY.length && (
        <div className="gallery-more">
          <button className="btn btn-ghost" onClick={() => setVisibili(v => v + 6)}>Mostra altre foto</button>
        </div>
      )}
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)}>
          <button className="lightbox-close" aria-label="Chiudi" onClick={() => setOpen(-1)}>×</button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>{GALLERY[open].alt}</p>
          <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Precedente" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>‹</button>
            <button aria-label="Successiva" onClick={() => setOpen((open + 1) % GALLERY.length)}>›</button>
          </div>
        </div>
      )}
    </section>
  )
}

// Recensioni vere dalla scheda Google (4,5 / 285). Testi reali, nomi di battesimo.
const REVIEWS = [
  { name: "Silvia", stars: 5, text: "Miglior gelato della zona! Cremoso e dolce al punto giusto, si vede che è fatto con ingredienti di qualità." },
  { name: "Simonetta", stars: 5, text: "Ottimo gelato, disponibile in tanti gusti diversi. Ho apprezzato molto anche la panna montata. Personale gentile e cortese." },
  { name: "Giovanni", stars: 5, text: "Gelato eccellente! Specialmente il Dubai Chocolate è straordinario: cremoso, intenso e davvero unico. Locale curato e personale accogliente." }
]

function Reviews() {
  return (
    <section className="section reviews" id="recensioni">
      <img className="tools-img" src="./gallery/gallery-3.jpg" alt="La vetrina dei dolci monoporzione" />
      <div className="reviews-text">
        <p className="eyebrow">Recensioni</p>
        <h2>285 recensioni su Google.<br/>Gusti che si fanno raccomandare.</h2>
        <p className="muted">Recensioni vere dei clienti, visibili sulla scheda Google della gelateria.</p>
        <span className="review-google">4,5 su Google · 285 recensioni</span>
        <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Leggi le recensioni</a>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <figure className="review-card" key={r.name}>
            <span className="review-stars" aria-label={r.stars + ' stelle su 5'}>{'★'.repeat(r.stars)}<span className="dim">{'★'.repeat(5 - r.stars)}</span></span>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name} · recensione su Google</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contatti">
      <div className="section-head">
        <p className="eyebrow">Contatti</p>
        <h2>Passa, chiamaci, ordina</h2>
      </div>
      <div className="grid contact-grid">
        <article className="card">
          <h3>Orari</h3>
          <p>Mar – Dom: 15.30 – 20.00<br/>Lun: chiuso</p>
        </article>
        <article className="card">
          <h3>Telefono</h3>
          <p><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>

          <p><a href={MAPS_URL} target="_blank" rel="noreferrer">Apri su Google Maps</a></p>
        </article>
        <article className="card">
          <h3>Dove siamo</h3>
          <p>Via Regia 41<br />35010 Vigonza (PD)</p>
        </article>
      </div>
      <div className="footer-cta">
        <p>Passa a prendere il gelato o chiamaci per info, gusti del giorno e torte su ordinazione.</p>
        <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Prices />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <footer className="footer">
        <p>Gelateria Dolce Idea · Via Regia 41, 35010 Vigonza (PD) · <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
        <p>P.IVA e dati fiscali si aggiungono con il cliente · Sito demo</p>
      </footer>
    </>
  )
}
