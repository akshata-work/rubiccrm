import React, { useEffect, useState } from 'react'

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
    BarElement,
);

function WeekTeamPerformance() {
   //API
    //  useEffect(()=>{
    //    getGraphData()
    //  },[])
     
    //  const auth_token = useSelector((state)=>state.crm_authData.token)
    //  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    //  const [data_arr,setData_arr] = useState({})
    //  const getGraphData = async() =>
    //  {
    //    try
    //    {
    //       const response = await fetch(`${process.env.REACT_APP_BASE_URL}dashboard/team-performance/${reg_id}`,{
    //        method: 'GET',
    //        headers: {
    //            'x-auth-token' : auth_token
    //        }
    //    })
   
    //    const res_data = await response.json()
    //    //console.log('res_data_team:',res_data)
    //    if(res_data.status === '1')
    //      {
    //        setData_arr(res_data.data)
    //      }
    //      else
    //      {
    //        setData_arr({})
    //      }
    //    }
    //    catch(error)
    //    {
    //      console.error('Api error:',error)
    //    }
    //  }
    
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
    {
        // Object.keys(data_arr || {}).length !== 0 && Array.isArray(data_arr.datasets) && data_arr.datasets.length > 0 ?
        <Bar data={{
          // labels: data_arr.labels,
          // datasets:  data_arr.datasets.map((val) => ({
          //   label: val.label ?? '',
          //   data: val.data ?? [],
          //   backgroundColor: val.backgroundColor ?? 'transparent',
          //   hoverBackgroundColor: val.backgroundColor ?? 'transparent', // Dark blue on hover
          //   borderRadius: 20,
          // }))
           labels: ['Vikram', 'Rahul', 'Rohit', 'Sachin'],
    datasets: [
        {
            label: 'Performance',
            data: [60, 70, 50, 120],
            backgroundColor: ['#2DCFF5', '#2DCFF5', '#2DCFF5', '#2DCFF5'],
            hoverBackgroundColor: ['#1888AF', '#1888AF', '#1888AF', '#1888AF'], // Dark blue on hover
            borderRadius: 20,
        }
      ]
      }} options={team_options} />
      // :
      // <NoDataFound/>

    }
    </>
  )
}

export default WeekTeamPerformance
