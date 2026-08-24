import { useEffect, useState } from 'react'
import { eras, sources } from './data/artifacts'
import './App.css'

function Header({ view, onTimeline, onHome }) {
  return <header className="topbar">
    <button className="wordmark" onClick={onHome} aria-label="Return to landing"><span>KĀLA</span><small>INDIAN ART / 5000 YEARS</small></button>
    <nav><button className={view === 'timeline' ? 'active' : ''} onClick={onTimeline}>TIMELINE</button><a href="#sources">SOURCES</a></nav>
  </header>
}

function Image({ src, alt, title, className = '', onClick }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`image-fallback ${className}`} onClick={onClick}><span>{title}</span><small>IMAGE UNAVAILABLE / KĀLA COLLECTION</small></div> : <img className={className} src={src} alt={alt} onError={() => setFailed(true)} onClick={onClick} />
}

function Landing({ onBegin }) {
  return <section className="landing">
    <div className="landing-art"><Image src={eras[3].previewImage} title="Chola Nataraja" alt="Chola Nataraja" /></div>
    <div className="landing-copy"><p className="kicker reveal">AN INTERACTIVE EXHIBITION</p><h1 className="reveal delay-one">KĀLA</h1><p className="landing-title reveal delay-two">A Journey Through<br />Indian Art</p><p className="landing-lede reveal delay-three">Travel through 5,000 years of Indian artistic expression, craftsmanship and culture.</p><button className="text-button reveal delay-three" onClick={onBegin}>BEGIN THE JOURNEY <span>→</span></button></div>
    <div className="landing-foot"><span>01 / 07</span><span>SCROLL TO EXPLORE</span><span>INDIA / 2600 BCE — 1947</span></div>
  </section>
}

function Progress({ selected }) { return <div className="progress-wrap"><span>2600 BCE</span><div className="progress-line"><i style={{ left: `${selected * 16.66}%` }} /></div><span>1947</span></div> }

function Timeline({ onEra }) {
  const [selected, setSelected] = useState(0)
  const choose = (index) => { setSelected(index); onEra(eras[index], index) }
  return <section className="timeline-view"><div className="view-intro"><p className="kicker">THE MASTER TIMELINE / 01—07</p><h1>Five thousand years,<br /><em>in motion.</em></h1><p>Move through the material, spiritual, and political worlds that shaped Indian art. Select an era to enter its gallery.</p></div><Progress selected={selected} /><div className="timeline-scroll"><div className="timeline-track">{eras.map((era, index) => <button key={era.id} className={`era-node ${selected === index ? 'selected' : ''}`} onMouseEnter={() => setSelected(index)} onFocus={() => setSelected(index)} onClick={() => choose(index)}><span className="node-dot" /><span className="era-number">{era.number}</span><span className="era-name">{era.title}</span><span className="era-date">{era.dates}</span><Image src={era.previewImage} title={era.title} alt="" /></button>)}</div></div><div className="timeline-note"><span>SELECT AN ERA</span><span className="line" /><span>CLICK TO ENTER GALLERY →</span></div><Ending onTimeline={() => choose(0)} /></section>
}

function EraGallery({ era, eraIndex, onBack, onArtifact, onEra }) {
  return <section className="gallery-view"><button className="back-link" onClick={onBack}>← BACK TO TIMELINE</button><div className="gallery-heading"><p className="kicker">ERA {era.number} / 07</p><h1>{era.title}</h1><p className="gallery-date">{era.dates}</p><p>{era.description}</p></div><div className="art-grid">{era.artifacts.map((artifact, index) => <button key={artifact.id} className={`art-tile tile-${index + 1}`} onClick={() => onArtifact(artifact, index)}><div className="tile-image"><Image src={artifact.image} alt={artifact.title} title={artifact.title} /></div><div className="tile-meta"><span>0{index + 1}</span><strong>{artifact.title}</strong><small>{artifact.date} / {artifact.tradition}</small></div></button>)}</div><div className="gallery-controls"><button onClick={() => onEra(eras[(eraIndex + 6) % 7], (eraIndex + 6) % 7)}>← PREVIOUS ERA</button><button onClick={() => onEra(eras[(eraIndex + 1) % 7], (eraIndex + 1) % 7)}>NEXT ERA →</button></div></section>
}

