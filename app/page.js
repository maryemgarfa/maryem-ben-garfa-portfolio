'use client'
import { useEffect, useState } from 'react'
import { EMAIL, LINKEDIN, GITHUB, CVS, asset, PROJECTS } from '../lib/data'
import { Icon } from '../components/Icons'

const IDS = ['top', 'about', 'projets', 'competences', 'experience', 'education', 'contact']
const TECH = { wordpress: 'WordPress', prestashop: 'PrestaShop', react: 'React', shopify: 'Shopify', webapp: 'Web App' }

// Tous les textes de la maquette, en 3 langues
const M = {
  en: {
    nav: ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Education', 'Contact'],
    hi: "Hi, I'm", name: 'Maryem Ben Garfa', role: 'Computer Engineer',
    tags: ['Software Development', 'Web & E-commerce', 'Problem Solving'], badge: ['Dream', 'Build', 'Improve'],
    view: 'View My Projects', cv: 'Download CV',
    aboutT: ['About', 'Me'], about: ["I'm a ", 'Computer Engineer', ' passionate about building scalable web applications and learning new technologies. With a strong background in software development, I\u2019m also interested in IT systems, networks and cloud.'],
    love: 'I love turning ideas into real solutions.', degree: ['Engineering Degree', 'ESPRIT'], place: 'Mornag, Tunisia',
    skillsT: ['Technical', 'Skills'],
    skills: [['Front-end', 'React, Next.js, JavaScript, HTML, CSS'], ['Back-end', 'Node.js, NestJS, Express, Python'], ['Databases', 'PostgreSQL, MongoDB, MySQL'], ['Systems & Networks', 'Networking Basics, Windows & Linux'], ['Cloud & DevOps', 'Docker, Cloud Fundamentals']],
    projT: ['My', 'Projects'], all: 'Explore All', less: 'Show Less',
    feat: [['MyDoctorTN', 'Medical Appointment Platform', ['Next.js', 'NestJS']], ['Task Manager App', 'React \u00b7 Node.js', ['React', 'MongoDB']], ['Lucea & Amessia', 'E-commerce Websites', ['WordPress', 'WooCommerce']], ['ARTAVENUE', 'Marketplace Shopify', ['Shopify', 'Dawn']]],
    expT: 'Experience', exp: [['Tanitoss \u2014 D\u00e9veloppeuse Web & E-commerce', '06/2022 \u2013 06/2026'], ['BMERCE \u2014 D\u00e9veloppeuse Full-Stack (PFE)', '02/2026 \u2013 08/2026'], ['WeReact \u2014 Developer Intern', '01/2020 \u2013 02/2020'], ['Managys \u2014 Computer Science Intern', '01/2018 \u2013 02/2018']],
    eduT: 'Education', edu: [["Dipl\u00f4me d'Ing\u00e9nieur en Informatique", 'ESPRIT \u2013 Mention Bien (Nov. 2026)'], ['Licence Appliqu\u00e9e en D\u00e9veloppement des Syst\u00e8mes d\u2019Information', 'ISET Zaghouan (2020)']],
    learn: 'Always learning...', learnSub: 'Exploring new technologies and improving my skills.',
    connT: ['Let\u2019s', 'Connect !'], conn: 'Feel free to reach out for collaboration or opportunities.', contact: 'Contact Me',
    rights: 'All rights reserved.', top: 'Back to top', visit: 'Visit',
  },
  fr: {
    nav: ['Accueil', '\u00c0 propos', 'Projets', 'Comp\u00e9tences', 'Exp\u00e9rience', 'Formation', 'Contact'],
    hi: 'Salut, je suis', name: 'Maryem Ben Garfa', role: 'Ing\u00e9nieure Informatique',
    tags: ['D\u00e9veloppement logiciel', 'Web & E-commerce', 'R\u00e9solution de probl\u00e8mes'], badge: ['R\u00eave', 'Cr\u00e9e', 'Progresse'],
    view: 'Voir mes projets', cv: 'T\u00e9l\u00e9charger mon CV',
    aboutT: ['\u00c0 propos', 'de moi'], about: ['Je suis ', 'ing\u00e9nieure informatique', ' passionn\u00e9e par la cr\u00e9ation d\u2019applications web \u00e9volutives et l\u2019apprentissage de nouvelles technologies. Avec une solide base en d\u00e9veloppement logiciel, je m\u2019int\u00e9resse aussi aux syst\u00e8mes informatiques, aux r\u00e9seaux et au cloud.'],
    love: 'J\u2019aime transformer les id\u00e9es en vraies solutions.', degree: ['Dipl\u00f4me d\u2019ing\u00e9nieur', 'ESPRIT'], place: 'Mornag, Tunisie',
    skillsT: ['Comp\u00e9tences', 'techniques'],
    skills: [['Front-end', 'React, Next.js, JavaScript, HTML, CSS'], ['Back-end', 'Node.js, NestJS, Express, Python'], ['Bases de donn\u00e9es', 'PostgreSQL, MongoDB, MySQL'], ['Syst\u00e8mes & R\u00e9seaux', 'Notions de r\u00e9seaux, Windows & Linux'], ['Cloud & DevOps', 'Docker, notions du Cloud']],
    projT: ['Mes', 'Projets'], all: 'Voir tout', less: 'Voir moins',
    feat: [['MyDoctorTN', 'Plateforme de rendez-vous m\u00e9dicaux', ['Next.js', 'NestJS']], ['Task Manager App', 'React \u00b7 Node.js', ['React', 'MongoDB']], ['Lucea & Amessia', 'Sites e-commerce', ['WordPress', 'WooCommerce']], ['ARTAVENUE', 'Marketplace Shopify', ['Shopify', 'Dawn']]],
    expT: 'Exp\u00e9rience', exp: [['Tanitoss \u2014 D\u00e9veloppeuse Web & E-commerce', '06/2022 \u2013 06/2026'], ['BMERCE \u2014 D\u00e9veloppeuse Full-Stack (PFE)', '02/2026 \u2013 08/2026'], ['WeReact \u2014 Stagiaire d\u00e9veloppeuse', '01/2020 \u2013 02/2020'], ['Managys \u2014 Stagiaire en informatique', '01/2018 \u2013 02/2018']],
    eduT: 'Formation', edu: [["Dipl\u00f4me d'Ing\u00e9nieur en Informatique", 'ESPRIT \u2013 Mention Bien (nov. 2026)'], ['Licence Appliqu\u00e9e en D\u00e9veloppement des Syst\u00e8mes d\u2019Information', 'ISET Zaghouan (2020)']],
    learn: 'Toujours en apprentissage...', learnSub: 'J\u2019explore de nouvelles technologies et j\u2019am\u00e9liore mes comp\u00e9tences.',
    connT: ['Restons', 'connect\u00e9s !'], conn: 'N\u2019h\u00e9sitez pas \u00e0 me contacter pour une collaboration ou une opportunit\u00e9.', contact: 'Me contacter',
    rights: 'Tous droits r\u00e9serv\u00e9s.', top: 'Haut de page', visit: 'Visiter',
  },
  ar: {
    nav: ['\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629', '\u0646\u0628\u0630\u0629', '\u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639', '\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062a', '\u0627\u0644\u062e\u0628\u0631\u0629', '\u0627\u0644\u062a\u0639\u0644\u064a\u0645', '\u062a\u0648\u0627\u0635\u0644'],
    hi: '\u0645\u0631\u062d\u0628\u064b\u0627\u060c \u0623\u0646\u0627', name: '\u0645\u0631\u064a\u0645 \u0628\u0646 \u062c\u0631\u0641\u0629', role: '\u0645\u0647\u0646\u062f\u0633\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u064a\u0629',
    tags: ['\u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0628\u0631\u0645\u062c\u064a\u0627\u062a', '\u0627\u0644\u0648\u064a\u0628 \u0648\u0627\u0644\u062a\u062c\u0627\u0631\u0629 \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629', '\u062d\u0644 \u0627\u0644\u0645\u0634\u0643\u0644\u0627\u062a'], badge: ['\u0627\u062d\u0644\u0645', '\u0627\u0628\u0646\u0650', '\u062a\u0637\u0648\u0651\u0631'],
    view: '\u0627\u0633\u062a\u0639\u0631\u0636 \u0645\u0634\u0627\u0631\u064a\u0639\u064a', cv: '\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0633\u064a\u0631\u0629 \u0627\u0644\u0630\u0627\u062a\u064a\u0629',
    aboutT: ['\u0646\u0628\u0630\u0629', '\u0639\u0646\u0651\u064a'], about: ['\u0623\u0646\u0627 ', '\u0645\u0647\u0646\u062f\u0633\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u064a\u0629', ' \u0623\u062d\u0628 \u0628\u0646\u0627\u0621 \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0648\u064a\u0628 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062a\u0648\u0633\u0639 \u0648\u062a\u0639\u0644\u0651\u0645 \u062a\u0642\u0646\u064a\u0627\u062a \u062c\u062f\u064a\u062f\u0629. \u0644\u062f\u064a \u062e\u0644\u0641\u064a\u0629 \u0642\u0648\u064a\u0629 \u0641\u064a \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0628\u0631\u0645\u062c\u064a\u0627\u062a\u060c \u0648\u0623\u0647\u062a\u0645 \u0623\u064a\u0636\u064b\u0627 \u0628\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062a\u064a\u0629 \u0648\u0627\u0644\u0634\u0628\u0643\u0627\u062a \u0648\u0627\u0644\u0633\u062d\u0627\u0628\u0629.'],
    love: '\u0623\u062d\u0628 \u062a\u062d\u0648\u064a\u0644 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0625\u0644\u0649 \u062d\u0644\u0648\u0644 \u062d\u0642\u064a\u0642\u064a\u0629.', degree: ['\u0634\u0647\u0627\u062f\u0629 \u0645\u0647\u0646\u062f\u0633', 'ESPRIT'], place: '\u0627\u0644\u0645\u0631\u0646\u0627\u0642\u060c \u062a\u0648\u0646\u0633',
    skillsT: ['\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062a', '\u0627\u0644\u062a\u0642\u0646\u064a\u0629'],
    skills: [['\u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629', 'React, Next.js, JavaScript, HTML, CSS'], ['\u0627\u0644\u0648\u0627\u062c\u0647\u0629 \u0627\u0644\u062e\u0644\u0641\u064a\u0629', 'Node.js, NestJS, Express, Python'], ['\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a', 'PostgreSQL, MongoDB, MySQL'], ['\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0648\u0627\u0644\u0634\u0628\u0643\u0627\u062a', '\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0634\u0628\u0643\u0627\u062a\u060c Windows \u0648 Linux'], ['\u0627\u0644\u0633\u062d\u0627\u0628\u0629 \u0648 DevOps', 'Docker\u060c \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0633\u062d\u0627\u0628\u0629']],
    projT: ['\u0645\u0634\u0627\u0631\u064a\u0639\u064a', ''], all: '\u0639\u0631\u0636 \u0627\u0644\u0643\u0644', less: '\u0639\u0631\u0636 \u0623\u0642\u0644',
    feat: [['MyDoctorTN', '\u0645\u0646\u0635\u0629 \u0645\u0648\u0627\u0639\u064a\u062f \u0637\u0628\u064a\u0629', ['Next.js', 'NestJS']], ['Task Manager App', 'React \u00b7 Node.js', ['React', 'MongoDB']], ['Lucea & Amessia', '\u0645\u0648\u0627\u0642\u0639 \u062a\u062c\u0627\u0631\u0629 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629', ['WordPress', 'WooCommerce']], ['ARTAVENUE', 'Marketplace Shopify', ['Shopify', 'Dawn']]],
    expT: '\u0627\u0644\u062e\u0628\u0631\u0629', exp: [['Tanitoss \u2014 \u0645\u0637\u0648\u0631\u0629 \u0648\u064a\u0628 \u0648\u062a\u062c\u0627\u0631\u0629 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629', '06/2022 \u2013 06/2026'], ['BMERCE \u2014 \u0645\u0637\u0648\u0631\u0629 Full-Stack (PFE)', '02/2026 \u2013 08/2026'], ['WeReact \u2014 \u0645\u062a\u062f\u0631\u0628\u0629 \u0645\u0637\u0648\u0631\u0629', '01/2020 \u2013 02/2020'], ['Managys \u2014 \u0645\u062a\u062f\u0631\u0628\u0629 \u0641\u064a \u0627\u0644\u0625\u0639\u0644\u0627\u0645\u064a\u0629', '01/2018 \u2013 02/2018']],
    eduT: '\u0627\u0644\u062a\u0639\u0644\u064a\u0645', edu: [['\u0634\u0647\u0627\u062f\u0629 \u0645\u0647\u0646\u062f\u0633 \u0641\u064a \u0627\u0644\u0625\u0639\u0644\u0627\u0645\u064a\u0629', 'ESPRIT \u2013 \u0645\u0644\u0627\u062d\u0638\u0629 \u062d\u0633\u0646 (\u0646\u0648\u0641\u0645\u0628\u0631 2026)'], ['\u0625\u062c\u0627\u0632\u0629 \u062a\u0637\u0628\u064a\u0642\u064a\u0629 \u0641\u064a \u062a\u0637\u0648\u064a\u0631 \u0646\u0638\u0645 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062a', 'ISET \u0632\u063a\u0648\u0627\u0646 (2020)']],
    learn: '\u0623\u062a\u0639\u0644\u0651\u0645 \u062f\u0627\u0626\u0645\u064b\u0627...', learnSub: '\u0623\u0633\u062a\u0643\u0634\u0641 \u062a\u0642\u0646\u064a\u0627\u062a \u062c\u062f\u064a\u062f\u0629 \u0648\u0623\u0637\u0648\u0651\u0631 \u0645\u0647\u0627\u0631\u0627\u062a\u064a.',
    connT: ['\u0644\u0646\u062a\u0648\u0627\u0635\u0644 !'], conn: '\u0644\u0627 \u062a\u062a\u0631\u062f\u062f \u0641\u064a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0644\u0644\u062a\u0639\u0627\u0648\u0646 \u0623\u0648 \u0644\u0644\u0641\u0631\u0635.', contact: '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u064a',
    rights: '\u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.', top: '\u0625\u0644\u0649 \u0627\u0644\u0623\u0639\u0644\u0649', visit: '\u0632\u064a\u0627\u0631\u0629',
  },
}
const FEAT_IMG = ['/projects/mockup-mydoctor.png', '/projects/mockup-taskmanager.png', '/projects/mockup-lucea-amessia.png', '/projects/mockup-artavenue.png']
const SKILL_COL = ['green', 'purple', 'yellow', 'green', 'purple']

