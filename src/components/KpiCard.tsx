import React from 'react'

interface KpiCardProps {
  label: string
  value: string | number
  color?: string
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, color = '#4CAF50' }) => {
  return (
    <div
      className="kpi-card"
      style={{ backgroundColor: color }}
    >
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  )
}

export default KpiCard
