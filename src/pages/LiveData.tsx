import React, { useEffect, useState } from 'react'

interface MarketPrice {
  symbol: string
  price: number
  change6M?: number
}

const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'PAXGUSDT']

const LiveData: React.FC = () => {
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const SIX_MONTHS_MS = 6 * 30 * 24 * 60 * 60 * 1000

  const fetchPrices = async () => {
    try {
      setError(null)
      const now = Date.now()
      const sixMonthsAgo = now - SIX_MONTHS_MS

      // Fetch precios actuales
      const response = await fetch(
        `https://api.binance.com/api/v3/ticker/price?symbols=${JSON.stringify(SYMBOLS)}`
      )
      if (!response.ok) throw new Error('Error fetching current prices')
      const currentData = await response.json()

      // Para cada activo, fetch precio hace 6 meses
      const pricesWithChange: MarketPrice[] = await Promise.all(
        currentData.map(async (item: any) => {
          const symbol = item.symbol
          const currentPrice = Number(item.price)

          // Fetch precio histórico hace 6 meses
          const klinesRes = await fetch(
            `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1d&startTime=${sixMonthsAgo}&endTime=${now}&limit=1`
          )
          const klinesData = await klinesRes.json()
          const price6M = klinesData[0] ? Number(klinesData[0][4]) : currentPrice // fallback

          const change6M = ((currentPrice - price6M) / price6M) * 100

          return {
            symbol: symbol.replace('USDT', 'USD'),
            price: currentPrice,
            change6M
          }
        })
      )

      setPrices(pricesWithChange)
      setLastUpdated(new Date())
      setLoading(false)
    } catch (err) {
      setError('Failed to load market data')
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 5000)
    return () => clearInterval(interval)
  }, [])

  if (loading) return <div style={{ padding: 20 }}>Loading market data...</div>
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>

  return (
    <div style={{ padding: 20 }}>
      <h1>Live Market Prices </h1>

      <table className="trades-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Price (USD)</th>
            <th>Change 6M (%)</th>
          </tr>
        </thead>
        <tbody>
          {prices.map(p => (
            <tr key={p.symbol}>
              <td>{p.symbol}</td>
              <td>
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD'
                }).format(p.price)}
              </td>
              <td
                style={{
                  color: p.change6M && p.change6M >= 0 ? 'green' : 'red'
                }}
              >
                {p.change6M?.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {lastUpdated && (
        <p style={{ marginTop: 10, fontSize: 14, color: '#555' }}>
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      )}
    </div>
  )
}

export default LiveData
