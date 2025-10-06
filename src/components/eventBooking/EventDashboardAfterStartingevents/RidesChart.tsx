"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
} from "chart.js";
import { useEffect, useRef } from "react";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

const RidesChart = () => {
    const chartRef = useRef(null);
 useEffect(() => {
    if (chartRef.current) {
      const chart = chartRef.current;
      const ctx = chart.ctx;
      const gradient = ctx.createLinearGradient(0, 0, 0, 280);
      gradient.addColorStop(0, "rgba(192, 141, 215, 0.12)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      chart.data.datasets[0].backgroundColor = gradient;
      chart.update();
    }
  }, []);

  // Add more dates and data points
  const data = {
    labels: [
      "01 Jun", "02 Jun", "03 Jun", "04 Jun", "05 Jun", "06 Jun", "07 Jun",
      "08 Jun", "09 Jun", "10 Jun", "11 Jun", "12 Jun", "13 Jun", "14 Jun", "15 Jun",
      "16 Jun", "17 Jun", "18 Jun", "19 Jun", "20 Jun"
    ],
    datasets: [
      {
        label: "Daily Bookings",
        data: [60, 140, 150, 200, 280, 410, 460, 390, 420, 380, 410, 40, 330, 300, 305, 320, 340, 360, 380, 400],
        borderColor: "#8C3A97",
        borderWidth: 3,
        backgroundColor: "rgba(192, 141, 215, 0.12)",
        fill: true,
        tension: 0.3,
        pointBackgroundColor: "#fff",
        pointBorderColor: "#8C3A97",
        pointBorderWidth: 2,
        pointRadius: 7,
        pointHoverRadius: 9,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: "#fff",
        borderColor: "#ddd",
        borderWidth: 1,
        titleColor: "#333",
        bodyColor: "#8C3A97",
        bodyFont: { weight: "bold" },
        padding: 8,
        displayColors: false,
      },
    },
    elements: {
      point: {
        radius: 7,
        hoverRadius: 9,
        borderWidth: 2,
      },
      line: {
        borderWidth: 3,
      },
    },
    scales: {
      x: {
        display: true,
        grid: { display: false },
        ticks: {
          color: "#222",
          font: { size: 16, weight: "500" },
        },
      },
      y: {
        display: true,
        min: 0,
        max: 500,
        grid: { color: "#eee" },
        ticks: {
          stepSize: 50,
          color: "#222",
          font: { size: 16, weight: "500" },
        },
      },
    },
  };

  return (
    <div className='onboard-modal-sec box-card GateMan-Add-More p-24  custom-card mb-24'>
        <div className="select-vendors-sec">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-2">
                <h6 className="mb-0">Daily Bookings</h6>
            </div>
            <div className="chart-total" style={{ height: "300px" }}>
            <Line ref={chartRef} data={data} options={options} />
        </div>
        </div>
    </div>        
  );
};

export default RidesChart;
