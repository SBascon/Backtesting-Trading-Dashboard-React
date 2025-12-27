import { useMemo } from 'react'
import tradesData from '../assets/trades.json'
import { calculateEquity, calculateDrawdown, calculateKPIs } from '../utils/calculations'

interface Trade {
  date: string
  trades: number
  balance: number
  pnl: number
}

interface KPIs {
  totalTrades: number
  winRate: number
  totalPnL: number
}

export function useBacktestMetrics() {
  const trades = tradesData as Trade[]

  const equityCurve = useMemo(() => calculateEquity(trades), [trades])
  const drawdownCurve = useMemo(() => calculateDrawdown(equityCurve), [equityCurve])
  const kpis: KPIs = useMemo(() => calculateKPIs(trades), [trades])

  return { trades, equityCurve, drawdownCurve, kpis }
}
