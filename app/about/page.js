import Footer from '../../components/Footer';

export const metadata = {
  title: 'About Developer — PROJECT G',
  description: 'Harish Singh — AI and Data Science Engineer, developer of PROJECT G defence Intelligence System.',
};

const SKILLS = [
  {
    title: 'AI & MACHINE LEARNING',
    items: [
      { name: 'Deep Learning', pct: 92 },
      { name: 'Computer Vision', pct: 88 },
      { name: 'NLP / LLMs', pct: 90 },
      { name: 'Generative AI', pct: 85 },
    ],
  },
  {
    title: 'DATA SCIENCE',
    items: [
      { name: 'Python', pct: 95 },
      { name: 'Data Analysis', pct: 90 },
      { name: 'ML Pipelines', pct: 85 },
      { name: 'Visualization', pct: 82 },
    ],
  },
  {
    title: 'WEB & DEPLOYMENT',
    items: [
      { name: 'Next.js / React', pct: 80 },
      { name: 'API Design', pct: 85 },
      { name: 'Vercel / Cloud', pct: 83 },
      { name: 'Streamlit', pct: 90 },
    ],
  },
  {
    title: 'INTELLIGENCE SYSTEMS',
    items: [
      { name: 'Misinformation Detection', pct: 88 },
      { name: 'Deepfake Analysis', pct: 85 },
      { name: 'Tactical Modeling', pct: 80 },
      { name: 'Gemini / OpenAI APIs', pct: 92 },
    ],
  },
];

const PROJECTS = [
  {
    id: '01',
    title: 'PROJECT G',
    desc: 'defence Intelligence System with deepfake detection, fake news analysis, and tactical response planning powered by Gemini AI.',
    tags: ['Gemini API', 'Next.js', 'Computer Vision'],
    color: 'var(--cyan)',
    url: 'https://github.com/harishgurjar08/project-g-defence-intelligence',
  },
  {
    id: '02',
    title: 'RADIOLOGY AI',
    desc: 'LLM-powered radiology report simplifier that translates complex medical reports into patient-friendly summaries.',
    tags: ['LLM', 'NLP', 'Healthcare AI'],
    color: 'var(--amber)',
    url: 'https://github.com/harishgurjar08/radiology-ai-simplifier',
  },
  {
    id: '03',
    title: 'OBJECT DETECTION',
    desc: 'Real-time object detection system with corporate-level dashboard for monitoring and alerting.',
    tags: ['YOLO', 'OpenCV', 'Streamlit'],
    color: 'var(--red)',
    url: 'https://github.com/harishgurjar08/object-detection-dashboard',
  },
];

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <div className="page-content">
        {/* Header */}
        <div className="page-header">
          <h1>DEVELOPER PROFILE</h1>
          <div className="page-header-sub">CLASSIFIED · AUTHORIZED PERSONNEL ONLY</div>
        </div>
        <hr className="page-divider" />

        {/* Hero card */}
        <div className="about-hero">
          <img src="/profile.jpeg" alt="Harish Singh" className="about-avatar" style={{ objectFit: 'cover' }} />
          <div className="about-info">
            <div className="about-name">HARISH SINGH</div>
            <div className="about-role">AI &amp; DATA SCIENCE ENGINEER</div>
            <div className="about-links">
              <a
                className="about-link-btn"
                href="https://github.com/harishgurjar08"
                target="_blank"
                rel="noopener noreferrer"
                style={{ position: 'relative', zIndex: 10 }}
                id="link-github"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GITHUB
              </a>
              <a
                className="about-link-btn"
                href="https://linkedin.com/in/harishgurjar11"
                target="_blank"
                rel="noopener noreferrer"
                style={{ position: 'relative', zIndex: 10 }}
                id="link-linkedin"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LINKEDIN
              </a>
              <a
                className="about-link-btn"
                href="https://harish-portfolio-eta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ position: 'relative', zIndex: 10 }}
                id="link-portfolio"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                PORTFOLIO
              </a>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 9, letterSpacing: 3, color: 'var(--dim)', marginBottom: 20 }}>
            ► TECHNICAL SKILL SET
          </div>
          <div className="skill-grid">
            {SKILLS.map((group) => (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-title">{group.title}</div>
                {group.items.map(({ name, pct }) => (
                  <div className="skill-item" key={name}>
                    <span className="skill-name">{name}</span>
                    <div className="skill-bar-bg">
                      <div className="skill-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span style={{ fontSize: 10, color: 'var(--dim)', minWidth: 32, textAlign: 'right' }}>
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 9, letterSpacing: 3, color: 'var(--dim)', marginBottom: 20 }}>
            ► ACTIVE PROJECTS
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {PROJECTS.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'var(--panel)',
                  border: '1px solid var(--border)',
                  borderBottom: `2px solid ${p.color}`,
                  borderRadius: 2,
                  padding: '20px 18px',
                  textDecoration: 'none',
                  display: 'block',
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 10,
                }}
              >
                <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 28, fontWeight: 900, color: 'var(--green4)', marginBottom: 8 }}>
                  {p.id}
                </div>
                <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 10, letterSpacing: 2, color: p.color, marginBottom: 10 }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--dim)', lineHeight: 1.7, marginBottom: 14 }}>
                  {p.desc}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'Orbitron, monospace',
                        fontSize: 8,
                        letterSpacing: 1,
                        padding: '3px 8px',
                        border: `1px solid ${p.color}`,
                        color: p.color,
                        borderRadius: 1,
                        opacity: 0.7,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Status panel */}
        <div className="status-panel">
          <div className="status-panel-title">OPERATOR CLEARANCE LEVEL</div>
          {[
            { label: '► IDENTITY', value: 'HARISH SINGH', cls: 'ready' },
            { label: '► DESIGNATION', value: 'AI & DATA SCIENCE ENGINEER', cls: 'online' },
            { label: '► CLEARANCE', value: 'LEVEL 5 — PROJECT G DEVELOPER', cls: 'warning' },
            { label: '► SYSTEMS', value: 'ALL MODULES — FULL ACCESS', cls: 'ready' },
          ].map(({ label, value, cls }) => (
            <div className="status-row" key={label}>
              <span className="status-label">{label}</span>
              <span className={`status-value ${cls}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
