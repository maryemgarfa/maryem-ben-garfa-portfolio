'use client'
import { useEffect, useState } from 'react'
import { T, EMAIL, LINKEDIN, GITHUB, CVS, WHATSAPP, WHATSAPP_LABEL, asset, PROJECTS, EXP, SKILLS } from '../lib/data'
import { Icon } from '../components/Icons'
const IDS = ['top', 'about', 'projets', 'competences', 'parcours', 'contact']
const COL = ['yellow', 'green', 'purple']
const TECH = { wordpress: 'WordPress', prestashop: 'PrestaShop', react: 'React', shopify: 'Shopify', webapp: 'Web App' }
const EDU = {
  en: ['Education', [['Engineering Degree in Software Engineering', 'ESPRIT — 2022–2026'], ["Applied Bachelor's in Information Systems", 'ISET Zaghouan — 2020']], 'Always learning…'],
  fr: ['Formation', [["Diplôme d'ingénieur en Génie Logiciel", 'ESPRIT — 2022–2026'], ["Licence appliquée en Systèmes d'Information", 'ISET Zaghouan — 2020']], 'Toujours en apprentissage…'],
  ar: ['التعليم', [['شهادة مهندس في هندسة البرمجيات', 'ESPRIT — 2022–2026'], ['إجازة تطبيقية في نظم المعلومات', 'ISET زغوان — 2020']], 'أتعلّم دائمًا…'],
}
const BADGE = { en: ['Dream', 'Build', 'Improve'], fr: ['Rêve', 'Crée', 'Progresse'], ar: ['احلم', 'ابنِ', 'تطوّر'] }

