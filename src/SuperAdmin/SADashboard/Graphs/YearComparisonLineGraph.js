import React, { useEffect, useState } from 'react'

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
import { useSelector } from 'react-redux';
import NoDataFound from '../../CommonComponent/NoDataFound';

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
    
  //API
  useEffect(()=>{
    getGraphData()
  },[])
  
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  const [data_arr,setData_arr] = useState({})
  const getGraphData = async() =>
  {
    try
    {
       const response = await fetch(`${process.env.REACT_APP_BASE_URL}dashboard/year-comparison/${reg_id}`,{
        method: 'GET',
        headers: {
            'x-auth-token' : auth_token
        }
    })

    const res_data = await response.json()
    //console.log('res_data_comparison:',res_data)
    if(res_data.status === '1')
      {
        setData_arr(res_data.data)
      }
      else
      {
        setData_arr({})
      }
    }
    catch(error)
    {
      console.error('Api error:',error)
    }
  }
      //Line chart
    // const data = {
    //   labels: data_arr.labels,
    //   datasets: data_arr.datasets.map((val)=>({
    //     label: val.label !== 'undefined' && val.label !== null ? val.label : '',
    //     data: val.data !== 'undefined' && val.data !== null ? val.data : [],
    //     borderColor: val.borderColor !== 'undefined' && val.borderColor !== null ? val.borderColor : 'transperent',
    //     backgroundColor: val.backgroundColor !== 'undefined' && val.backgroundColor !== null ? val.backgroundColor : 'transperent',
    //     tension: 0.4, // Curved Line
    //     pointRadius: 0, // Hide points initially
    //     pointHoverRadius: 4,//Remove the point on line
    //     pointHitRadius: 10, // Increase hit area for better hover effect
    //   }))
    // };
    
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
              const extra = dataset.extraInfo?.[0]; // Use [datasetIndex] if multiple items
              //Adding another div to the innerHTML
              innerHtml += `
                <div>
                <div>
                  <span style="width: 12px; height: 12px; background: ${dataset.borderColor}; border-radius: 4px; display: inline-block;"></span>
                  <span style="font-size: 14px; color: #131313">${dataset.label}</span>
                </div>
                  <div>
                    <span style="font-size: 14px; color: #131313; margin-bottom: 10px;">
                    Revenue: ₹${raw.toLocaleString()}
                    </span>
                    ${extra ? `
                        <div style="font-size: 13px; color: #131313">
                        Average: ₹${extra.avgClientPay.toLocaleString()}
                        </div>
                        <div style="font-size: 13px; color: #131313">
                        Client: ${extra.totalClients}
                        </div>
                    ` : ''}
                    </div>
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
              {
                Object.keys(data_arr || {}).length !== 0 && Array.isArray(data_arr.datasets) && data_arr.datasets.length > 0  ?
                <Line  data={{
                  labels: data_arr.labels,
                  datasets: data_arr.datasets.map((val) => ({
                    label: val.label ?? '',
                    data: val.data.map((val_rev)=>val_rev.revenue) ?? [],
                    extraInfo: val.data,
                    borderColor: val.borderColor ?? 'transparent',
                    backgroundColor: val.backgroundColor ?? 'transparent',
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 4,
                    pointHitRadius: 10,
                  })),
                }}
                options={options} />
                :
                <NoDataFound/>
              } 
            
            </div>
    </>
  )
}

export default YearComparisonLineGraph
