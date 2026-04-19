import Link from 'next/link';
import Footer from '../components/Footer';

export const metadata = {
  title: 'PROJECT G — defence Intelligence System',
  description: 'AI-powered defence intelligence: deepfake detection, misinformation analysis, and tactical planning.',
};

const MODULES = [
  {
    num: '01',
    title: 'VISUAL INTELLIGENCE',
    desc: 'Forensic deepfake detection. Identifies AI-generated image manipulation patterns for battlefield intel validation.',
    tag: 'IMAGE ANALYSIS',
    tagClass: 'tag-cyan',
    href: '/module01',
  },
  {
    num: '02',
    title: 'TEXTUAL INTELLIGENCE',
    desc: 'Fake news and propaganda detection. Evaluates misinformation, psychological operations, and narrative manipulation.',
    tag: 'NEWS / ARTICLE',
    tagClass: 'tag-amber',
    href: '/module02',
  },
  {
    num: '03',
    title: 'TACTICAL RESPONSE',
    desc: 'Counter-asset planning. Input enemy military assets to receive real-world counter-systems and engagement strategies.',
    tag: 'ASSETS / STRATEGY',
    tagClass: 'tag-red',
    href: '/module03',
  },
];

const STATUS_ROWS = [
  { label: '► MODULE 01', value: 'READY', note: '— Deepfake Visual Analysis', cls: 'ready' },
  { label: '► MODULE 02', value: 'READY', note: '— Misinformation Detection', cls: 'ready' },
  { label: '► MODULE 03', value: 'READY', note: '— Tactical Counter Planning', cls: 'ready' },
  { label: '► CLASSIFICATION', value: 'RESTRICTED', note: '— AUTHORIZED USE ONLY', cls: 'warning' },
];

export default function HomePage() {
  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="home-hero">
        <div className="home-hero-title">PROJECT G</div>
        <div className="home-hero-sub">defence INTELLIGENCE SYSTEM — OVERVIEW</div>
        <Link href="/module01" className="home-hero-cta">
          ▶ INITIALIZE SYSTEM
        </Link>
      </div>

      <div className="page-content" style={{ paddingTop: 0 }}>
        <hr className="page-divider" />

        {/* Module cards */}
        <div className="module-grid">
          {MODULES.map((mod) => (
            <Link key={mod.num} href={mod.href} className="module-card">
              <div className="module-card-number">{mod.num}</div>
              <div className="module-card-title">{mod.title}</div>
              <div className="module-card-desc">{mod.desc}</div>
              <span className={`module-tag ${mod.tagClass}`}>{mod.tag}</span>
            </Link>
          ))}
        </div>

        {/* System status */}
        <div className="status-panel">
          <div className="status-panel-title">SYSTEM OPERATIONAL STATUS</div>
          {STATUS_ROWS.map((row, i) => (
            <div className="status-row" key={i}>
              <span className="status-label">{row.label}</span>
              <span className={`status-value ${row.cls}`}>{row.value}</span>
              <span style={{ color: 'var(--dim)', fontSize: 11 }}>{row.note}</span>
            </div>
          ))}
        </div>

        {/* Info grid removed per request */}
      </div>

      <Footer />
    </div>
  );
}
