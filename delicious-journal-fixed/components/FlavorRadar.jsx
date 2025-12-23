'use client'

import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

export default function FlavorRadar() {
  const data = {
    labels: ['甜', '咸', '鲜', '苦', '辣'],
    datasets: [
      {
        label: 'Flavor Intensity',
        data: [3, 4, 5, 2, 4],
        backgroundColor: 'rgba(201,60,61,0.2)',
        borderColor: '#c93c3d'
      }
    ]
  }

  return <Radar data={data} />
}
