// Tipos para tus trades
export interface Trade {
  date: string
  trades: number
  balance: number
  pnl: number
}

// Calcula la curva de Equity
export function calculateEquity(trades: Trade[]): { date: string; value: number }[] {
  let equity = 0
  return trades.map(t => {
    equity += t.pnl
    return { date: t.date, value: equity }
  })
}

// Calcula la curva de Drawdown
export function calculateDrawdown(equityCurve: { date: string; value: number }[]): { date: string; value: number }[] {
  let peak = -Infinity
  return equityCurve.map(point => {
    if (point.value > peak) peak = point.value
    const drawdown = point.value - peak
    return { date: point.date, value: drawdown }
  })
}

// Calcula KPIs
export interface KPIs {
  totalTrades: number
  winRate: number
  totalPnL: number
}

export function calculateKPIs(trades: Trade[]): KPIs {
  const totalTrades = trades.length
  const wins = trades.filter(t => t.pnl > 0).length
  const totalPnL = trades.reduce((acc, t) => acc + t.pnl, 0)
  const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0

  return {
    totalTrades,
    winRate,
    totalPnL
  }
}
