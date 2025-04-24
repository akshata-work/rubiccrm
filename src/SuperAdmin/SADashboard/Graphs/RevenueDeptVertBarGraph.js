import React, { useEffect, useState } from 'react'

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
import { useSelector } from 'react-redux';
import NoDataFound from '../../CommonComponent/NoDataFound';
import useGetServices from '../../../CustomHooks/useGetServices';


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

function RevenueDeptVertBarGraph({from_year,to_year}) {
  //API Reveune
  const [revenue_data,setRevenue_data] = useState({})
  useEffect(()=>{
    getGraphRevenueData()
  },[])

  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  
  const getGraphRevenueData = async() =>
    {
        let apiUrl = `${process.env.REACT_APP_BASE_URL}dashboard/revenue-comparison/${reg_id}?years=2024,2025`; 
        //Time been pass this later range picker

        // if (from_year && to_year) //This handles empty,undefined aand null
        //   {
        //   apiUrl += `?years=${from_year},${to_year}`;
        // }
        //console.log('url:',apiUrl)
        try
        {
            const response = await fetch(apiUrl,{
                method: 'GET',
                headers: {
                    'x-auth-token' : auth_token
                }
            })

            const res_data = await response.json()
            //console.log('res_data_revenue:',res_data)
            if(res_data.status === '1')
            {
              setRevenue_data(res_data.data)
            }
            else
            {
              setRevenue_data({})
            }
        }
        catch(error)
        {
            console.error('Api error:'.error)
        }
    }
    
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
                //tooltipEl.style.maxWidth = '260px';
                tooltipEl.style.width = 'auto'; // Let it size naturally if content is small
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
          
              let innerHtml = `<div style="display: flex; 
                                    flex-direction: column; gap:5px;  
                                     max-width: 240px; word-wrap: break-word;">`;
          
              tooltipModel.dataPoints.forEach((point) => {
                const { dataset, raw } = point; //dataset gives borderColor,label and raw gives data
                // Debugging borderColor
      // console.log("Dataset:", dataset);
      
      // Fallback to backgroundColor if borderColor is missing
      const color = dataset.borderColor || dataset.backgroundColor || "#000"; 
      const extra = dataset.extraInfo?.[0]; // Use [datasetIndex] if multiple items
      //console.log('extra:',extra)
                //Adding another div to the innerHTML
                innerHtml += `
                  <div style="display: flex; align-items: center; 
                        justify-content: space-between; gap: 15px; 
                        margin-bottom: 4px;">
                  <div>
                    <span style="width: 12px; height: 12px; background: ${color}; border-radius: 4px; display: inline-block;"></span>
                    <span style="font-size: 14px; color: #131313">${dataset.label}</span>
                  </div>
                  <div>
                    <span style="font-size: 14px; color: #131313; font-weight: 600">₹${raw.toLocaleString()}</span>
                    ${extra ? `
                      <div style="font-size: 13px; color: #131313;">
                        <div>Avg Client Pay: ₹${extra.avgClientPay.toLocaleString()}</div>
                        <div>Total Clients: ${extra.totalClients}</div>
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

    //Services
    const service_arr = useGetServices()
    const [service_id,setService_id] = useState(1)
    const [service_data,setService_data] = useState({})
    useEffect(()=>{
      getGraphService()
    },[service_id])
   
    const getGraphService = async() =>
      {
          let apiUrl = `${process.env.REACT_APP_BASE_URL}dashboard/sub-service-revenue/${reg_id}/${service_id}?years=2024,2025`; 
          //Time been pass this later range picker
  
          // if (from_year && to_year) //This handles empty,undefined aand null
          //   {
          //   apiUrl += `?years=${from_year},${to_year}`;
          // }
          //console.log('url:',apiUrl)
          try
          {
              const response = await fetch(apiUrl,{
                  method: 'GET',
                  headers: {
                      'x-auth-token' : auth_token
                  }
              })
  
              const res_data = await response.json()
              console.log('res_data_service:',res_data)
              if(res_data.status === '1')
              {
                setService_data(res_data.data)
              }
              else
              {
                setService_data({})
              }
          }
          catch(error)
          {
              console.error('Api error:'.error)
          }
      }

      const get_service_id = (id) =>
      {
         setService_id(id)
      }

  return (
    <>
      <Row className='m-0'>
      <Col lg={6} className={styles.dash_line_graph_left_col}>
      <div className={`${styles.dash_line_graph_main_div} ${styles.dash_bar_graph_main_div}`}>
      {
        Object.keys(revenue_data || {}).length !== 0 && Array.isArray(revenue_data.datasets) && revenue_data.datasets.length > 0 ?
        <>
      <Bar data={{
      labels: revenue_data.labels,
      datasets: revenue_data.datasets.map((val) => ({
        label: val.label ?? '',
        data: val.data ?? [],
        backgroundColor: val.backgroundColor ?? 'transparent',
        extraInfo: val.extraInfo,
        borderRadius: 6, // Rounded corners
      })),
    }} options={bar_options} />
      <p className={styles.dash_bar_title}>
      Revenue Wise Comparison
      </p>
      </>
      :
      <NoDataFound/>
      }
      </div>
      
      </Col>

      <Col lg={6}>
      <div className={`${styles.dash_line_graph_main_div} ${styles.dash_bar_graph_main_div}`}>
        {
          Object.keys(service_data || {}).length !== 0 && Array.isArray(service_data.datasets) && service_data.datasets.length > 0 ?
          <>
      {
        service_arr.length !== 0 &&
        <div className={styles.bargraph_service_btn_main_div}>
          {
          service_arr.map((val,index) => {
          return <button className={styles.bargraph_service_btn} key={index}
                  onClick={()=>get_service_id(val.id)}>
            {val.service_name}
          </button>
        })

          }
        </div>
      }
      <Bar data={{
      labels: service_data.labels,
      datasets: service_data.datasets.map((val) => ({
        label: val.label ?? '',
        data: val.data ?? [],
        backgroundColor: val.backgroundColor ?? 'transparent',
        extraInfo: val.extraInfo,
        borderRadius: 6, // Rounded corners
      })),
    }} options={bar_options} />
      <p className={styles.dash_bar_title}>
      Service Wise Comparison
      </p>
        </>
          :
          <NoDataFound/>
        }

      </div>
      </Col>
     </Row>
    </>
  )
}

export default RevenueDeptVertBarGraph
