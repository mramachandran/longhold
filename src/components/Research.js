import React, { useState } from 'react';

const HORIZON_MAP = { LONG: 'Long-term 3yr+', MEDIUM: 'Medium 1–3yr', SHORT: 'Short <1yr' };

export default function Research() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    setError('');

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are a long-term investment research analyst helping a retail investor with a $2,000 balanced portfolio (55% core index / 25% growth ETFs / 5% conviction / 15% cash). Analyze financial article excerpts and return ONLY valid JSON with no markdown or preamble:
{
  "summary": "2-3 sentence long-term thesis",
  "stance": "BULLISH|BEARISH|NEUTRAL",
  "horizon": "SHORT|MEDIUM|LONG",
  "fit_for_longterm": true|false,
  "fit_reason": "one sentence why or why not",
  "tickers": [{"symbol":"VOO","stance":"bull","reason":"brief reason"}],
  "key_risk": "one sentence risk"
}`,
          messages: [{ role: 'user', content: text }]
        })
      });

      const data = await response.json();
      const raw = data.content?.find(b => b.type === 'text')?.text || '{}';
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setResult(parsed);
    } catch (e) {
      setError('Could not parse response. Try pasting a cleaner excerpt from Barron\'s.');
    }

    setLoading(false);
  };

  const stanceColor = result
    ? result.stance === 'BULLISH' ? 'var(--up)' : result.stance === 'BEARISH' ? 'var(--down)' : 'var(--muted)'
    : 'var(--muted)';

  return (
    <div className="page-enter">
      <div className="section-label">Barron's AI research engine</div>

      <div className="panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <div className="panel-title">Paste an article, get a thesis</div>
          <span className="ai-badge">AI powered</span>
        </div>
        <div className="panel-sub">
          Paste any Barron's excerpt. Claude extracts bullish/bearish stance, time horizon, ticker mentions, and whether it fits your long-term strategy.
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="e.g. 'NVIDIA's data center revenue surged 427% year-over-year, with analysts projecting continued AI infrastructure spending through 2027, with price targets raised to $160...'"
            style={{ flex: 1, height: 100 }}
          />
          <button className="btn-primary" onClick={analyze} disabled={loading || !text.trim()}>
            {loading ? '...' : 'Analyze →'}
          </button>
        </div>

        {loading && (
          <div className="result-box">
            <span className="loading">Extracting signals from article…</span>
          </div>
        )}

        {error && (
          <div className="result-box">
            <span style={{ color: 'var(--accent2)' }}>{error}</span>
          </div>
        )}

        {result && !loading && (
          <div className="result-box">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: stanceColor, border: `1px solid ${stanceColor}`, padding: '2px 8px', borderRadius: 3 }}>
                {result.stance}
              </span>
              <span style={{ fontSize: 10, color: 'var(--muted)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: 3 }}>
                {HORIZON_MAP[result.horizon] || result.horizon}
              </span>
              <span style={{ fontSize: 10, color: result.fit_for_longterm ? 'var(--up)' : 'var(--down)' }}>
                {result.fit_for_longterm ? '✓' : '✗'} {result.fit_reason}
              </span>
            </div>

            <p style={{ lineHeight: 1.8, marginBottom: 12 }}>{result.summary}</p>

            <p style={{ fontSize: 10, color: 'var(--accent2)', borderLeft: '2px solid var(--accent2)', paddingLeft: 10, lineHeight: 1.7 }}>
              <strong>Key risk:</strong> {result.key_risk}
            </p>

            {result.tickers?.length > 0 && (
              <div className="ticker-pills">
                {result.tickers.map(t => (
                  <div key={t.symbol} className={`ticker-pill ticker-pill-${t.stance}`}>
                    <strong>{t.symbol}</strong>
                    <span style={{ fontSize: 9, color: 'var(--muted)', fontStyle: 'italic' }}>{t.reason}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="section-label">How to use this</div>
      <div className="note-box">
        <strong>Best sources for long-term research:</strong> Barron's cover stories, Goldman Sachs sector outlooks, Vanguard annual economic perspectives, ARK Investment research, and company 10-K filings. Paste 2–5 sentences for best results — the AI extracts signals, not summaries.
      </div>

      <div className="note-box danger" style={{ marginTop: 10 }}>
        <strong>Disclaimer:</strong> This tool is for research and education only. It is not financial advice. Always do your own due diligence before investing. Past performance of any mentioned security does not guarantee future results.
      </div>
    </div>
  );
}