function ArtifactDetail({ era, artifact, artifactIndex, onBack, onArtifact }) {
  const [modal, setModal] = useState(false); const [closer, setCloser] = useState(false)
  const go = (offset) => { const next = (artifactIndex + offset + era.artifacts.length) % era.artifacts.length; onArtifact(era.artifacts[next], next) }
  useEffect(() => { window.scrollTo(0, 0) }, [artifact])
  return <section className="detail-view"><div className="crumbs">KĀLA / {era.number} / {era.title.toUpperCase()} / <b>{artifact.title.toUpperCase()}</b></div><div className="detail-layout"><div className="detail-image-wrap"><Image src={artifact.image} alt={artifact.title} title={artifact.title} onClick={() => setModal(true)} /><button className="closer-button" onClick={() => setCloser(!closer)}>LOOK CLOSER <span>{closer ? '−' : '+'}</span></button>{closer && <div className="closer-note">{artifact.lookCloser}</div>}</div><article className="detail-copy"><p className="kicker">{artifact.tradition}</p><h1>{artifact.title}</h1><p className="detail-date">{artifact.date}</p><p className="origin">{artifact.origin}</p><DetailSection title="THE STORY" text={artifact.story} /><DetailSection title="THE CRAFT" text={artifact.craft} /><DetailSection title="HISTORICAL CONTEXT" text={artifact.historicalContext} /><DetailSection title="WHY IT MATTERS" text={artifact.whyItMatters} /><div className="facts"><h2>QUICK FACTS</h2>{Object.entries(artifact.facts).map(([key, value]) => <div key={key}><span>{key}</span><b>{value}</b></div>)}</div></article></div><div className="artifact-controls"><button onClick={() => go(-1)}>← PREVIOUS ARTIFACT</button><button onClick={onBack}>BACK TO ERA</button><button onClick={() => go(1)}>NEXT ARTIFACT →</button></div>{modal && <div className="modal" role="dialog" aria-modal="true" onClick={() => setModal(false)}><button aria-label="Close image" onClick={() => setModal(false)}>×</button><Image src={artifact.image} alt={artifact.title} title={artifact.title} /></div>}</section>
}

function DetailSection({ title, text }) { return <section className="detail-section"><h2>{title}</h2><p>{text}</p></section> }
function Ending({ onTimeline }) { return <><section className="ending"><p className="kicker">THE JOURNEY CONTINUES</p><h2>5,000 YEARS<br /><em>OF INDIAN ART</em></h2><p>Different kingdoms. Different beliefs. Different materials. One extraordinary artistic journey.</p><div className="ending-stats"><span><b>7</b> ERAS</span><span><b>20+</b> ARTIFACTS</span><span><b>5,000</b> YEARS</span></div><button className="text-button" onClick={onTimeline}>REVISIT THE TIMELINE →</button></section><section id="sources" className="sources"><p className="kicker">FURTHER LOOKING</p><h2>SOURCES &amp; REFERENCES</h2><div>{sources.map((source) => <span key={source}>{source}</span>)}</div></section></> }

function App() {
  const [view, setView] = useState('landing'); const [era, setEra] = useState(null); const [eraIndex, setEraIndex] = useState(0); const [artifact, setArtifact] = useState(null); const [artifactIndex, setArtifactIndex] = useState(0)
  const begin = () => { setView('timeline'); window.scrollTo(0, 0) }
  const selectEra = (nextEra, index) => { setEra(nextEra); setEraIndex(index); setView('era'); window.scrollTo(0, 0) }
  const selectArtifact = (nextArtifact, index) => { setArtifact(nextArtifact); setArtifactIndex(index); setView('artifact'); window.scrollTo(0, 0) }
  const timeline = () => { setView('timeline'); window.scrollTo(0, 0) }
  return <div className={`app view-${view}`}><Header view={view} onTimeline={timeline} onHome={() => setView('landing')} />{view === 'landing' && <Landing onBegin={begin} />}{view === 'timeline' && <Timeline onEra={selectEra} />}{view === 'era' && <EraGallery era={era} eraIndex={eraIndex} onBack={timeline} onArtifact={selectArtifact} onEra={selectEra} />}{view === 'artifact' && <ArtifactDetail era={era} artifact={artifact} artifactIndex={artifactIndex} onBack={() => setView('era')} onArtifact={selectArtifact} />}</div>
}

export default App
