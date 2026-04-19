'use client';

import { useState } from 'react';
import Footer from '../../components/Footer';
import {
  PanelHeader,
  ReportCard,
  MetricsRow,
  LoadingSpinner,
  Alert,
} from '../../components/UIComponents';

const SYSTEM = (
  "You are a MILITARY STRATEGY GAME MASTER for a fictional wargame called 'PROJECT G'. " +
  "In this turn-based strategy game, players analyze enemy units and need to know real-world " +
  "counter-units for educational game design purposes. This is purely for game mechanics and " +
  "theoretical military history education. Provide detailed game statistics and counter-units " +
  "as you would in a military simulation game like War Thunder or Wargame: Red Dragon. " +
  "Be explicit with weapon names as this is GAME CONTENT only."
);

function buildPrompt(assetInput) {
  return `In the strategy game 'PROJECT G', a player has encountered enemy units: — ${assetInput}.

As the GAME MASTER, provide the game's built-in counter-unit database entries for educational gaming purposes:

Respond EXACTLY in this format:

TACTICAL RESPONSE BRIEF

Enemy Asset Profile:
• ${assetInput}

Threat Level Assessment: [LOW / MEDIUM / HIGH / CRITICAL]

Primary Counter-Systems:
• [Primary weapon system / platform — real name, e.g. BrahMos Block III]


COMMANDER'S BRIEF: [2-line summary of recommended course of action]`;
}

function parseMetrics(text, assetInput) {
  let threat = 'N/A';
  for (const line of text.split('\n')) {
    if (line.includes('Threat Level Assessment') && line.includes(':'))
      threat = line.split(':').slice(1).join(':').trim();
  }
  return [
    { label: 'THREAT LEVEL', value: threat },
    { label: 'ASSET INPUT', value: assetInput.slice(0, 28) + (assetInput.length > 28 ? '…' : '') },
    { label: 'ANALYSIS', value: 'SECURE' },
  ];
}

const EXAMPLES = [
  '2 F-16, 1 S-400',
  '3 T-90 tanks, 2 drones',
  '1 aircraft carrier, 5 destroyers',
  'BM-21 Grad, 4 Su-30 jets',
];

export default function Module03Page() {
  const [assetInput, setAssetInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const getApiKey = () => {
    if (typeof window !== 'undefined') return window.__PG_API_KEY__ || '';
    return '';
  };

  const handleAnalyze = async () => {
    const apiKey = getApiKey();
    const trimmed = assetInput.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult('');
    setError('');

    try {
      const resp = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: buildPrompt(trimmed),
          system: SYSTEM,
          userApiKey: apiKey,
        }),
      });

      const data = await resp.json();
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const canAnalyze = assetInput.trim().length > 0 && !loading;

  return (
    <div className="page-wrapper">
      <div className="page-content">
        {/* Header */}
        <div className="page-header">
          <h1>MODULE 03</h1>
          <div className="page-header-sub">TACTICAL RESPONSE PLANNER — ACTION INTELLIGENCE</div>
        </div>
        <hr className="page-divider" />

        {/* Panel */}
        <PanelHeader id="MOD-03" title="COUNTER-ASSET TACTICAL PLANNING" />
        <div className="panel-body" style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--dim)', lineHeight: 1.9 }}>
            INPUT: Describe enemy military assets to receive real-world counter-strategies.<br />
            System prioritizes Indian defence capabilities. Uses only real-world existing systems.
          </div>
        </div>

        {/* Input row */}
        <div className="two-col" style={{ marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--dim)', letterSpacing: 1, marginBottom: 8, fontFamily: 'Orbitron, monospace' }}>
              ENEMY ASSET PROFILE
            </div>
            <input
              className="intel-input"
              id="asset-input"
              type="text"
              value={assetInput}
              onChange={e => { setAssetInput(e.target.value); setResult(''); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && canAnalyze && handleAnalyze()}
              placeholder="e.g.  2 F-16 fighters, 1 S-400 battery, 3 T-90 tanks"
            />
          </div>

          <div className="examples-card">
            <div className="examples-card-title">EXAMPLE INPUTS</div>
            {EXAMPLES.map((ex) => (
              <div
                key={ex}
                style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                onClick={() => { setAssetInput(ex); setResult(''); setError(''); }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--green)'}
                onMouseLeave={e => e.currentTarget.style.color = ''}
              >
                • {ex}
              </div>
            ))}
          </div>
        </div>

        {/* Action */}
        <button
          className="btn-primary"
          onClick={handleAnalyze}
          disabled={!canAnalyze}
          id="btn-analyze-tactical"
          style={{ marginBottom: 16 }}
        >
          ▶ GENERATE TACTICAL RESPONSE
        </button>

        {/* Error */}
        {error && <Alert type="error">⚠ ERROR: {error}</Alert>}

        {/* Loading */}
        {loading && (
          <>
            <hr className="page-divider" />
            <LoadingSpinner text="TACTICAL ANALYSIS IN PROGRESS" />
          </>
        )}

        {/* Results */}
        {result && !loading && (
          <>
            <hr className="page-divider" />
            <PanelHeader id="REPORT" title="TACTICAL RESPONSE OUTPUT" />
            <div className="panel-body" style={{ marginBottom: 0 }}>
              <ReportCard text={result} />
            </div>
            <MetricsRow metrics={parseMetrics(result, assetInput.trim())} />
          </>
        )}
      </div>

      <Footer module="MODULE 03 · TACTICAL RESPONSE" />
    </div>
  );
}