const P = { // icônes (trait)
  laptop: <><rect x="4" y="4" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /><circle cx="12" cy="12" r="6.5" /></>,
  db: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  server: <><rect x="3" y="3" width="18" height="7" rx="1.5" /><rect x="3" y="14" width="18" height="7" rx="1.5" /><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" /></>,
  cloud: <><path d="M6.5 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.4 9.5 4.3 4.3 0 0 1 17.5 18" /><path d="M12 21v-8M9 15.5l3-3 3 3" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.5V16c3 2.6 9 2.6 12 0v-4.5M22 9v6" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  case: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3M3 13h18" /></>,
  down: <><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></>,
  arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
  code: <><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
  star: <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor" />,
  up: <path d="M12 20V5M6 11l6-6 6 6" />,
}
function G({ n, s = 24, fill }) {
  return <svg className="ico" width={s} height={s} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>
}
const Stroke = () => <svg className="stroke" viewBox="0 0 120 14" aria-hidden="true"><path d="M2 11C25 4 55 3 118 6M20 12c25-4 50-4 78-2" fill="none" stroke="#151515" strokeWidth="4" strokeLinecap="round" /></svg>
const Rays = () => <svg className="rays" viewBox="0 0 50 40" aria-hidden="true"><path d="M4 6l8 20M20 3l18 12M30 30l16 3" stroke="#151515" strokeWidth="4" strokeLinecap="round" fill="none" /></svg>
const Ast = () => <svg className="ast" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" stroke="#4fd37e" strokeWidth="3.6" strokeLinecap="round" /></svg>

