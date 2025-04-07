import React from 'react'

//Bar Graph
import { Bar} from 'react-chartjs-2';
import { BarElement,Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale } from 'chart.js';

ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale,
     Tooltip, Legend,
    BarElement,
);

function WeekTeamPerformance() {

    //Team Performance Bar Graph
    const team_data = {
        labels: ['Vikram', 'Rahul', 'Rohit', 'Sachin'],
        datasets: [
            {
                label: 'Performance',
                data: [60, 70, 50, 120],
                backgroundColor: ['#2DCFF5', '#2DCFF5', '#2DCFF5', '#2DCFF5'],
                hoverBackgroundColor: ['#1888AF', '#1888AF', '#1888AF', '#1888AF'], // Dark blue on hover
                borderRadius: 20,
                //barThickness: 20,
            }
        ]
    };
    
    const team_options = {
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false, // Hides the legend (removes labels)
          },
            tooltip: {
                enabled: false, // Disable default tooltip
                external: function (context) {
                  let tooltipEl = document.getElementById('chart-tooltip-performance');
              
                  if (!tooltipEl) {
                    tooltipEl = document.createElement('div');
                    tooltipEl.id = 'chart-tooltip-performance';
                    tooltipEl.style.width = '90px';
                    tooltipEl.style.position = 'absolute';
                    tooltipEl.style.background = '#FFFFFFE0';
                    tooltipEl.style.textAlign = 'center';
                    tooltipEl.style.borderRadius = '6px';
                    tooltipEl.style.padding = '6px 12px';
                    tooltipEl.style.pointerEvents = 'none';
                    tooltipEl.style.boxShadow = '0px 9px 14.7px 0px #0000001A';
                    tooltipEl.style.transition = 'all 0.2s ease-out';
                    document.body.appendChild(tooltipEl);
                  }
              
                  const tooltipModel = context.tooltip;
                  if (tooltipModel.opacity === 0) {
                    tooltipEl.style.opacity = 0;
                    return;
                  }
              
                  // Check if all datasets appear
                  //console.log("Tooltip Data Points:", tooltipModel.dataPoints);
              
                  let innerHtml = `<div>`;
              
                  tooltipModel.dataPoints.forEach((point) => {
                    const {raw } = point; //dataset gives borderColor,label and raw gives data
                    //Adding another div to the innerHTML
                    innerHtml += `
                       
                        <span style="font-size: 16px; color: #1888AF; font-weight: 700">
                        ${raw.toLocaleString()}
                        </span>
                        
                        `;
                  });
              
                  innerHtml += `</div>`;
                  tooltipEl.innerHTML = innerHtml;
          
                  // Get chart position the tooltip position
                  const chartRect = context.chart.canvas.getBoundingClientRect();
        const tooltipWidth = tooltipEl.offsetWidth || 90;
        const tooltipHeight = tooltipEl.offsetHeight || 44;

        let left = chartRect.left + window.scrollX + tooltipModel.caretX + 10;
        let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 8;

        // Preventing overflow
        if (left + tooltipWidth > window.innerWidth) {
            left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 10;
        }

        if (left < 10) {
            left = 10;
        }

        if (top < 10) {
            top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
        }

        tooltipEl.style.left = `${left}px`;
        tooltipEl.style.top = `${top}px`;
        tooltipEl.style.opacity = 1;
                }
              },
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#000000',  // Custom color for x-axis values
                    font: {
                        size: 12,       // Custom font size for x-axis values
                    }
                }
            },
            y: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#000000',  // Custom color for x-axis values
                    font: {
                        size: 12,       // Custom font size for x-axis values
                    }
                }
            }
        },
        // barPercentage: 0.5,         // Reduces the bar width
        // categoryPercentage: 0.8     // Reduces the gap between bars
        barPercentage: 0.8,         // Slightly wider bars
        categoryPercentage: 0.4     // Reduces the gap between bars
    };
  
  return (
    <>
      <Bar data={team_data} options={team_options} />
    </>
  )
}

export default WeekTeamPerformance
