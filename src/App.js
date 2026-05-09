import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import OrderPlanner from './components/OrderPlanner';
import Calculator from './components/Calculator';
import Research from './components/Research';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'planner',   label: 'Order Planner' },
  { id: 'calc',      label: 'Calculator' },
  { id: 'research',  label: 'Research' },
];

export default function App() {
  const [tab, setTab] = useState('dashboard');

  return (
    <>
      <nav className="nav">
        <a className="nav-brand" href="/">long<span>hold</span></a>
        <div className="nav-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`nav-tab${tab === t.id ? ' active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="shell">
        {tab === 'dashboard' && <Dashboard onNavigate={setTab} />}
        {tab === 'planner'   && <OrderPlanner />}
        {tab === 'calc'      && <Calculator />}
        {tab === 'research'  && <Research />}
      </div>
    </>
  );
}
