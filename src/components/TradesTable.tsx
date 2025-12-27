import React from 'react'

interface Trade {
  date: string
  trades: number
  balance: number
  pnl: number
}

interface TradesTableProps {
  trades?: Trade[]
}

const TradesTable: React.FC<TradesTableProps> = ({ trades = [] }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
  }

  return (
    <table className="trades-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Trades</th>
          <th>Balance</th>
          <th>PnL</th>
        </tr>
      </thead>
      <tbody>
        {trades.map(trade => (
          <tr key={trade.date}>
            <td>{trade.date}</td>
            <td>{trade.trades}</td>
            <td>{formatCurrency(trade.balance)}</td>
            <td className={trade.pnl >= 0 ? 'positive' : 'negative'}>
              {formatCurrency(trade.pnl)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default TradesTable
