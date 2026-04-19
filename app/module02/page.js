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
  'You are PROJECT G, a defence Intelligence AI specializing in textual intelligence. ' +
  'Detect misinformation, propaganda, and psychological operations in news content. ' +
  'Respond in format. Be analytical, factual, and concise. ' +
  'No casual language.'
);

function buildPrompt(content, truncated) {
  return `Analyze the following news content for credibility, misinformation, propaganda, and psychological operation indicators.

NEWS CONTENT:
"""
${content}${truncated}
"""

Respond EXACTLY in this format:

TEXTUAL INTELLIGENCE REPORT


Credibility Status  : [REAL / LIKELY FAKE / MANIPULATED INFORMATION / UNVERIFIABLE]
Confidence Level    : XX%
Content Type        : [News Article / Headline / Claim / Propaganda / Social Media Post]

Indicators Detected:
• [Emotional or fear-based language — quote if present]
• [Source reliability — named / anonymous / state-affiliated]
• [Timeline consistency — cross-reference with known facts]
• [Strategic exaggeration or omission]
• [Missing corroboration or verifiability]

Propaganda Techniques Identified:
• [List any: appeal to fear, loaded language, bandwagon, false dilemma, etc. — or NONE DETECTED]

Source Reliability Assessment:
• [Rating: High / Medium / Low / Unknown — with 1-line reason]

Strategic Risk Level: [LOW / MEDIUM / HIGH / CRITICAL]
Strategic Risk Note:
• [1-line impact assessment if this information is believed or widely spread]

ANALYST VERDICT: [1 sentence final assessment]`;
}

function parseMetrics(text) {
  let credibility = 'N/A', confidence = 'N/A', risk = 'N/A';
  for (const line of text.split('\n')) {
    if (line.includes('Credibility Status') && line.includes(':'))
      credibility = line.split(':', 1)[0] === line ? 'N/A' : line.slice(line.indexOf(':') + 1).trim();
    if (line.includes('Confidence Level') && line.includes(':'))
      confidence = line.split(':').slice(1).join(':').trim();
    if (line.includes('Strategic Risk Level') && line.includes(':'))
      risk = line.split(':').slice(1).join(':').trim();
  }
  return [
    { label: 'CREDIBILITY STATUS', value: credibility.slice(0, 22) },
    { label: 'CONFIDENCE LEVEL', value: confidence },
    { label: 'STRATEGIC RISK', value: risk },
  ];
}

export default function Module02Page() {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const charCount = inputText.length;
  const isTruncated = charCount > 2000;

  const getApiKey = () => {
    if (typeof window !== 'undefined') return window.__PG_API_KEY__ || '';
    return '';
  };

  const handleAnalyze = async () => {
    const apiKey = getApiKey();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult('');
    setError('');

    try {
      const content = trimmed.slice(0, 2000);
      const truncated = trimmed.length > 2000 ? ' [...truncated]' : '';

      const resp = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: buildPrompt(content, truncated),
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

  const canAnalyze = inputText.trim().length > 0 && !loading;

  return (
    <div className="page-wrapper">
      <div className="page-content">
        {/* Header */}
        <div className="page-header">
          <h1>MODULE 02</h1>
          <div className="page-header-sub">FAKE NEWS DETECTION — TEXTUAL INTELLIGENCE</div>
        </div>
        <hr className="page-divider" />

        {/* Panel */}
        <PanelHeader id="MOD-02" title="CREDIBILITY & MISINFORMATION ANALYSIS" />
        <div className="panel-body" style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--dim)', lineHeight: 1.9 }}>
            OBJECTIVE: Evaluate credibility of news articles, headlines, or claims.<br />
            Detect misinformation, propaganda, and psychological operations (PSYOP).
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 10, color: 'var(--dim)', letterSpacing: 1, marginBottom: 8, fontFamily: 'Orbitron, monospace' }}>
            NEWS / ARTICLE / CLAIM INPUT
          </div>
          <textarea
            className="intel-textarea"
            value={inputText}
            onChange={e => { setInputText(e.target.value); setResult(''); setError(''); }}
            placeholder={
              'Paste news article, headline, URL content, or claim for analysis...\n\n' +
              "Example: 'India launches hypersonic missile capable of reaching Beijing in 4 minutes'"
            }
            id="news-input"
          />
          {charCount > 0 && (
            <div className="char-counter">
              INPUT LENGTH: {charCount} chars
              {isTruncated && <span className="truncated"> · TRUNCATED TO 2000</span>}
            </div>
          )}
        </div>

        {/* Action */}
        <button
          className="btn-primary"
          onClick={handleAnalyze}
          disabled={!canAnalyze}
          id="btn-analyze-news"
          style={{ marginBottom: 16, marginTop: 16 }}
        >
          ▶ RUN CREDIBILITY ANALYSIS
        </button>

        {/* Error */}
        {error && <Alert type="error">⚠ ERROR: {error}</Alert>}

        {/* Loading */}
        {loading && (
          <>
            <hr className="page-divider" />
            <LoadingSpinner text="TEXTUAL ANALYSIS IN PROGRESS" />
          </>
        )}

        {/* Results */}
        {result && !loading && (
          <>
            <hr className="page-divider" />
            <PanelHeader id="REPORT" title="TEXTUAL INTELLIGENCE OUTPUT" />
            <div className="panel-body" style={{ marginBottom: 0 }}>
              <ReportCard text={result} />
            </div>
            <MetricsRow metrics={parseMetrics(result)} />
          </>
        )}
      </div>

      <Footer module="MODULE 02 · TEXTUAL INTELLIGENCE" />
    </div>
  );
}
