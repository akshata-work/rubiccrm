import React, { useEffect, useState } from 'react'

//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

import Select from 'react-select';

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
import { format } from 'date-fns';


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
  //API Reveune
  const [revenue_data,setRevenue_data] = useState({})
  const [revenueSelected, setRevenueSelected] = useState([
    { value: format(new Date(new Date().setMonth(new Date().getMonth() - 1)),'MM-yyyy') , label: format(new Date(new Date().setMonth(new Date().getMonth() - 1)),'MMM-yyyy') },
    { value: format(new Date(),'MM-yyyy'), label: format(new Date(),'MMM-yyyy') },
  ]);
  useEffect(()=>{
    getGraphRevenueData()
  },[revenueSelected])

  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  
  const getGraphRevenueData = async() =>
    {
      const res_body = {
        months: revenueSelected.map((val)=>val.value).toString()
      }
      //console.log('res_body:',res_body)
        try
        {
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}dashboard/revenue-comparison/${reg_id}`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                    'x-auth-token' : auth_token
                },
              body: JSON.stringify(res_body)
            })

            const res_data = await response.json()
            //console.log('res_data_revenue_month:',res_data)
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
        mode: 'nearest', // or 'dataset' if you want
  intersect: true, // must be true to show only one bar's data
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
                tooltipEl.style.maxWidth = '260px';
                //tooltipEl.style.width = 'auto'; // Let it size naturally if content is small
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
                                    flex-direction: column; gap:5px; word-wrap: break-word;">`;
          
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
                  <div>
                  <div style="display: flex; align-items: center; gap: 5px;">
                    <span style="width: 12px; height: 12px; background: ${color}; border-radius: 4px; display: inline-block;"></span>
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
      
    };

    //Services
    const service_arr_val = useGetServices()
    const [service_arr,setService_arr] = useState([])
    useEffect(()=>{
      if(service_arr_val.length !== 0)
      {
        const filter_data = service_arr_val.filter((val)=>val.is_parent === 1)
        //console.log('filter_data:',filter_data)
        setService_arr(filter_data)
      }
    },[service_arr_val])
    const [service_id,setService_id] = useState(1)
    const [service_data,setService_data] = useState({})
    const [serviceSelected, setServiceSelected] = useState([
      { value: 2024, label: 2024 },
      { value: 2025, label: 2025 },
    ]);
    useEffect(()=>{
      getGraphService()
    },[service_id,serviceSelected])
   
    const getGraphService = async() =>
      {
         const year = serviceSelected.length !== 0 ? serviceSelected.map((val)=>val.value).toString() : ''
          let apiUrl = `${process.env.REACT_APP_BASE_URL}dashboard/sub-service-revenue/${reg_id}/${service_id}?years=${year}`; 
         
          //console.log('serv_url:',apiUrl)
          try
          {
              const response = await fetch(apiUrl,{
                  method: 'GET',
                  headers: {
                      'x-auth-token' : auth_token
                  }
              })
  
              const res_data = await response.json()
              //console.log('res_data_service:',res_data)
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

      const startYear = 2024;
  const years = Array.from({ length: 1000 }, (_, i) => ({
    value: startYear + i,
    label: startYear + i
  }));
  //console.log('years:',years)

  //Months 
  const months = [
    {
      value: `01-${format(new Date(),'yyyy')}`,
      label: `Jan-${format(new Date(),'yyyy')}`
    },
    {
      value: `02-${format(new Date(),'yyyy')}`,
      label:`Feb-${format(new Date(),'yyyy')}`
    },
    {
      value: `03-${format(new Date(),'yyyy')}`,
      label: `Mar-${format(new Date(),'yyyy')}`
    },
    {
      value: `04-${format(new Date(),'yyyy')}`,
      label: `Apr-${format(new Date(),'yyyy')}`
    },
    {
      value: `05-${format(new Date(),'yyyy')}`,
      label: `May-${format(new Date(),'yyyy')}`
    },
    {
      value: `06-${format(new Date(),'yyyy')}`,
      label: `Jun-${format(new Date(),'yyyy')}`
    },
    {
      value: `07-${format(new Date(),'yyyy')}`,
      label: `Jul-${format(new Date(),'yyyy')}`
    },
    {
      value: `08-${format(new Date(),'yyyy')}`,
      label: `Aug-${format(new Date(),'yyyy')}`
    },
    {
      value: `09-${format(new Date(),'yyyy')}`,
      label: `Sept-${format(new Date(),'yyyy')}`
    },
    {
      value: `10-${format(new Date(),'yyyy')}`,
      label: `Oct-${format(new Date(),'yyyy')}`
    },
    {
      value: `11-${format(new Date(),'yyyy')}`,
      label: `Nov-${format(new Date(),'yyyy')}`
    },
    {
      value: `12-${format(new Date(),'yyyy')}`,
      label: `Dec-${format(new Date(),'yyyy')}`
    }
  ]

  const get_service_name = () =>
  {
    if(service_arr.length!==0)
    {
      const result = service_arr.filter((val)=>val.id === service_id)
      if(result.length !== 0)
      {
        return result[0].service_name
      }
      else
      {
        return ''
      }
    }
  }

  //OnChange for Multiselect for Revenue
  const handleRevenuwMonth = (newValue, actionMeta) =>
  {
    if (actionMeta.action === 'deselect-option' || actionMeta.action === 'remove-value') {
          // Prevent deselection if it would result in less than 2 selected options
          if (newValue && newValue.length < 2) //Minimun two value are there
          {
            return; // Do not update state
          }
        }
    setRevenueSelected(newValue || []); // Update state with new value, or empty array if cleared
  }

   //OnChange for Multiselect for Service
  const handleRevenuwYear = (newValue, actionMeta) =>
  {
    if (actionMeta.action === 'deselect-option' || actionMeta.action === 'remove-value') {
          // Prevent deselection if it would result in less than 2 selected options
          if (newValue && newValue.length < 2) //Minimun two value are there
          {
            return; // Do not update state
          }
        }
    setServiceSelected(newValue || []); // Update state with new value, or empty array if cleared
  }

  return (
    <>
      <Row className='m-0'>
      <Col lg={6} className={styles.dash_line_graph_left_col}>
      <div className={`${styles.dash_line_graph_main_div} ${styles.dash_bar_graph_main_div}`}>
      <Select
                isMulti
                options={months}
                value={revenueSelected}
                onChange={handleRevenuwMonth}
                placeholder="Select Months"
                className={`${styles.add_form_multiselect} ${styles.add_form_multiselect_revenue_wise}`}/>
      {
        Object.keys(revenue_data || {}).length !== 0 && Array.isArray(revenue_data.datasets) && revenue_data.datasets.length > 0 ?
        <>
      <Bar data={{
      labels: revenue_data.labels,
      datasets: revenue_data.datasets.map((val) => ({
        label: val.label ?? '',
        data: val.data.map((val_rev)=>val_rev.revenue) ?? [],
        backgroundColor: val.backgroundColor ?? 'transparent',
        extraInfo: val.data,
        borderRadius: 6, // Rounded corners
      //   barPercentage: 0.3,    // Thinner bars
      //  categoryPercentage: 0.1, // Closer bars
      barPercentage: 0.3,
      categoryPercentage: 0.8,
      maxBarThickness: 10, // Controls max width per bar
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
      <Select
                isMulti
                options={years}
                value={serviceSelected}
                onChange={handleRevenuwYear}
                placeholder="Select Years"
                className={styles.add_form_multiselect}/>
        {
          Object.keys(service_data || {}).length !== 0 && Array.isArray(service_data.datasets) && service_data.datasets.length > 0 ?
          <>
      {
        ((service_arr.length !== 0)&&
      (service_arr.filter((val)=>val.status !== 0).length !== 0)) &&
        <div className={styles.bargraph_service_btn_main_div}>
          {
          service_arr.filter((val)=>val.status !== 0).map((val,index) => {
          return <button className={styles.bargraph_service_btn} key={index}
                  onClick={()=>get_service_id(val.id)}
                  style={{textDecoration: val.id === service_id ? 'underline' : 'none'}}>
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
      //   barPercentage: 0.4,    // Thinner bars
      //  categoryPercentage: 0.1, // Closer bars
      barPercentage: 0.3,
      categoryPercentage: 0.8,
      maxBarThickness: 10, // Controls max width per bar
      })),
    }} options={bar_options} />
      <p className={styles.dash_bar_title}>
      {get_service_name()} Comparison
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
