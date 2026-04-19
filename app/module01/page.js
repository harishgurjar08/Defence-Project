'use client';

import { useState, useRef, useCallback } from 'react';
import Footer from '../../components/Footer';
import {
  PanelHeader,
  ReportCard,
  MetricsRow,
  LoadingSpinner,
  Alert,
} from '../../components/UIComponents';

const SYSTEM = (
  'You are PROJECT G, a defence Intelligence AI specializing in forensic visual analysis. ' +
  'Analyze images to determine if they are real or AI-generated/deepfake. ' +
  'Respond in strict format. Be factual and analytical. ' +
  'No casual language, no emojis.'
);

const PROMPT = `Analyze this image for signs of deepfake or AI generation. Cover: facial deformation, lighting/shadow inconsistencies, edge blending artifacts, texture anomalies, background distortion, compression artifacts.

Respond EXACTLY in this format:

DEEPFAKE ANALYSIS REPORT


Deepfake Probability     : XX%
AI Generation Likelihood : XX%
Likely Subject           : [describe main object/person/scene]

Threat Assessment        : [LOW RISK / MEDIUM RISK / HIGH RISK]

Key Indicators Detected:
• [Specific visual indicator 1]
• [Specific visual indicator 2]
• [Specific visual indicator 3]
• [Specific visual indicator 4]

Metadata Analysis:
• [Observation about compression, artifacts, or digital fingerprints]

Operational Note:
• [1-line implication]

ANALYST VERDICT: [1 sentence final assessment]`;

function parseMetrics(text) {
  let deepfakePct = 'N/A', aiPct = 'N/A', threat = 'N/A';
  for (const line of text.split('\n')) {
    if (line.includes('Deepfake Probability') && line.includes(':'))
      deepfakePct = line.split(':').slice(1).join(':').trim();
    if (line.includes('AI Generation Likelihood') && line.includes(':'))
      aiPct = line.split(':').slice(1).join(':').trim();
    if (line.includes('Threat Assessment') && line.includes(':'))
      threat = line.split(':').slice(1).join(':').trim();
  }
  return [
    { label: 'DEEPFAKE PROBABILITY', value: deepfakePct },
    { label: 'AI GENERATION LIKELIHOOD', value: aiPct },
    { label: 'THREAT ASSESSMENT', value: threat },
  ];
}

export default function Module01Page() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef();

  const handleFile = useCallback((f) => {
    if (!f) return;
    setFile(f);
    setResult('');
    setError('');
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }, []);

  const onInputChange = (e) => handleFile(e.target.files[0]);

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const getApiKey = () => {
    if (typeof window !== 'undefined') return window.__PG_API_KEY__ || '';
    return '';
  };

  const handleAnalyze = async () => {
    if (!file) return;
    const apiKey = getApiKey();

    setLoading(true);
    setResult('');
    setError('');

    try {
      // Convert file to base64
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      let binary = '';
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      const imageBase64 = btoa(binary);

      const resp = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: PROMPT,
          system: SYSTEM,
          imageBase64,
          mimeType: file.type,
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

  const apiKey = typeof window !== 'undefined' ? (window.__PG_API_KEY__ || '') : '';
  const canAnalyze = file && !loading;

  return (
    <div className="page-wrapper">
      <div className="page-content">
        {/* Header */}
        <div className="page-header">
          <h1>MODULE 01</h1>
          <div className="page-header-sub">DEEPFAKE IMAGE ANALYSIS — VISUAL INTELLIGENCE</div>
        </div>
        <hr className="page-divider" />

        {/* Panel */}
        <PanelHeader id="MOD-01" title="FORENSIC IMAGE ANALYSIS" />
        <div className="panel-body" style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: 'var(--dim)', lineHeight: 1.9 }}>
            OBJECTIVE: Forensic analysis to determine if an image is real or AI-generated.<br />
            Assesses operational risk for intelligence usage in the field.
          </div>
        </div>

        {/* Upload zone */}
        <div
          className={`upload-zone${dragging ? ' dragging' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          style={{ marginBottom: 24 }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            onChange={onInputChange}
            style={{ display: 'none' }}
          />
          <div className="upload-zone-icon">🔍</div>
          <div className="upload-zone-text">
            {file ? file.name : 'DRAG & DROP OR CLICK TO UPLOAD IMAGE'}
          </div>
          <div className="upload-zone-sub">
            {file
              ? `${(file.size / 1024).toFixed(1)} KB · ${file.type}`
              : 'Supported: JPG, PNG, WEBP'}
          </div>
        </div>

        {/* Preview */}
        {preview && (
          <div className="image-preview-grid" style={{ marginBottom: 24 }}>
            <div className="preview-image-box">
              <img src={preview} alt="Uploaded for analysis" />
              <div className="preview-image-caption">UPLOADED — AWAITING ANALYSIS</div>
            </div>
            <div className="file-meta-card">
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: 9, letterSpacing: 2, color: 'var(--dim)', marginBottom: 12 }}>
                FILE METADATA
              </div>
              {[
                ['► FILENAME', file?.name],
                ['► TYPE', file?.type],
                ['► SIZE', `${(file?.size / 1024).toFixed(1)} KB`],
                ['► STATUS', 'READY FOR ANALYSIS'],
              ].map(([label, val]) => (
                <div key={label}>
                  <span className="file-meta-label">{label}&nbsp;</span>
                  <span className="file-meta-value" style={{ color: label === '► STATUS' ? 'var(--amber)' : undefined }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action */}
        <button
          className="btn-primary"
          onClick={handleAnalyze}
          disabled={!canAnalyze}
          id="btn-analyze-image"
          style={{ marginBottom: 16 }}
        >
          ▶ INITIATE FORENSIC ANALYSIS
        </button>

        {/* Error */}
        {error && <Alert type="error">⚠ ERROR: {error}</Alert>}

        {/* Loading */}
        {loading && (
          <>
            <hr className="page-divider" />
            <LoadingSpinner text="FORENSIC ANALYSIS IN PROGRESS" />
          </>
        )}

        {/* Results */}
        {result && !loading && (
          <>
            <hr className="page-divider" />
            <PanelHeader id="REPORT" title="DEEPFAKE ANALYSIS OUTPUT" />
            <div className="panel-body" style={{ marginBottom: 0 }}>
              <ReportCard text={result} />
            </div>
            <MetricsRow metrics={parseMetrics(result)} />
          </>
        )}
      </div>

      <Footer module="MODULE 01 · VISUAL INTELLIGENCE" />
    </div>
  );
}
