import React, { useEffect, useRef, useState } from 'react'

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

//Doughnut
import { ArcElement, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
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
    ArcElement, Tooltip, Legend,
);

function DoughnutGraph() {
   //API
    useEffect(()=>{
      getGraphData()
    },[])
    
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const [data_arr,setData_arr] = useState({})
    const totalRef = useRef(0); // 👈 holds the latest total
    const getGraphData = async() =>
    {
      try
      {
         const response = await fetch(`${process.env.REACT_APP_BASE_URL}dashboard/revenue-by-department/${reg_id}`,{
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
          totalRef.current = res_data.data?.total || 0.00; //  update ref
        }
        else
        {
          setData_arr({})
          totalRef.current = 0.00;
        }
      }
      catch(error)
      {
        console.error('Api error:',error)
      }
    }
    
    //Doughnut Chart
    const doughnut_options = {
      responsive: true,
      interaction: {
        mode: 'index', // Ensures all datasets at the same index are shown
        intersect: true, // Ensures tooltip appears even if hovering between points
      },
      plugins: {
        legend: {
          display: false, // Hides the legend (removes labels)
        },
        tooltip: {
          enabled: false, // Disable default tooltip
          external: function (context) {
            let tooltipEl = document.getElementById('chart-tooltip-doughnut');
        
            if (!tooltipEl) {
              tooltipEl = document.createElement('div');
              tooltipEl.id = 'chart-tooltip-doughnut';
              // tooltipEl.style.width = '90px';
              tooltipEl.style.position = 'absolute';
              tooltipEl.style.background = '#ffffff';
              tooltipEl.style.border = '1px solid #EEEEEE';
              tooltipEl.style.borderRadius = '24px 24px 24px 0px';
              tooltipEl.style.padding = '10px 15px';
              tooltipEl.style.pointerEvents = 'none';
              tooltipEl.style.boxShadow = '0px 3px 5px 0px #0000001A';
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
        
            let innerHtml = `<div style="display: flex; flex-direction: column; position: relative;z-index:15">`;
        
            tooltipModel.dataPoints.forEach((point) => {
              const { dataset, raw,label } = point; //dataset gives borderColor,label and raw gives data
              //Adding another div to the innerHTML
              innerHtml += `
                  <span style="font-size: 12px; font-weight: 600; color: #131313; margin-bottom: 0px; text-transform: uppercase">
                  ${label}
                  </span>
                  <span style="font-size: 16px; color: ${dataset.backgroundColor[point.dataIndex]}; font-weight: 700">
                   ${label === 'No Data' ? `₹${0.00}` : `₹${raw.toLocaleString()}`}
                  </span>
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
      // cutout : '100%'
    }
     
    // const doughnutLabel = {
    //   id: 'doughnutLabel',
    //   afterDatasetsDraw(chart, args, plugins){
    //      const {ctx} = chart;
    //      //Getting X and Y coordinate bcoz need to print the data in the center
    //      //console.log(chart.getDatasetMeta(0).data[0])
    //      const centerX = chart.getDatasetMeta(0).data[0].x;
    //      const centerY = chart.getDatasetMeta(0).data[0].y;
    
    //      //Text
    //      ctx.save();
    //      ctx.font = '600 15px "Inter", sans-serif';
    //      ctx.fillStyle = '#000000';
    //      ctx.textAlign = 'center';
    //      ctx.textBaseline = 'middle'//To get the chart value at the center
        
    //      ctx.fillText(data_arr ? `₹${data_arr.total}` : '₹0.00',centerX,centerY-8)

    //      ctx.font = '300 14px "Inter", sans-serif';
    //         ctx.fillStyle = '#000000';
    //         // Display "2,300" and "Industry" on two separate lines
    //         ctx.fillText('Revenue', centerX, centerY + 8); // Reduced vertical gap
         
    //   }
    // }

    const doughnutLabel = {
  id: 'doughnutLabel',
  afterDatasetsDraw(chart, args, plugins){
    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    const hasData = meta?.data?.[0];

    if (!hasData) return;

    const centerX = meta.data[0].x;
    const centerY = meta.data[0].y;

    ctx.save();
    ctx.font = '600 15px "Inter", sans-serif';
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

   ctx.fillText(`₹${totalRef.current.toLocaleString()}`, centerX, centerY - 8); //Ref is used since the current value was not coming once the API was getting hit

    ctx.font = '300 14px "Inter", sans-serif';
    ctx.fillText('Revenue', centerX, centerY + 8);
  }
};
    
    
    const doughnut_data = {
      labels: data_arr.breakdown ? data_arr.breakdown.map((val)=>val.label) : [],
      datasets: [
        {
          label: 'Department',
          data:  data_arr.breakdown ? data_arr.breakdown.map((val)=>val.value) : [],
          backgroundColor: data_arr.breakdown ? data_arr.breakdown.map((val)=>val.color) : [],
          hoverBackgroundColor: data_arr.breakdown ? data_arr.breakdown.map((val)=>val.color) : [],
          hoverBorderWidth: 0 // Removes the border on hover
        }
      ]
    };
    //End of Doughnut chart

    const fallback_data = {
  labels: ['No Data'],
  datasets: [
    {
      label: 'No Data',
      data: [1], // To render a minimal segment, you can't set it to [0]
      backgroundColor: ['#E5E5E5'], // Grey or muted color
      hoverBackgroundColor: ['#E5E5E5'],
      borderWidth: 0,
    }
  ]
};
  return (
    <>
       <div className={styles.doughnut_main_div}>
        {
          // (Object.keys(data_arr || {}).length !== 0 &&
          // data_arr.breakdown.length !== 0) ?
          <Doughnut  data={
    data_arr &&
    Array.isArray(data_arr.breakdown) &&
    data_arr.breakdown.length > 0 &&
    data_arr.total > 0
      ? doughnut_data
      : fallback_data
  } options={doughnut_options} plugins={[
            doughnutLabel
           ]}
            className={styles.dash_doughnut_chart} />
          // :
          // <NoDataFound/>
        }
             
              </div>
    </>
  )
}

export default DoughnutGraph
