import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export default function ChartCard({ title }: { title: string }) {
  const data = {
    labels: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00'],
    datasets: [
      {
        label: title,
        data: [12, 19, 8, 17, 14, 21],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)'
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  }

  return (
    <div className="card chart-card">
      <h3 style={{marginTop:0}}>{title}</h3>
      <div className="chart-wrap">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}
