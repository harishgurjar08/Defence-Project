'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'OVERVIEW' },
  { href: '/module01', label: '01 · IMAGE INTEL' },
  { href: '/module02', label: '02 · TEXT INTEL' },
  { href: '/module03', label: '03 · TACTICAL' },
  { href: '/about', label: 'DEVELOPER' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);



  return (
    <>
      <nav className="navbar">
        <Link href="/" className="navbar-brand">
          PROJECT G
          <span>defence INTELLIGENCE SYSTEM</span>
        </Link>

        <ul className={`navbar-links${menuOpen ? ' open' : ''}`}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={pathname === href ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </>
  );
}
