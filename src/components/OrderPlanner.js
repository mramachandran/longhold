import React, { useState, useCallback } from 'react';
import { HOLDINGS, PRICE_DATE, fmt, fmtShares } from '../data';

const TIER_LABEL = { core: 'Core', growth: 'Growth', spec: 'Conviction' };

export default function OrderPlanner() {
  const [budget, setBudget] = useState(2000);
  const [pcts, setPcts] = useState(() => HOLDINGS.map(h => h.pct));
  const [copied, setCopied] = useState(false);

  const totalPct = pcts.reduce((s, p) => s + p, 0);
  const cashPct = Math.max(0, 100 - totalPct);
  const investedAmt = budget * totalPct / 100;
  const cashAmt = budget - investedAmt;

  const updatePct = useCallback((i, val) => {
    setPcts(prev => prev.map((p, idx) => idx === i ? val : p));
  }, []);

  const copyOrders = () => {
    const lines = [`LongHold Buy Order — ${new Date().toLocaleDateString()} — Budget: $${budget}\n`];
    HOLDINGS.forEach((h, i) => {
      const amt = budget * pcts[i] / 100;
      const shares = amt / h.price;
      lines.push(`${h.ticker}: Buy ${fmt(amt)} (~${fmtShares(shares)} shares @ ${fmt(h.price)})`);
    });
    lines.push(`Cash reserve: ${fmt(cashAmt)} — hold in Fidelity core position`);
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="page-enter">
      <div className="section-label">Budget</div>
      <div className="panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>I want to invest</span>
          <input
            className="budget-input"
            type="number"
            value={budget}
            min={100}
            max={100000}
            onChange={e => setBudget(Math.max(100, parseInt(e.target.value) || 100))}
          />
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>dollars</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 10 }}>
          Fidelity supports fractional shares — enter the exact dollar amount in the "buy by dollars" field.
        </div>
        <div style={{ fontSize: 10, color: 'var(--accent2)', marginTop: 5 }}>
          {cashPct.toFixed(0)}% ({fmt(cashAmt)}) kept as cash reserve for buying dips.
        </div>
      </div>

      <div className="section-label">Adjust allocation</div>
      <div className="panel" style={{ background: 'var(--paper)' }}>
        {HOLDINGS.map((h, i) => (
          <div className="alloc-slider-row" key={h.ticker}>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{h.ticker}</span>
            <input
              type="range"
              min={1} max={60} step={1}
              value={pcts[i]}
              onChange={e => updatePct(i, parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <span style={{ fontSize: 11, textAlign: 'right', color: 'var(--muted)' }}>{pcts[i]}%</span>
            <span style={{ fontSize: 11, textAlign: 'right', fontFamily: 'var(--font-display)' }}>
              {fmt(budget * pcts[i] / 100)}
            </span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
          <span>Total allocated: <strong>{totalPct}%</strong></span>
          {totalPct > 85 && <span style={{ color: 'var(--accent2)' }}>⚠ Consider keeping 15% cash reserve</span>}
          <span style={{ color: 'var(--muted)' }}>Cash: <strong>{cashPct.toFixed(0)}%</strong></span>
        </div>
      </div>

      <div className="note-box">
        Prices as of {PRICE_DATE} (market close). {HOLDINGS.map(h => `${h.ticker} ${fmt(h.price)}`).join(' · ')}. Share counts calculated to nearest 0.001 fractional share.
      </div>

      <div className="section-label">Share order breakdown</div>
      <table className="data-table">
        <thead>
          <tr><th>Ticker</th><th>Tier</th><th>Dollar amt</th><th>Price</th><th>Shares to buy</th></tr>
        </thead>
        <tbody>
          {HOLDINGS.map((h, i) => {
            const dollarAmt = budget * pcts[i] / 100;
            const shares = dollarAmt / h.price;
            return (
              <tr key={h.ticker}>
                <td>
                  <div className="ticker-name">{h.ticker}</div>
                  <div className="ticker-desc">{h.name}</div>
                </td>
                <td><span className={`tag tag-${h.tier}`}>{TIER_LABEL[h.tier]}</span></td>
                <td>{fmt(dollarAmt)}</td>
                <td>
                  <div style={{ fontSize: 11 }}>{fmt(h.price)}</div>
                  <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>live price</div>
                </td>
                <td>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 500 }}>{fmtShares(shares)}</div>
                  <div style={{ fontSize: 9, color: 'var(--accent)', marginTop: 2 }}>fractional ok</div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="section-label">Fidelity order sheet</div>
      <div className="order-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 500 }}>Copy & paste into Fidelity</span>
          <button className="btn-primary" style={{ fontSize: 10, padding: '6px 14px' }} onClick={copyOrders}>
            {copied ? 'Copied ✓' : 'Copy ↗'}
          </button>
        </div>
        <div>
          {HOLDINGS.map((h, i) => {
            const amt = budget * pcts[i] / 100;
            const shares = amt / h.price;
            return (
              <div className="order-line" key={h.ticker}>
                <span><strong>{h.ticker}</strong> — buy by dollars</span>
                <span>{fmt(amt)} → {fmtShares(shares)} shares</span>
              </div>
            );
          })}
          <div className="order-line" style={{ color: 'var(--muted)' }}>
            <span>Cash reserve — hold in Fidelity core position</span>
            <span>{fmt(cashAmt)}</span>
          </div>
        </div>
      </div>

      <div className="note-box danger">
        <strong>How to buy on Fidelity:</strong> Trade → Stocks/ETFs → enter ticker → select <em>Dollars</em> (not Shares) → enter dollar amount → Order type: Market → Place order. Fractional ETF shares settle same day.
      </div>
    </div>
  );
}