function Thumb({ src, name }) {
  const [bad, setBad] = useState(!src)
  return bad ? <div className="thumb ph">{name}</div> : <img className="thumb" src={asset(src)} alt={name} loading="lazy" onError={() => setBad(true)} />
}

export default function Home() {
  const [lang, setLang] = useState('en'), [active, setActive] = useState('top'), [showAll, setShowAll] = useState(false)
  useEffect(() => { try { const l = localStorage.getItem('lang'); if (l && M[l]) setLang(l) } catch {} }, [])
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
  const t = M[lang], cv = CVS[lang] || CVS.en
  const cards = showAll
    ? PROJECTS.map(p => ({ name: p.name, sub: p.label || TECH[p.tech], tags: (p.tags || []).slice(0, 2), img: p.image, link: p.link }))
    : t.feat.map(([name, sub, tags], i) => ({ name, sub, tags, img: FEAT_IMG[i] }))
  return (<>
    <a className="skip" href="#projets">Skip</a>
    <header className="nav">
      <a className="logo" href="#top" aria-label="MBG">MBG.<Ast /></a>
      <nav aria-label="Navigation">{t.nav.map((n, i) => <a key={n} href={'#' + IDS[i]} className={active === IDS[i] ? 'act' : ''}>{n}</a>)}</nav>
      <div className="langs">{[['fr', 'FR'], ['en', 'EN'], ['ar', '\u0639\u0631\u0628\u064a']].map(([c, n]) =>
        <button key={c} className={lang === c ? 'on' : ''} onClick={() => setLang(c)} aria-pressed={lang === c}>{n}</button>)}</div>
    </header>
    <main>
      <section className="hero" id="top">
        <div className="hero-txt">
          <h1>{t.hi}<br /><span className="hl">{t.name}</span></h1>
          <p className="role">{t.role}</p>
          <p className="tags">{t.tags.map((x, i) => <span key={x}>{i > 0 && <i>{'\u00b7'}</i>}{x}</span>)}</p>
          <div className="row">
            <a className="btn dark" href="#projets"><b>{'</>'}</b>{t.view}<G n="arrow" s={18} /></a>
            <a className="btn" href={asset(cv)} download><G n="down" s={18} />{t.cv}</a>
          </div>
        </div>
        <div className="art">
          <img src={asset('/art/hero-maquette.png')} alt="" />
          {lang !== 'en' && <div className="badge2" aria-hidden="true">{t.badge.map(w => <b key={w}>{w}</b>)}</div>}
        </div>
      </section>

      <div className="bento">
        <section id="about" className="about">
          <div className="abt-title"><h2>{t.aboutT.map(w => <span key={w}>{w}</span>)}</h2><Stroke /><svg className="spark" viewBox="0 0 24 24"><path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z" fill="#151515" /></svg></div>
          <div className="abt-txt"><p>{t.about[0]}<b>{t.about[1]}</b>{t.about[2]}</p><p className="love"><b>{t.love}</b> {'\u263a'}</p></div>
          <ul className="abt-info"><Rays />
            <li><G n="cap" s={28} /><span>{t.degree[0]}<br />{t.degree[1]}</span></li>
            <li><G n="pin" s={28} /><span>{t.place}</span></li>
            <li><G n="mail" s={28} /><span>{EMAIL}</span></li></ul>
        </section>

        <section id="competences" className="skills">
          <div className="tile yellow ttl"><h2>{t.skillsT.map(w => <span key={w}>{w}</span>)}</h2>
            <svg className="curl" viewBox="0 0 60 40"><path d="M4 6c8 22 24 28 46 22M40 20l10 8-12 6" fill="none" stroke="#151515" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          {t.skills.map(([h, d], i) => (
            <div key={h} className={'tile ' + SKILL_COL[i]}><G n={['laptop', 'gear', 'db', 'server', 'cloud'][i]} s={34} /><h3>{h}</h3><p>{d}</p></div>))}
        </section>

        <section id="projets" className="projects">
          <div className="grid">
            <div className="ptitle"><h2>{t.projT.map(w => <span key={w}>{w}</span>)}</h2><Stroke />
              <button className="btn sm" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>{showAll ? t.less : t.all}<G n="arrow" s={16} /></button></div>
            {cards.map(c => (
              <article className="card" key={c.name}>
                <Thumb src={c.img} name={c.name} />
                <div className="cbody"><h3>{c.name}</h3><small>{c.sub}</small>
                  <ul className="pills">{c.tags.map((x, i) => <li key={x} className={i ? 'p2' : 'p1'}>{x}</li>)}</ul>
                  {showAll && c.link && <a className="visit" href={c.link} target="_blank" rel="noopener noreferrer">{t.visit} {'\u2192'}</a>}</div>
              </article>))}
          </div>
        </section>

        <div className="trio">
          <section className="box" id="experience"><h2><G n="case" s={30} fill />{t.expT}</h2>
            <ul className="time">{t.exp.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul></section>
          <section className="box" id="education"><h2><G n="cap" s={30} fill />{t.eduT}</h2>
            <ul className="time">{t.edu.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul>
            <p className="learn"><G n="star" s={18} fill />{t.learn}</p><p className="learn-sub">{t.learnSub}</p></section>
          <section className="box green" id="contact"><Rays />
            <h2>{t.connT.map(w => <span key={w}>{w}</span>)}</h2><p>{t.conn}</p>
            <a className="btn dark" href={'mailto:' + EMAIL}>{t.contact}<G n="arrow" s={16} /></a>
            <div className="social">
              {GITHUB && <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" size={22} /></a>}
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={22} /></a>
              <a href={'mailto:' + EMAIL} aria-label="E-mail"><G n="mail" s={22} /></a></div></section>
        </div>
      </div>
    </main>
    <footer><span>{'\u00a9'} 2026 Maryem Ben Garfa. {t.rights}</span><span className="mid"><i />Code {'\u00b7'} Learn {'\u00b7'} Grow<i /></span><a href="#top"><G n="up" s={18} />{t.top}</a></footer>
  </>)
}