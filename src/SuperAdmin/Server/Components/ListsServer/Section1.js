import React, { useContext, useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';

//Css
import styles from "../../../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { Col, ProgressBar, Row, } from 'react-bootstrap';
import { FaCalendarAlt } from "react-icons/fa";


//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';


//Chart
import { Chart as ChartJS, ArcElement, Tooltip, Legend, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import ProgressBarComp from '../../../CommonComponent/ProgressBarComp';
import { format } from 'date-fns';
import NoDataFound from '../../../CommonComponent/NoDataFound';
import { ServerListContext } from '../../ListServer';
import { useNavigate } from 'react-router-dom';
ChartJS.register(ArcElement, Tooltip, Legend);

function Section1({getDoughnutData,getProgressBar}) {

   const {add_modal,edit_modal,delete_modal} = useContext(ServerListContext)
   
    useEffect(()=>{
      fetchDoughnutData()
      fetchProgressBar()
    },[getDoughnutData,getProgressBar,add_modal,edit_modal,delete_modal])
    
    //Doughnut data
    const [doughnut_data,setDoughnut_data] = useState([])
    const fetchDoughnutData = async () =>
    {
      const res_data = await getDoughnutData()
      //console.log('res_data:',res_data)
      if(res_data.status === '1')
          {
            setDoughnut_data(res_data.servers)
          }
          else
          {
            setDoughnut_data([])
          }
    }
    
    //Progress Bar
    const [progress_data,setProgress_data] = useState([])
    const fetchProgressBar = async () =>
    {
      const res_data = await getProgressBar()
      //console.log('res_data_utilisation:',res_data)
      if(res_data.status === '1')
          {
            setProgress_data(res_data.utilisation)
          }
          else
          {
            setProgress_data([])
          }
    }
    // Doughnut Chart
    
    const baseDataConfig = {
        labels: doughnut_data.map((val)=>
          val.server_name
        ),
        datasets: [
            {
                backgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373'],//Need to change according to api later
                hoverBackgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373']
            }
        ]
    };

   
    const options = {
        responsive: true,
        interaction: {
          mode: 'nearest',  // Better for arc segments
          intersect: true,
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
                    //tooltipEl.style.width = '90px';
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
              
                  let innerHtml = `<div style="display: flex; flex-direction: column; position: relative">`;
              
                  tooltipModel.dataPoints.forEach((point) => {
                    const { dataset, raw,label } = point; //dataset gives borderColor,label and raw gives data
                    //Adding another div to the innerHTML
                    innerHtml += `
                        <span style="font-size: 12px; font-weight: 600; color: #131313; margin-bottom: 0px; text-transform: uppercase">
                        ${label}
                        </span>
                        <span style="font-size: 16px; color: ${dataset.backgroundColor[point.dataIndex]}; font-weight: 700">
                        ₹${label === 'No Data' ? '0' : raw.toLocaleString()}
                        </span>
                        `;
                  });
              
                  innerHtml += `</div>`;
                  tooltipEl.innerHTML = innerHtml;
          
                  // Get chart position the tooltip position
                  const chartRect = context.chart.canvas.getBoundingClientRect();
                  const tooltipWidth = tooltipEl.offsetWidth || 80;
                  const tooltipHeight = tooltipEl.offsetHeight || 40;
  
                  let left = chartRect.left + window.scrollX + tooltipModel.x - tooltipWidth / 2;
                  let top = chartRect.top + window.scrollY + tooltipModel.y - tooltipHeight - 20;
  
                  // Prevent tooltip from overflowing right
                  if (left + tooltipWidth > window.innerWidth) {
                      left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 15;
                  }
  
                  // Prevent tooltip from overflowing left
                  if (left < 10) {
                      left = 10;
                  }
  
                  // Prevent tooltip from overflowing top
                  if (top < 10) {
                      top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
                  }
  
                  tooltipEl.style.left = `${left}px`;
                  tooltipEl.style.top = `${top}px`;
                  tooltipEl.style.opacity = 1;

                }
              },
        },
    };
    
    const doughnutLabel = {
        id: 'doughnutLabel',
        afterDatasetsDraw(chart, args, plugins) {
            const { ctx } = chart;
            const centerX = chart.getDatasetMeta(0).data[0].x;
            const centerY = chart.getDatasetMeta(0).data[0].y;
            
           // Correct way to access custom text
        const mainText = chart.config.options.customText?.main || 'Default Main';
        const subText = chart.config.options.customText?.sub || 'Default Sub';

            ctx.save();

            //Main Text
            ctx.font = '300 14px "Inter", sans-serif';
            ctx.fillStyle = '#A9A9A9';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            // Display "2,300" and "Industry" on two separate lines
            ctx.fillText(mainText, centerX, centerY - 8); // Reduced vertical gap

            // Subtext styling
            ctx.font = '500 16px "Inter", sans-serif';
            ctx.fillStyle = '#656565';
            ctx.fillText(`₹${subText}`, centerX, centerY + 8);  // Reduced vertical gap
        }
    };

    //Total revenue
    const get_doughnut_total = () =>
    {
      const total = doughnut_data.reduce((sum, amt) => amt.revenue !== 'undefined' && amt.revenue !== null ? 
        sum + parseFloat(amt.revenue) : 
        sum, 0).toFixed(2);
        return total
    }
    
    //The different Data for all the three doughnut
    
    const isAllZero_service = (data) => data.every(item => item.revenue === 0);//If all values are 0.If there is empty array than it will return true
    //console.log(isAllZero_service)
    const chart1Data = isAllZero_service(doughnut_data)
    ?
     {
      labels: ['No Data'],
      datasets: [
        {
          data: [1],
          backgroundColor: ['#e0e0e0'],
          hoverBackgroundColor: ['#e0e0e0'],
        },
      ],
    }
    :
    { ...baseDataConfig, 
                         datasets: [{ ...baseDataConfig.datasets[0], data: doughnut_data.map((val)=>
                                                                            val.revenue
                                                                           ) }],
                        };

    const options1 = {
              ...options,
           customText:isAllZero_service(doughnut_data) ?
                      { main: 'No Data', sub: '0.00' } :
                      { main: 'Total', sub: get_doughnut_total() }
   };

//Date Range
const [dateRange, setDateRange] = useState({ 
  start: new Date(new Date().setMonth(new Date().getMonth() - 1)),
 end: new Date(),
});

// Function to handle date selection
const handleEvent = (event, picker) => {
  setDateRange({
    start: picker.startDate,
    end: picker.endDate
  });

  // setDateRange(
  //   `${picker.startDate.format('MM/DD/YYYY')} - ${picker.endDate.format('MM/DD/YYYY')}`
  // );
};

// Detail page
const navigate = useNavigate()
    const detail_fun = (id) =>
    {
       navigate('/server-details', {
       state: {
        server_id : id
       }
       })
    }
  return (
    <>
      {/* Donghnut Chart & Progress Bar */}
    <div className={styles.server_chart_main_div}>
        {/* Lead Industry */}
        <Row className='m-0'>
         
        <Col lg={3} md={5} 
        className={`${styles.server_chart_col} p-0`}>
        <p className={styles.sever_chart_prog_title}>
        Server Information
        </p>
          {
          //doughnut_data.length !== 0 &&
          <>
       
        <Doughnut data={chart1Data} options={options1} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.server_chart} />
        </>
          // :
          // <NoDataFound/>
          }
        </Col>

        <Col lg={9}  md={7} className={styles.progress_server_col}>
        <div className={styles.server_progress_main_div}>
        <p className={`${styles.sever_chart_prog_title} mb-0`}>
        Utilisation
        </p>


      <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
          <div className='dash_date_range_main_div'>
           <Form.Control type="text" className='dash_date'
                          value={`${format(dateRange.start,'MM/dd/yyyy')} - ${format(dateRange.end,'MM/dd/yyyy')}`}
                         />
          <FaCalendarAlt className='dash_cal_icon'/>

      </div>
          </DateRangePicker>
        </div>
        {
          progress_data.length !== 0 ?
          <>
         
         {/* Progress bar */}
        
         <Row>
          {
            progress_data.map((val,index)=>{
              return <Col md={6} className={`${styles.server_utilisation_col_left} ${styles.server_utilisation_col}`} key={index}>
                <div onClick={()=>detail_fun(val.server_id)} className={styles.server_ultilisation_div}>
              <ProgressBarComp name={val.server_name !== 'undefined' && val.server_name !== null ? val.server_name : ''} 
                               percentage={val.usage_percent !== 'undefined' && val.usage_percent !== null ? val.usage_percent : 0}
              />
              </div>
               </Col>
            })
          }
         </Row>
          </>
          :
          <Row>
         <Col md={6} className={`${styles.server_utilisation_col_left} ${styles.server_utilisation_col}`}>
                <div className={styles.server_ultilisation_div}>
              <ProgressBarComp name={'No data'} 
                               percentage={0}
              />
              </div>
               </Col>
               </Row>
        }
        </Col>
    
    
    </Row>

    </div>
    {/* End of Donghnut & Progress Bar */}
    </>
  )
}

export default Section1