function Thumb({ src, name }) {
  const [bad, setBad] = useState(!src)
  return bad ? <div className="thumb ph">{name}</div> : <img className="thumb" src={asset(src)} alt={name} loading="lazy" onError={() => setBad(true)} />
}
function Laptop() {
  return (
    <svg className="laptop" viewBox="0 0 420 330" aria-hidden="true">
      <polygon points="120,10 400,60 330,320 40,260" fill="#c7b2ee" stroke="#111" strokeWidth="3" />
      <g stroke="#111" strokeWidth="4" strokeLinejoin="round">
        <polygon points="110,70 300,45 330,190 130,215" fill="#fff" /><polygon points="122,82 290,60 316,180 140,201" fill="#111" />
        <polygon points="70,230 130,215 330,190 380,250 120,285" fill="#e9e4d6" />
      </g>
      <text x="205" y="148" fontSize="46" fontWeight="700" fill="#fff" textAnchor="middle" transform="rotate(-8 205 130)">{'</>'}</text>
    </svg>)
}
function Social() {
  return (
    <div className="social">
      <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
      {GITHUB && <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>}
      <a href={'mailto:' + EMAIL} aria-label="E-mail"><Icon name="mail" /></a>
      <a href={'https://wa.me/' + WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp ' + WHATSAPP_LABEL}><Icon name="whatsapp" /></a>
    </div>)
}

export default function Home() {
  const [lang, setLang] = useState('en'), [active, setActive] = useState('top'), [showAll, setShowAll] = useState(false)
  useEffect(() => { try { const l = localStorage.getItem('lang'); if (l && T[l]) setLang(l) } catch {} }, [])
  useEffect(() => {
    const d = document.documentElement
    d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    IDS.forEach(id => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  const t = T[lang], cv = CVS[lang] || CVS.en
  const [role, ...rest] = t.role.split(' | ')
  const [eduT, edu, learn] = EDU[lang]
  const list = showAll ? PROJECTS : PROJECTS.filter(p => p.featured).slice(0, 4)
  return (<>
    <a className="skip" href="#projets">{t.skip}</a>
    <header className="nav">
      <a className="logo" href="#top">MBG<span>✳</span></a>
      <nav aria-label="Navigation">{t.nav.map((n, i) => <a key={n} href={'#' + IDS[i]} className={active === IDS[i] ? 'act' : ''}>{n}</a>)}</nav>
      <div className="langs">{[['fr', 'FR'], ['en', 'EN'], ['ar', 'عربي']].map(([c, n]) =>
        <button key={c} className={lang === c ? 'on' : ''} onClick={() => setLang(c)} aria-pressed={lang === c}>{n}</button>)}</div>
    </header>
    <main>
      <section className="hero" id="top">
        <div>
          <h1>{t.hi}<br /><span className="hl">Maryem Ben Garfa</span></h1>
          <p className="role">{role}</p>
          <p className="tags">{rest.join(' · ')}</p>
          <p className="lead">{t.intro}</p>
          <div className="row">
            <a className="btn dark" href="#projets"><Icon name="folder" size={18} />{t.cta[0]}<Icon name="arrow" size={18} /></a>
            <a className="btn" href={asset(cv)} download><Icon name="download" size={18} />{t.cv}</a>
          </div>
        </div>
        <div className="art"><Laptop /><div className="badge">{BADGE[lang].map(w => <b key={w}>{w}</b>)}</div></div>
      </section>

      <section id="about" className="about">
        <div className="abt-title green"><h2>{t.aboutLabel}</h2></div>
        <div className="abt-txt"><h3>{t.aboutTitle}</h3>{t.about.map(x => <p key={x}>{x}</p>)}</div>
        <ul className="abt-info"><li><Icon name="pin" size={22} />{t.foot}</li><li><Icon name="mail" size={22} />{EMAIL}</li><li><Icon name="whatsapp" size={22} />{WHATSAPP_LABEL}</li></ul>
      </section>

      <section id="competences" className="skills">
        <div className="tile yellow big"><h2>{t.skillsTitle}</h2></div>
        {SKILLS.slice(0, 5).map((s, i) => (
          <div key={s.l.en} className={'tile ' + COL[(i + 1) % 3]}><h3>{s.l[lang]}</h3><p>{s.v.slice(0, 4).join(', ')}</p></div>))}
      </section>

      <section id="projets">
        <div className="grid">
          <div className="tile ptitle"><h2>{t.featTitle}</h2><button className="btn" onClick={() => setShowAll(!showAll)}>{showAll ? t.viewLess : t.viewAll}<Icon name="arrow" size={16} /></button></div>
          {list.map(p => (
            <article className="card" key={p.name}>
              <Thumb src={p.image} name={p.name} />
              <div className="cbody"><h3>{p.name}</h3><small>{p.label || TECH[p.tech]}</small>
                {p.desc && <p>{p.desc[lang]}</p>}
                {p.tags && <ul className="pills">{p.tags.map(x => <li key={x}>{x}</li>)}</ul>}
                {p.link && <a className="visit" href={p.link} target="_blank" rel="noopener noreferrer">{t.visit} →</a>}</div>
            </article>))}
        </div>
      </section>

      <section id="parcours" className="trio">
        <div className="box"><h2><Icon name="briefcase" size={26} />{t.expTitle}</h2>
          <ul className="time">{EXP.slice(0, 4).map(e => (
            <li key={e.org + e.date}><b>{e.org} — {e.title[lang]}</b><small>{e.date.replace('{now}', t.now)}</small></li>))}</ul></div>
        <div className="box"><h2>{eduT}</h2>
          <ul className="time">{edu.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul>
          <p className="learn">★ {learn}</p></div>
        <div className="box green" id="contact"><h2>{t.contactTitle}</h2><p>{t.contact}</p>
          <a className="btn dark" href={'mailto:' + EMAIL}>{t.mail}<Icon name="arrow" size={16} /></a><Social /></div>
      </section>
    </main>
    <footer><span>© 2026 Maryem Ben Garfa</span><span className="mid">Code · Learn · Grow</span><a href="#top">↑ {t.top}</a></footer>
  </>)
}