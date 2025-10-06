"use client";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const TotalRidesChart = () => {
  const data = {
    labels: ["Host Present", "Vendors Present", "Gateman Present"],
    datasets: [
      {
        data: [1 / 4, 7 / 8, 5 / 3], // Values from image
        backgroundColor: ["#FEB0A3", "#9ADDBF", "#A8B4D1"], // Custom colors
        hoverBackgroundColor: ["#FEB0A3", "#9ADDBF", "#A8B4D1"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "50%", // Creates a donut effect
    plugins: {
      legend: {
        display: false, // Hide default legend
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#333",
        bodyColor: "#333",
        borderColor: "#ddd",
        borderWidth: 1,
        callbacks: {
          label: (tooltipItem: import("chart.js").TooltipItem<"doughnut">) =>
            ` ${tooltipItem.label}: ${tooltipItem.raw}`,
        },
      },
    },
  };

  return (
    <div className='onboard-modal-sec box-card GateMan-Add-More p-24  custom-card mb-24'>
        <div className="select-vendors-sec">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-2">
                <h6 className="mb-0">Event Summery</h6>
            </div>
            <div className="chart-box d-flex align-items-center justify-content-between mt-3">
              <div className="chart-container">
                  <Doughnut data={data} options={options} />
              </div>
              
                  
              <div className="chart-legend">
                  <div className="legend-item d-flex gap-2 border rounded-3 p-2">
                      <div className="legend-left">
                                            
                          <h6>1 <small className="font-14"> / 4</small></h6>
                          <h5>Host Present</h5>
                          <div className="progress">
                            <div className="progress-bar w-75" role="progressbar" aria-valuenow={25} aria-valuemin={0} aria-valuemax={100} style={{ backgroundColor: "#FEB0A3" }}></div>
                          </div>
                      </div>
                  </div>
                  <div className="legend-item d-flex gap-2 border rounded-3  p-2">
                      <div className="legend-left">
                                                 
                          <h6>7 <small className="font-14"> / 8</small></h6>
                          <h5>Vendors Present</h5>
                          <div className="progress">
                            <div className="progress-bar w-75" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}  style={{ backgroundColor: "#9ADDBF" }}></div>
                          </div>
                      </div>
                  </div>
                  <div className="legend-item d-flex gap-2 border rounded-3  p-2 mb-0">
                      <div className="legend-left">
                          
                          <h6>5 <small className="font-14"> / 3</small></h6>
                          <h5>Gateman Present</h5>
                          <div className="progress">
                            <div className="progress-bar w-50" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} style={{ backgroundColor: "#A8B4D1" }}></div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </div>
    </div>        
  );
};

export default TotalRidesChart;
