import React from 'react'
import KpiCard from '../components/KpiCard'
import EquityChart from '../components/EquityChart'
import DrawdownChart from '../components/DrawdownChart'
import TradesTable from '../components/TradesTable'
import { useBacktestMetrics } from '../hooks/useBacktestMetrics'

const Home: React.FC = () => {
  const { trades, equityCurve, drawdownCurve, kpis } = useBacktestMetrics()

  const formatDollar = (value: number) => {
    if (value == null) return '$0.00'
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
  }

  return (
    <div className="dashboard">
      <h1>Backtesting Dashboard</h1>

      <div className="kpis">
        <KpiCard label="Total Trades" value={kpis.totalTrades} color="#4CAF50" />
        <KpiCard label="Win Rate" value={kpis.winRate.toFixed(1) + '%'} color="#2196F3" />
        <KpiCard label="Total PnL" value={formatDollar(kpis.totalPnL)} color="#FF9800" />
      </div>

      <div className="charts">
        <EquityChart data={equityCurve} />
        <DrawdownChart data={drawdownCurve} />
      </div>

      <div className="table-wrapper">
        <TradesTable trades={trades} />
      </div>
    </div>
  )
}

export default Home
