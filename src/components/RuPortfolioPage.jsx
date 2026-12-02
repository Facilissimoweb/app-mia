import { useEffect } from 'react'
import Icon from './Icon.jsx'
import './ruPortfolio.css'

const culturalWorlds = [
  {
    number: '01',
    name: 'Libri',
    description: 'Testi, autori e nuove letture da portare con sé.',
    accent: 'book',
  },
  {
    number: '02',
    name: 'Cinema',
    description: 'Film e documentari da scoprire attraverso i cataloghi.',
    accent: 'film',
  },
  {
    number: '03',
    name: 'Arte',
    description: 'Opere e collezioni per allenare lo sguardo.',
    accent: 'art',
  },
  {
    number: '04',
    name: 'Musica',
    description: 'Un altro modo per seguire una curiosità culturale.',
    accent: 'music',
  },
]

const journeySteps = [
  {
    number: '01',
    title: 'Entra senza fretta',
    description: 'Puoi iniziare a esplorare da guest, senza che la registrazione sia il primo passo.',
  },
  {
    number: '02',
    title: 'Segui una curiosità',
    description: 'Cerca un titolo o lasciati guidare tra libri, cinema, arte e musica.',
  },
  {
    number: '03',
    title: 'Ritrova ciò che ti interessa',
    description: 'Quando vuoi salvare i progressi e organizzare la tua Libreria personale, puoi accedere.',
  },
]

