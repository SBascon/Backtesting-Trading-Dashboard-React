import React, { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

interface DataPoint {
  date: string
  value: number | string
}

interface DrawdownChartProps {
  data?: DataPoint[]
}

const DrawdownChart: React.FC<DrawdownChartProps> = ({ data = [] }) => {
  const chartRef = useRef<HTMLCanvasElement | null>(null)
  let chartInstance: Chart | null = null
  let resizeObserver: ResizeObserver | null = null

  function createChart(dataArray: DataPoint[]) {
    if (!chartRef.current) return
    chartInstance = new Chart(chartRef.current, {
      type: 'line',
      data: {
        labels: dataArray.map(d => d.date),
        datasets: [
          {
            label: 'Drawdown',
            data: dataArray.map(d => Number(d.value)),
            borderColor: '#FF5722',
            backgroundColor: 'rgba(255,87,34,0.2)',
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Drawdown',
            color: '#333',
            font: { size: 18, weight: 'bold' },
            padding: { top: 10, bottom: 30 },
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: false },
        },
      },
    })
  }

  useEffect(() => {
    createChart(data)

    resizeObserver = new ResizeObserver(() => {
      chartInstance?.resize()
    })
    if (chartRef.current?.parentElement) {
      resizeObserver.observe(chartRef.current.parentElement)
    }

    return () => {
      resizeObserver?.disconnect()
      chartInstance?.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!chartInstance) return
    if (!data || !data.length) return

    chartInstance.data.labels = data.map(d => d.date)
    chartInstance.data.datasets[0].data = data.map(d => Number(d.value))
    chartInstance.update()
  }, [data])

  return (
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
    </div>
  )
}

export default DrawdownChart
