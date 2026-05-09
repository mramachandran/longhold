import React, { useState, useMemo } from 'react';
import { fmtK } from '../data';

export default function Calculator() {
  const [rate, setRate] = useState(8);
  const [principal, setPrincipal] = useState(2000);

  const projections = useMemo(() => {
    return [5, 10, 20].map(y => {
      const val = principal * Math.pow(1 + rate / 100, y);
      const gain = val - principal;
      const pct = Math.round((gain / principal) * 100);
      return { y, val, gain, pct };
    });
  }, [rate, principal]);

  const maxVal = projections[2].val;

  return (
    <div className="page-enter">
      <div className="section-label">Compound growth calculator</div>

      <div className="panel">
        <div className="panel-title">What does your money become?</div>
        <div className="panel-sub">Adjust the rate and starting amount to model different scenarios.</div>

        <div className="calc-controls">
          <div className="ctrl-group">
            <label>Annual return rate — <span className="ctrl-val">{rate.toFixed(1)}%</span></label>
            <input
              type="range" min={3} max={15} step={0.5} value={rate}
              onChange={e => setRate(parseFloat(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>
          <div className="ctrl-group">
            <label>Starting amount — <span className="ctrl-val">{fmtK(principal)}</span></label>
            <input
              type="range" min={500} max={10000} step={100} value={principal}
              onChange={e => setPrincipal(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div className="projection-grid">
          {projections.map(p => (
            <div className="proj-card" key={p.y}>
              <div className="proj-year">{p.y} years</div>
              <div className="proj-val">{fmtK(p.val)}</div>
              <div className="proj-gain">+{fmtK(p.gain)} ({p.pct}%)</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 80, marginBottom: 8 }}>
          {projections.map(p => {
            const totalH = Math.round((p.val / maxVal) * 72);
            const principalH = Math.round((principal / maxVal) * 72);
            const gainH = totalH - principalH;
            return (
              <div key={p.y} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 72, gap: 1, width: '100%' }}>
                  <div style={{ background: 'var(--accent)', borderRadius: gainH > 0 ? '3px 3px 0 0' : 0, height: gainH, width: '100%', transition: 'height 0.5s ease' }} />
                  <div style={{ background: 'var(--accent)', opacity: 0.4, height: principalH, width: '100%', transition: 'height 0.5s ease' }} />
                </div>
                <div style={{ fontSize: 9, color: 'var(--muted)' }}>{p.y}yr</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
          <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--accent)' }} /><span style={{ fontSize: 10, color: 'var(--muted)' }}>Gains</span></div>
          <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--accent)', opacity: 0.4 }} /><span style={{ fontSize: 10, color: 'var(--muted)' }}>Principal</span></div>
        </div>
      </div>

      {/* Benchmark table */}
      <div className="section-label">Historical benchmark reference</div>
      <table className="data-table">
        <thead>
          <tr><th>Scenario</th><th>Assumed CAGR</th><th>10yr on $2k</th><th>20yr on $2k</th></tr>
        </thead>
        <tbody>
          {[
            { label: 'S&P 500 historical avg', cagr: 10.5 },
            { label: 'Balanced portfolio (bonds+stocks)', cagr: 7 },
            { label: 'Conservative (mostly bonds)', cagr: 4.5 },
            { label: 'Your current setting', cagr: rate, bold: true },
          ].map(row => (
            <tr key={row.label} style={row.bold ? { background: 'var(--warm)' } : {}}>
              <td><span style={row.bold ? { fontWeight: 500 } : {}}>{row.label}</span></td>
              <td>{row.cagr}%</td>
              <td>{fmtK(2000 * Math.pow(1 + row.cagr / 100, 10))}</td>
              <td>{fmtK(2000 * Math.pow(1 + row.cagr / 100, 20))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="note-box">
        Past performance doesn't guarantee future results. S&P 500 10.5% figure is the approximate annualized return from 1957–2025 including dividends. Actual returns vary significantly year to year.
      </div>
    </div>
  );
}