export default function RuPortfolioPage() {
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')

    document.title = 'Rù — Case study | M. Teresa Rogani'
    description?.setAttribute(
      'content',
      'Case study di Rù: un rifugio digitale per scoprire libri, cinema, arte e musica, tenere traccia delle opere e incontrare una guida letteraria opzionale.',
    )

    return () => {
      document.title = previousTitle
      if (previousDescription !== null && description) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <main className="ru-case-study">
      <header className="ru-case-header">
        <a className="ru-case-wordmark" href="/" aria-label="M. Teresa Rogani, torna al sito">
          MTR<span>.</span>
          <small>STUDIO DI DESIGN</small>
        </a>
        <nav aria-label="Navigazione del case study">
          <a href="/#esempi">Tutti i progetti</a>
          <a className="ru-case-header-link" href="https://libreria1.vercel.app/" rel="noopener noreferrer" target="_blank">
            Apri Rù <Icon>north_east</Icon>
          </a>
        </nav>
      </header>

      <section className="ru-case-hero">
        <div className="ru-case-hero-copy">
          <span className="ru-case-eyebrow"><span />CASE STUDY · CULTURA</span>
          <p className="ru-case-overline">RÙ / RIFUGIO DIGITALE</p>
          <h1>La curiosità<br />trova <em>casa.</em></h1>
          <p className="ru-case-lede">
            Un luogo digitale per scoprire e tenere traccia di libri, cinema, arte e musica.
            Con calma, seguendo il proprio filo.
          </p>
          <div className="ru-case-hero-actions">
            <a className="ru-case-button" href="https://libreria1.vercel.app/" rel="noopener noreferrer" target="_blank">
              Esplora Rù <Icon>north_east</Icon>
            </a>
            <a className="ru-case-text-link" href="#il-percorso">Scopri il progetto <Icon>south</Icon></a>
          </div>
          <dl className="ru-case-facts">
            <div><dt>Progetto</dt><dd>Rù</dd></div>
            <div><dt>Ambito</dt><dd>Scoperta culturale</dd></div>
            <div><dt>Esperienza</dt><dd>Web app</dd></div>
          </dl>
        </div>

        <div className="ru-case-orbit" aria-label="Quattro mondi: libri, cinema, arte e musica">
          <div className="ru-case-orbit-ring ru-case-orbit-ring-outer" />
          <div className="ru-case-orbit-ring ru-case-orbit-ring-inner" />
          <div className="ru-case-orbit-center">Rù<span>·</span></div>
          <span className="ru-case-orbit-label ru-orbit-book">LIBRI</span>
          <span className="ru-case-orbit-label ru-orbit-film">CINEMA</span>
          <span className="ru-case-orbit-label ru-orbit-art">ARTE</span>
          <span className="ru-case-orbit-label ru-orbit-music">MUSICA</span>
          <span className="ru-case-orbit-caption">QUATTRO MONDI<br />UNA CURIOSITÀ</span>
        </div>
      </section>

      <section className="ru-case-intro ru-case-section" id="il-percorso">
        <div className="ru-case-section-label"><span>01</span> IL PUNTO DI PARTENZA</div>
        <div className="ru-case-intro-copy">
          <h2>Non sempre si cerca<br />un titolo preciso.</h2>
          <p>
            A volte si parte da un tema, da un umore o da un incontro casuale. Rù mette in
            relazione quattro mondi culturali in un’esperienza pensata per lasciare spazio alla
            scoperta, senza trasformarla in una corsa.
          </p>
        </div>
      </section>

      <section className="ru-case-worlds ru-case-section" aria-labelledby="ru-worlds-title">
        <div className="ru-case-section-heading">
          <div className="ru-case-section-label"><span>02</span> UN’UNICA ESPLORAZIONE</div>
          <h2 id="ru-worlds-title">Quattro mondi.<br /><em>Un solo rifugio.</em></h2>
        </div>
        <div className="ru-world-grid">
          {culturalWorlds.map((world) => (
            <article className={`ru-world-card ru-world-${world.accent}`} key={world.number}>
              <span className="ru-world-number">{world.number}</span>
              <span aria-hidden="true" className="ru-world-mark">{world.name.charAt(0)}</span>
              <h3>{world.name}</h3>
              <p>{world.description}</p>
            </article>
          ))}
        </div>
        <p className="ru-case-footnote">
          La ricerca presenta cataloghi e fonti specifiche per ciascun ambito.
        </p>
      </section>

      <section className="ru-case-journey ru-case-section" aria-labelledby="ru-journey-title">
        <div className="ru-case-section-heading">
          <div className="ru-case-section-label"><span>03</span> UN PERCORSO APERTO</div>
          <h2 id="ru-journey-title">Prima esplori.<br /><em>Poi decidi.</em></h2>
          <p>La registrazione non interrompe la scoperta: entra nel percorso quando serve conservare i propri progressi.</p>
        </div>
        <div className="ru-journey-list">
          {journeySteps.map((step) => (
            <article className="ru-journey-step" key={step.number}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <Icon>arrow_forward</Icon>
            </article>
          ))}
        </div>
      </section>

      <section className="ru-case-library ru-case-section" aria-labelledby="ru-library-title">
        <div className="ru-case-library-card">
          <div className="ru-library-copy">
            <div className="ru-case-section-label"><span>04</span> LA LIBRERIA PERSONALE</div>
            <h2 id="ru-library-title">Le storie che incontri.<br /><em>Il tuo percorso.</em></h2>
            <p>
              La Libreria aiuta a raccogliere ciò che vuoi ritrovare e a tenere traccia dei
              progressi. Non un catalogo da riempire: uno spazio personale che cresce con le
              tue scoperte.
            </p>
            <a className="ru-case-text-link" href="https://libreria1.vercel.app/" rel="noopener noreferrer" target="_blank">
              Visita la Libreria <Icon>north_east</Icon>
            </a>
          </div>
          <div className="ru-library-sample" aria-hidden="true">
            <div className="ru-library-sample-top"><span>LA TUA LIBRERIA</span><span>RÙ</span></div>
            <div className="ru-library-sample-line"><span className="ru-library-dot" /><span>Da leggere</span></div>
            <div className="ru-library-sample-line"><span className="ru-library-dot ru-dot-violet" /><span>Progressi</span></div>
            <div className="ru-library-sample-line"><span className="ru-library-dot ru-dot-green" /><span>Ritrovati</span></div>
            <div className="ru-library-sample-note">Schema illustrativo · Uno spazio per ciò che vuoi tenere vicino.</div>
          </div>
        </div>
      </section>

      <section className="ru-case-principles ru-case-section" aria-labelledby="ru-principles-title">
        <div className="ru-case-section-heading">
          <div className="ru-case-section-label"><span>05</span> CURA E RESPONSABILITÀ</div>
          <h2 id="ru-principles-title">Orientare, non sostituirsi.</h2>
        </div>
        <div className="ru-principles-grid">
          <article>
            <span className="ru-principle-index">A / FONTI</span>
            <h3>Accesso trasparente</h3>
            <p>Rù valorizza fonti aperte, opere utilizzabili nel rispetto delle licenze e link ufficiali a cataloghi e destinazioni esterne.</p>
          </article>
          <article>
            <span className="ru-principle-index">B / GUIDA</span>
            <h3>Una voce, se la vuoi</h3>
            <p>La guida letteraria in chat può accompagnare la scelta e suggerire un percorso. Resta facoltativa: il cuore è la scoperta.</p>
          </article>
        </div>
        <p className="ru-case-ethics-note">
          Rù non distribuisce copie abusive di opere protette. Disponibilità, licenze e modalità
          di accesso dipendono dalle singole fonti.
        </p>
      </section>

      <section className="ru-case-outro">
        <span className="ru-case-eyebrow"><span />ENTRA NEL RIFUGIO</span>
        <h2>Una curiosità può<br />portare <em>lontano.</em></h2>
        <p>Comincia da un libro, un’immagine, un film o una melodia.</p>
        <a className="ru-case-button" href="https://libreria1.vercel.app/" rel="noopener noreferrer" target="_blank">
          Scopri Rù <Icon>north_east</Icon>
        </a>
      </section>

      <footer className="ru-case-footer">
        <a href="/" aria-label="Torna al sito M. Teresa Rogani">MTR<span>.</span></a>
        <span>CASE STUDY · RÙ</span>
        <a href="/#esempi">Altri progetti <Icon>arrow_outward</Icon></a>
      </footer>
    </main>
  )
}
