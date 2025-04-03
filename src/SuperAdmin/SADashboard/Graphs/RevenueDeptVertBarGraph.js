import React from 'react'

//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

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

//Bar Graph
import { Bar } from 'react-chartjs-2';
import { BarElement} from 'chart.js';
import { Col, Row } from 'react-bootstrap';


ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale,Tooltip, Legend,
    BarElement,
);

function RevenueDeptVertBarGraph() {
    // Bar Chart
    const bar_data = {
      labels: ['Staah', 'D&H', 'W&M', 'DM'],
      datasets: [
          {
              label: '2024',
              data: [10, 45, 20, 35],
              backgroundColor: '#1888AF',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
          {
              label: '2025',
              data: [30, 55, 25, 40],
              backgroundColor: '#2DCFF5',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
          {
              label: '2026',
              data: [15, 50, 18, 38],
              backgroundColor: '#135E78',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
      ],
    };
    
    const isMobile = window.innerWidth <= 768; // Check if screen width is mobile
    const bar_options = {
      responsive: true,
      interaction: {
        mode: 'index', // Ensures all datasets at the same index are shown
        intersect: true, // Ensures tooltip appears even if hovering between points
      },
      plugins: {
          legend: {
              position: 'right',
              labels: {
                  boxWidth: 12,
                  boxHeight: 12,
                  usePointStyle: true,
              }
          },
          tooltip: {
            //enabled: isMobile, // Enable default tooltip only on mobile
            enabled: false,
            external: function (context) {
              //if (isMobile) return; // Skip custom tooltip on mobile
    
              let tooltipEl = document.getElementById('chart-tooltip-bar');
          
              if (!tooltipEl) {
                tooltipEl = document.createElement('div');
                tooltipEl.id = 'chart-tooltip-bar';
                tooltipEl.style.width = '202px';
                tooltipEl.style.position = 'absolute';
                tooltipEl.style.background = '#ffffff';
                tooltipEl.style.border = '1px solid #EEEEEE';
                tooltipEl.style.borderRadius = '24px';
                tooltipEl.style.padding = '20px 15px';
                tooltipEl.style.pointerEvents = 'none';
                //tooltipEl.style.boxShadow = '0px 4px 6px rgba(0, 0, 0, 0.1)';
               // tooltipEl.style.transition = 'all 0.2s ease-out';
               tooltipEl.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
                tooltipEl.style.opacity = 0;
                //tooltipEl.style.zIndex = '999';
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
                // Debugging borderColor
      // console.log("Dataset:", dataset);
      
      // Fallback to backgroundColor if borderColor is missing
      const color = dataset.borderColor || dataset.backgroundColor || "#000"; 
                //Adding another div to the innerHTML
                innerHtml += `
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px;">
                  <div>
                    <span style="width: 12px; height: 12px; background: ${color}; border-radius: 4px; display: inline-block;"></span>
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
      },
      scales: {
          y: {
              ticks: {
                  callback: function (value) {
                      return `${value} L`;
                  },
                color: '#000000',  // Custom color for x-axis values
                font: {
                      size: 11,       // Custom font size for x-axis values
                  }
              },
              grid: {
                  drawBorder: false,
              }
              
          },
          x: {
              grid: {
                  display: false,
              },
              ticks: {
              color: '#000000',
              font: {
                    size: 11,       // Custom font size for x-axis values
                }
            },
          }
      },
      
      categoryPercentage: 0.4, // Reduces overall space
      barPercentage: 0.6,      // Decreases bar width
    };
    
    //Department bar graph
    const dept_bar_data = {
      labels: ['Staah', 'D&H', 'W&M', 'DM'],
      datasets: [
          {
              label: '2024',
              data: [10, 40, 30, 35],
              backgroundColor: '#1888AF',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
          {
              label: '2025',
              data: [35, 55, 25, 40],
              backgroundColor: '#2DCFF5',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
          {
              label: '2026',
              data: [15, 50, 18, 38],
              backgroundColor: '#135E78',
              // barThickness: 6, // Thinner bars width
              borderRadius: 6, // Rounded corners
          },
      ],
    };
    // End of Department bar graph
    // End of Bar Chart
  return (
    <>
      <Row className='m-0'>
      <Col lg={6} className={styles.dash_line_graph_left_col}>
      <div className={`${styles.dash_line_graph_main_div} ${styles.dash_bar_graph_main_div}`}>
      <Bar data={bar_data} options={bar_options} />
      <p className={styles.dash_bar_title}>
      Revenue Client Wise
      </p>
      </div>
      </Col>

      <Col lg={6}>
      <div className={`${styles.dash_line_graph_main_div} ${styles.dash_bar_graph_main_div}`}>
      <Bar data={dept_bar_data} options={bar_options} />
      <p className={styles.dash_bar_title}>
      Department Wise
      </p>
      </div>
      </Col>
     </Row>
    </>
  )
}

export default RevenueDeptVertBarGraph
