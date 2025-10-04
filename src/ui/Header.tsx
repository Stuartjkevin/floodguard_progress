import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1>FloodGuard Predictive Hub</h1>
        <div className="sub">Real-time monitoring & predictive alerts</div>
      </div>

      <div className="header-actions">
        <div className="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input placeholder="Search sensors, locations..." />
        </div>

        <button className="btn primary">Export</button>

        <div className="avatar" title="Account">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
      </div>
    </header>
  )
}
