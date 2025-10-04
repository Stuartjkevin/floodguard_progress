import React from 'react'

function NavItem({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <a className={active ? 'active' : ''}>
      <span className="dot" />
      {children}
    </a>
  )
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">FG</div>
        <div>
          <div className="name">FloodGuard</div>
          <div className="small">Predictive Hub</div>
        </div>
      </div>

      <nav>
        <NavItem active>Dashboard</NavItem>
        <NavItem>Maps</NavItem>
        <NavItem>Reports</NavItem>
        <NavItem>Settings</NavItem>
      </nav>

      <div className="sidebar-footer">v0.1 • Offline</div>
    </aside>
  )
}
