'use client';

import { useState, useEffect } from 'react';
import Navbar from './Navbar';

export default function AppShell({ children }) {
  const [apiKey, setApiKey] = useState('');

  // Persist key in sessionStorage (not localStorage for security)
  useEffect(() => {
    const saved = sessionStorage.getItem('pg_api_key');
    if (saved) setApiKey(saved);
  }, []);

  const handleKeyChange = (key) => {
    setApiKey(key);
    if (key) {
      sessionStorage.setItem('pg_api_key', key);
    } else {
      sessionStorage.removeItem('pg_api_key');
    }
  };

  // Inject key into children via a global context workaround
  // We store it on window for the page components to pick up
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__PG_API_KEY__ = apiKey;
    }
  }, [apiKey]);

  return (
    <>
      <Navbar apiKey={apiKey} onKeyChange={handleKeyChange} />
      {children}
    </>
  );
}
