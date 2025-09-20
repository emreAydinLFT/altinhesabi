import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

Chart.register(LineElement, PointElement, CategoryScale, LinearScale);

function InvestmentChart({ data, currentPrice }) {
  const labels = data.map((entry) => entry.date);
  const values = data.map((entry) => entry.grams * currentPrice);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Yatırımın Güncel Değeri (₺)",
        data: values,
        fill: false,
        borderColor: "#007bff",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  return (
    <div className="mt-4">
      <h5 className="text-center text-warning">📊 Yatırım Performansı</h5>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default InvestmentChart;
