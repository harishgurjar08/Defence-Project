import Link from 'next/link';

export default function Footer({ module }) {
  return (
    <footer className="footer">
      <div className="footer-text">
        PROJECT G {module ? `· ${module} ` : ''}· DEFENCE INTELLIGENCE SYSTEM v2.0
      </div>
      <div className="footer-text" style={{ marginTop: 4 }}>
        Developed by Harish Singh &nbsp;|&nbsp; AI &amp; Data Science Engineer
      </div>
      <div className="footer-links">
        <a
          className="footer-link"
          href="https://github.com/harishgurjar08"
          target="_blank"
          rel="noopener noreferrer"
        >
          ► GITHUB
        </a>
        <a
          className="footer-link"
          href="https://linkedin.com/in/harishgurjar11"
          target="_blank"
          rel="noopener noreferrer"
        >
          ► LINKEDIN
        </a>
        <Link className="footer-link" href="/about">
          ► ABOUT
        </Link>
      </div>
    </footer>
  );
}
