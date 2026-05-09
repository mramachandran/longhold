import React from 'react';
import { HOLDINGS, WATCHLIST, fmtK } from '../data';

const TIER_LABEL = { core: 'Core', growth: 'Growth', spec: 'Conviction' };

export default function Dashboard({ onNavigate }) {
  const invested = 2000 * 0.85;
  const tenYr = Math.round(invested * Math.pow(1.08, 10));

  return (
    <div className="page-enter">
      {/* Summary */}
      <div className="section-label">Portfolio overview</div>
      <div className="summary-strip" style={{ marginBottom: 28 }}>
        <div className="stat-cell">
          <div className="stat-label">Capital</div>
          <div className="stat-val">$2,000</div>
          <div className="stat-sub">Starting balance</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Invested</div>
          <div className="stat-val">{fmtK(invested)}</div>
          <div className="stat-sub">85% deployed</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">10yr target</div>
          <div className="stat-val up">{fmtK(tenYr)}</div>
          <div className="stat-sub">at 8% CAGR</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Cash reserve</div>
          <div className="stat-val">$300</div>
          <div className="stat-sub">Buy-the-dip fund</div>
        </div>
      </div>

      {/* Allocation bar */}
      <div className="section-label">Allocation — balanced</div>
      <div className="alloc-bar">
        <div className="alloc-seg-core" style={{ width: '55%' }} />
        <div className="alloc-seg-growth" style={{ width: '25%' }} />
        <div className="alloc-seg-spec" style={{ width: '5%' }} />
        <div className="alloc-seg-cash" style={{ width: '15%' }} />
      </div>
      <div className="alloc-legend">
        <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--accent)' }} />Core index 55% · $1,100</div>
        <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--gold)' }} />Growth themes 25% · $500</div>
        <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--accent2)' }} />Conviction 5% · $100</div>
        <div className="legend-item"><div className="legend-dot" style={{ background: 'rgba(15,14,12,0.15)' }} />Cash 15% · $300</div>
      </div>

      {/* Holdings table */}
      <div className="section-label">Suggested holdings</div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th><th>Tier</th><th>Alloc</th><th>Amount</th><th>Weight</th>
          </tr>
        </thead>
        <tbody>
          {HOLDINGS.map(h => (
            <tr key={h.ticker}>
              <td>
                <div className="ticker-name">{h.ticker}</div>
                <div className="ticker-desc">{h.name}</div>
              </td>
              <td><span className={`tag tag-${h.tier}`}>{TIER_LABEL[h.tier]}</span></td>
              <td>{h.pct}%</td>
              <td>${(2000 * h.pct / 100).toFixed(0)}</td>
              <td>
                <div className="bar-wrap">
                  <div className="mini-bar">
                    <div className="mini-fill" style={{ width: `${h.pct / 35 * 100}%` }} />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Watchlist */}
      <div className="section-label">On-deck watchlist</div>
      <div className="watchlist-grid">
        {WATCHLIST.map(w => (
          <div className="watch-card" key={w.ticker}>
            <div className="watch-top">
              <span className="watch-ticker">{w.ticker}</span>
              <span className="watch-price">${w.price.toLocaleString()}</span>
            </div>
            <div className="watch-meta">
              <span className="watch-name">{w.name}</span>
              <span className="watch-change">{w.change}</span>
            </div>
            <div className="thesis-box">{w.thesis}</div>
          </div>
        ))}
      </div>

      {/* Quick nav */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn-ghost" onClick={() => onNavigate('planner')}>→ Order planner</button>
        <button className="btn-ghost" onClick={() => onNavigate('calc')}>→ Compound calculator</button>
        <button className="btn-ghost" onClick={() => onNavigate('research')}>→ Research engine</button>
      </div>
    </div>
  );
}
