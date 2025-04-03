import React from 'react'

//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

//Line Chart
import { Line } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale
} from 'chart.js';

ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale,
    Tooltip, Legend,
);


function YearComparisonLineGraph() {

      //Line chart
    const data = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
          {
              label: '2025',
              data: [5, 10, 15, 12, 20, 30, 25, 28, 26, 27, 22, 18],
              borderColor: '#1992BC',
              backgroundColor: '#1992BC',
              tension: 0.4, // Curved Line
              pointRadius: 0, // Hide points initially
              pointHoverRadius: 4,//Remove the point on line
              pointHitRadius: 10, // Increase hit area for better hover effect
          },
          {
              label: '2024',
              data: [4, 8, 12, 11, 18, 20, 19, 21, 20, 22, 19, 17],
              borderColor: '#000000',
              backgroundColor: '#000000)',
              tension: 0.4, // Curved Line
              pointRadius: 0, // Hide points initially
              pointHoverRadius: 4,//Remove the point on line
              pointHitRadius: 10, // Increase hit area for better hover effect
          }
      ]
    };
    
    const options = {
      responsive: true,
      interaction: {
        mode: 'index', // Ensures all datasets at the same index are shown
        intersect: true, // Ensures tooltip appears even if hovering between points
      },
      plugins: {
        tooltip: {
          enabled: false, // Disable default tooltip
          external: function (context) {
            let tooltipEl = document.getElementById('chart-tooltip-line');
        
            if (!tooltipEl) {
              tooltipEl = document.createElement('div');
              tooltipEl.id = 'chart-tooltip-line';
              tooltipEl.style.width = '202px';
              tooltipEl.style.position = 'absolute';
              tooltipEl.style.background = '#ffffff';
              tooltipEl.style.border = '1px solid #EEEEEE';
              tooltipEl.style.borderRadius = '24px';
              tooltipEl.style.padding = '20px 15px';
              tooltipEl.style.pointerEvents = 'none';
              //tooltipEl.style.boxShadow = '0px 4px 6px rgba(0, 0, 0, 0.1)';
              //tooltipEl.style.transition = 'all 0.2s ease-out';
              tooltipEl.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
                tooltipEl.style.opacity = 0;
              document.body.appendChild(tooltipEl);
            }
        
            const tooltipModel = context.tooltip;
            if (tooltipModel.opacity === 0) {
              tooltipEl.style.opacity = 0;
              return;
            }
        
            // Check if all datasets appear
            //console.log("Tooltip Data Points:", tooltipModel.dataPoints);
        
            let innerHtml = `<div style="display: flex; flex-direction: column; gap:5px;">`;
        
            tooltipModel.dataPoints.forEach((point) => {
              const { dataset, raw } = point; //dataset gives borderColor,label and raw gives data
              //Adding another div to the innerHTML
              innerHtml += `
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px;">
                <div>
                  <span style="width: 12px; height: 12px; background: ${dataset.borderColor}; border-radius: 4px; display: inline-block;"></span>
                  <span style="font-size: 14px; color: #131313">${dataset.label}</span>
                </div>
                  <span style="font-size: 14px; color: #131313; font-weight: 600">₹${raw.toLocaleString()}</span>
                </div>
              `;
            });
        
            innerHtml += `</div>`;
            tooltipEl.innerHTML = innerHtml;
    
            // Get chart position the tooltip position
            const chartRect = context.chart.canvas.getBoundingClientRect();
            const tooltipWidth = tooltipEl.offsetWidth || 180;
            const tooltipHeight = tooltipEl.offsetHeight || 50;
    
            let left = chartRect.left + window.scrollX + tooltipModel.caretX + 15;
            let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 10;
    
            // Prevent overflowing right
            if (left + tooltipWidth > window.innerWidth) {
                left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 15;
            }
    
            // Prevent overflowing left
            if (left < 10) {
                left = 10;
            }
    
            // Prevent overflowing top
            if (top < 10) {
                top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
            }
    
            tooltipEl.style.left = `${left}px`;
            tooltipEl.style.top = `${top}px`;
            tooltipEl.style.opacity = 1;
          }
        },
          legend: {
            display: false, // Hides the legend (removes labels)
          },
      },
      elements: {
          line: {
              borderWidth: 2
          }
      },
      scales: {
        x: {
            grid: {
                display: false
            },
            ticks: {
                color: '#131313',  // Custom color for x-axis values
                font: {
                    size: 11,       // Custom font size for x-axis values
                }
            }
        },
        y: {
            grid: {
                display: true
            },
            ticks: {
              callback: function (value) {
                return `${value} L`;
            },
                color: '#131313',  // Custom color for x-axis values
                font: {
                    size: 11,       // Custom font size for x-axis values
                }
            }
        }
    },
    };
    
    //End of Line Chart
  return (
    <>
      <div className={styles.dash_line_graph_main_div}>
              <p className={styles.dash_line_title}>
              Year-over-Year Comparison
              </p>
            <Line data={data} options={options} />
            
            </div>
    </>
  )
}

export default YearComparisonLineGraph
