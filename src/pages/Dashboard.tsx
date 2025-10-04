import React from 'react'
import Sidebar from '../ui/Sidebar'
import Header from '../ui/Header'
import MapCard from '../ui/MapCard'
import ChartCard from '../ui/ChartCard'

function StatCard({ title, value, delta, color }: { title: string; value: string; delta?: string; color?: string }) {
  return (
    <div className="stat-card">
      <div className="stat-left">
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
      </div>
      <div className="stat-right" style={{ color: color || '#10b981' }}>
        {delta}
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header />
        <div className="content">
          <div className="top-cards">
            <StatCard title="Active Sensors" value="128" delta="+4" color="#10b981" />
            <StatCard title="Flood Alerts" value="3" delta="+1" color="#ef4444" />
            <StatCard title="Avg. River Level" value="3.6 m" delta="-0.2" color="#f59e0b" />
            <StatCard title="Daily Rainfall" value="18 mm" delta="+6" color="#06b6d4" />
          </div>

          <div className="row">
            <ChartCard title="River Level" />
            <ChartCard title="Rainfall" />
          </div>

          <div className="row map-row">
            <MapCard />
          </div>
        </div>
      </div>
    </div>
  )
}
