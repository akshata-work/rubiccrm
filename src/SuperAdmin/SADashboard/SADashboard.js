import React, { useEffect, useRef, useState } from 'react'

//CSS
import styles from '../styles/SADashboard/SADashboard.module.css'

//Images
import growth_inc from '../../assets/growth_inc.svg'
import growth_desc from '../../assets/growth_desc.svg'

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

//Line Chart
import { Line } from 'react-chartjs-2';

//Tabs
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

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
import { Col, Form, InputGroup, Row, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleLeft, FaAngleRight, FaAngleUp, FaCalendarAlt } from 'react-icons/fa';

//Doughnut
import { ArcElement, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

//Bar Graph
import { Bar } from 'react-chartjs-2';
import { BarElement} from 'chart.js';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import WeekTeamPerformance from './Component/WeekTeamPerformance';
import MonthlyPerformance from './Component/MonthlyPerformance';
import YearPerformance from './Component/YearPerformance';

//Funnel Chart
import D3Funnel from 'd3-funnel';

//Date
import {format} from 'date-fns'
import NoDataFound from '../CommonComponent/NoDataFound';



ChartJS.register(
    LineElement,
    PointElement,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    CategoryScale,
    ArcElement, Tooltip, Legend,
    BarElement,
);



function SADashboard() {

  //Date Range
  const [dateRange, setDateRange] = useState({ start: new Date(), end: new Date() });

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
    intersect: false, // Ensures tooltip appears even if hovering between points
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
const tooltipWidth = tooltipEl.offsetWidth || 202; // Default width of tooltip mentioned above  tooltipEl.style.width = '202px';
const tooltipHeight = tooltipEl.offsetHeight || 60; // Approximate height

let left = chartRect.left + window.scrollX + tooltipModel.caretX + 20;
let top = chartRect.top + window.scrollY + tooltipModel.caretY - 30;

// Ensure tooltip does not overflow the right edge
if (left + tooltipWidth > window.innerWidth) {
  left = window.innerWidth - tooltipWidth - 10; // Adjust to fit
}

// Ensure tooltip does not overflow the left edge
if (left < 10) {
  left = 10;
}

// Ensure tooltip does not overflow the bottom edge
if (top + tooltipHeight > window.innerHeight) {
  top = window.innerHeight - tooltipHeight - 10;
}

// Ensure tooltip does not overflow the top edge
if (top < 10) {
  top = 10;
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


//Doughnut Chart
const doughnut_options = {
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
          tooltipEl.style.width = '76px';
          tooltipEl.style.position = 'absolute';
          tooltipEl.style.background = '#ffffff';
          tooltipEl.style.border = '1px solid #EEEEEE';
          tooltipEl.style.borderRadius = '24px 24px 24px 0px';
          tooltipEl.style.padding = '20px 15px';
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
    
        let innerHtml = `<div style="display: flex; flex-direction: column; gap:5px; position: relative">`;
    
        tooltipModel.dataPoints.forEach((point) => {
          const { dataset, raw,label } = point; //dataset gives borderColor,label and raw gives data
          //Adding another div to the innerHTML
          innerHtml += `
              <span style="font-size: 14px; color: #131313">${label}</span>
              <span style="font-size: 14px; color: ${dataset.backgroundColor[point.dataIndex]}; font-weight: 600">₹${raw.toLocaleString()}</span>
               <div style="
                          position: absolute;
                          bottom: -30px;
                          left: -25%;
                          transform: translateX(-50%);
                         width: 0; 
                         height: 0; 
                         border-left: 0px solid transparent;
                         border-right: 10px solid transparent;
                         border-top: 10px solid #fff;"></div>
              `;
        });
    
        innerHtml += `</div>`;
        tooltipEl.innerHTML = innerHtml;

        // Get chart position the tooltip position
        const chartRect = context.chart.canvas.getBoundingClientRect();
        const tooltipWidth = tooltipEl.offsetWidth || 202; // Default width of tooltip mentioned above  tooltipEl.style.width = '202px';
        const tooltipHeight = tooltipEl.offsetHeight || 60; // Approximate height
        
        let left = chartRect.left + window.scrollX + tooltipModel.caretX + 10;
        let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 10;
        
        
        // Ensure tooltip does not overflow the right edge
        if (left + tooltipWidth > window.innerWidth) {
          left = window.innerWidth - tooltipWidth - 10; // Adjust to fit
        }
        
        // Ensure tooltip does not overflow the left edge
        if (left < 10) {
          left = 10;
        }
        
        // Ensure tooltip does not overflow the bottom edge
        if (top + tooltipHeight > window.innerHeight) {
          top = window.innerHeight - tooltipHeight - 10;
        }
        
        // Ensure tooltip does not overflow the top edge
        if (top < 10) {
          top = 10;
        }
        
        tooltipEl.style.left = `${left}px`;
        tooltipEl.style.top = `${top}px`;
        tooltipEl.style.opacity = 1;
      }
    },
  },
  // cutout : '100%'
}
 
const doughnutLabel = {
  id: 'doughnutLabel',
  afterDatasetsDraw(chart, args, plugins){
     const {ctx} = chart;
     //Getting X and Y coordinate bcoz need to print the data in the center
     //console.log(chart.getDatasetMeta(0).data[0])
     const centerX = chart.getDatasetMeta(0).data[0].x;
     const centerY = chart.getDatasetMeta(0).data[0].y;

     //Text
     ctx.save();
     ctx.font = '600 15px "Work Sans", sans-serif';
     ctx.fillStyle = '#000000';
     ctx.textAlign = 'center';
     ctx.textBaseAlign = 'middle'
     ctx.fillText('₹4,09,911',centerX,centerY)
     //If we want to print data instead of text
     //ctx.fillText(`$ ${data.datasets[0].data[0]}`,centerX,centerY)
  }
}

const doughnut_data = {
  labels: ['Staah', 'D&H', 'W&M', 'DM'],
  datasets: [
    {
      label: 'Department',
      data: [15, 15, 15, 53],
      backgroundColor: ['#713FFF', '#E3E72D', '#21D373', '#31CBED'],
      hoverBackgroundColor: ['#713FFF', '#E3E72D', '#21D373', '#31CBED']
    }
  ]
};
//End of Doughnut chart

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

const bar_options = {
  responsive: true,
  interaction: {
    mode: 'index', // Ensures all datasets at the same index are shown
    intersect: false, // Ensures tooltip appears even if hovering between points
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
        enabled: false, // Disable default tooltip
        external: function (context) {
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
          const tooltipWidth = tooltipEl.offsetWidth || 202; // Default width of tooltip
          const tooltipHeight = tooltipEl.offsetHeight || 60; // Approximate height
          
          let left = chartRect.left + window.scrollX + tooltipModel.caretX + 20;
          let top = chartRect.top + window.scrollY + tooltipModel.caretY - 30;
          
          // Ensure tooltip does not overflow the right edge
          if (left + tooltipWidth > window.innerWidth) {
            left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 20; // Shift left
          }
          
          // Ensure tooltip does not overflow the left edge
          if (left < 10) {
            left = 10;
          }
          
          // Ensure tooltip does not overflow the bottom edge
          if (top + tooltipHeight > window.innerHeight) {
            top = window.innerHeight - tooltipHeight - 10;
          }
          
          // Ensure tooltip does not overflow the top edge
          if (top < 10) {
            top = 10;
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

// Table
const dummy_data = [
        { id: 1, client: 'Neeraj Shah', industry: 'Hotel', service: 'Social Media', mobile: '94829 29389',referred_by: 'Sachin Patil' },
        { id: 2, client: 'John Doe',  industry: 'IT', service: 'Hosting', mobile: '64829 29389',referred_by: 'Preeti Savant'  },
    ];

    const [clients_data,setClients_data] = useState([])

    useEffect(()=>{
        setClients_data(dummy_data)
    },[])
  
    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedLeads = GetTableSortColumn(clients_data,column,sortConfig, setSortConfig)
    setClients_data(sortedLeads);
    };

    //Team Tab
    const [team_cat,setTeam_cat] = useState('week')

    
   
    //Funnel chart
  useEffect(() => {
    const chart = new D3Funnel('#funnel');
    chart.draw([
      ['Total Lead', 80],
      ['Total Pitched', 20],
      ['Converted', 10],
    ], {
      chart: {
        curve: { 
          enabled: true, 
          height: 40  // Increases curvature (radius)
        }, 
        width:200,
        height: 200,  // Reduces the overall funnel height
       }, // Straight funnel (no bottleneck)
      block: {
        dynamicHeight: true,
        fill: {
          type: 'solid', // Options: 'solid', 'gradient'
          scale: ['#2DCFF5','#1888AF','#135E78'] // Custom Colors
        },
      },
      funnel: { neckHeight: 0, neckWidth: 1 }, // Removes the bottleneck
      label: {
        enabled: false  // Hides the text inside the funnel
      }
    });
  }, []);

  //Meetings Date
  const [currentDate_meeting, setCurrentDate_meeting] = useState(new Date());
  const prevBtn_fun = () =>
  {
    const nextMonth = new Date(currentDate_meeting);
    nextMonth.setMonth(nextMonth.getMonth() - 1);
    setCurrentDate_meeting(nextMonth);
  }

  const nextBtn_fun = () =>
  {
    const nextMonth = new Date(currentDate_meeting);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setCurrentDate_meeting(nextMonth);
  }

  //Meeting
  const meet_ref = useRef([])
  const meet_open_fun = (id) =>
  {
    meet_ref.current[id].classList.toggle(styles.meet_active)
  }
  return (
    <>
      {/* Top Bar */}
      <div className={styles.dash_top_bar_main_div}>
          <p>
          Welcome Back, Vikash Kumar
          </p>
          
          
          <DateRangePicker onApply={handleEvent} 
                           initialSettings={{ startDate: new Date(), endDate: new Date() }}>
          <div className={styles.dash_date_range_main_div}>
           <Form.Control type="text" className={styles.dash_date} 
                          value={`${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`}
                         />
          <FaCalendarAlt className={styles.dash_cal_icon}/>

      </div>
          </DateRangePicker>

      </div>
      {/* End of Top Bar */}
     
     {/* Line and Pie Graph */}
     <Row className='m-0'>
      <Col lg={5} className={styles.dash_line_graph_left_col}>
      <div className={styles.dash_line_graph_main_div}>
        <p className={styles.dash_line_title}>
        Year-over-Year Comparison
        </p>
      <Line data={data} options={options} />
      
      </div>
      </Col>

      <Col lg={7} className={styles.dash_top_doughnut_revenu_col}>
      <Row className='h-100'>
        <Col md={6} className={styles.dougnut_col}>
        <div className={styles.doughnut_main_div}>
        <Doughnut data={doughnut_data} options={doughnut_options} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.dash_doughnut_chart} />
        </div>
        </Col>

        <Col md={6}>
        <div className={styles.dash_revenue_content_mian_div}>
          {/* Div 1 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Revenue
            </p>

            <p className={styles.dash_revenue_amt}>
            ₹34,201
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div>
        </div>
         
         {/* Div 2 */}
         <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Sales
            </p>

            <p className={styles.dash_revenue_amt}>
            34,201
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div>
        </div>

        {/* Div 3 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Going On
            </p>

            <p className={styles.dash_revenue_amt}>
            340
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#F5E9EA',
                        color: "#9E0909"
                }}>
            <img src={growth_desc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div>
        </div>

        {/* Div 4 */}
        <div className={styles.dash_revenue_main_div}>
           <div>
            <p className={styles.dash_revenue_title}>
            Total Leads
            </p>

            <p className={styles.dash_revenue_amt}>
            2,480
            </p>
           </div>

           <div className={styles.dash_revenue_percen_div}
                style={{
                        backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            <img src={growth_inc} alt='growth' className={styles.dash_revenue_growth_img}/> +9.33%
           </div>
        </div>

        </div>
       
        </Col>
      </Row>
      </Col>
     </Row>

     {/* Bar Graph */}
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
    

    {/* Table and Funnel */}
    <div className={styles.tbl_graph_main_div}>
     <Row className='m-0'>
      <Col lg={8} className={styles.dash_line_graph_left_col}>
      <div className={styles.tbl_graph_div}>
      <Tabs
      defaultActiveKey="new_clients"
      className={styles.dash_tab}
    >
      <Tab eventKey="new_clients" title="New Clients">
      {
            clients_data.length !== 0 &&
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center justify-content-center'>
                            Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Mobile <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Referred By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
                                </div>
                        </div>
                    </th>
                   
                </tr>
            </thead>
            <tbody>
                {clients_data.map((val,index) => (
                    <tr key={index}>
                       
                        <td>
                        {val.client !== 'undefined' && val.client !== null ? val.client : ''}
                            
                        </td>
                        <td>
                        {val.industry !== 'undefined' && val.industry !== null ? val.industry : ''}  
                        </td>
                        <td className='d-flex justify-content-center'>
                          
                        {val.service !== 'undefined' && val.service !== null ? 
                        <div className={styles.dash_tbl_service_div}
                             style={{backgroundColor: '#EDF1F5'}}>
                        {val.service}
                        </div>
                        : ''}
                        
                        </td>
                        
                        <td>
                        {val.mobile !== 'undefined' && val.mobile !== null ? val.mobile : ''}
                        </td>

                        <td>
                        {val.referred_by !== 'undefined' && val.referred_by !== null ? val.referred_by : ''}
                            
                        </td>
                        
                       
                    </tr>
                ))}
            </tbody>
    </Table>
        }
      </Tab>
      <Tab eventKey="renewals" title="Renewals">
        <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
        
      </Tab>
      <Tab eventKey="terminations" title="Terminations">
      <div className={styles.tbl_no_data_found}>
          No Data found
        </div>
      </Tab>
    </Tabs>
      </div>

      {/* Bar Graph */}
      <div className={`${styles.tbl_graph_div} ${styles.tbl_hori_bar_graph_div}`}>
      <div className={styles.team_graph_div}>
        <p>
        Team Performance 
        </p>

        <div className={styles.team_tab_main_div}>
          <button className={team_cat === 'week' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('week')}>
            Week
          </button>

          <button className={team_cat === 'month' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('month')}>
            Month
          </button>

          <button className={team_cat === 'year' ? `${styles.team_tab_btn} ${styles.active}` : styles.team_tab_btn}
                  onClick={()=>setTeam_cat('year')}>
            Year
          </button>
        </div>
      </div>

      <div className='mt-3'>
        {
          team_cat === 'week' &&
          <WeekTeamPerformance/>
        }

        {
          team_cat === 'month' &&
          <MonthlyPerformance/> 
        }

        {
          team_cat === 'year' &&
          <YearPerformance/>
        }
        
      </div>
      
      </div>
      </Col>

      <Col lg={4} className={styles.funnel_col}>
      {/* Funnel */}
      <div className={`${styles.tbl_graph_div} ${styles.funnel_graph_div}`}>
       <p className={styles.tbl_graph_tiltle}>
       Lead Funnel
       </p>
      
        <div id="funnel"/>

        <div className={styles.funnel_progress_bar_main_div}>
        {/* Total Lead */}
        <div className={styles.funnel_val_div}>
        <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#2DCFF5"}}></div>
          <p>
          Lead :
          </p>
          </div>
          <p>
          84%
          </p>

        </div>

         {/* Total Pitched */}
         <div className={styles.funnel_val_div}>
          <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#1888AF"}}></div>
          
          <p>
          Pitched :
          </p>
          </div>
          <p>
          20%
          </p>
          

        </div>

         {/* Converted */}
         <div className={styles.funnel_val_div}>
         <div className='d-flex align-items-center gap-2'>
          <div className={styles.funnel_color_div} 
               style={{backgroundColor: "#135E78"}}></div>
         
          <p>
          Converted :
          </p>
          </div>
          <p>
          10%
          </p>

        </div>

        </div>
    
      </div>

      {/* Meetings */}
      <div className={styles.meeting_tab_div}>
        <div className={styles.meeting_cal_main_div}>
         <button onClick={()=>prevBtn_fun()}>
          <FaAngleLeft/>
         </button>

         <p>
         {format(new Date(currentDate_meeting), 'MMMM yyyy')}
         </p>

         <button onClick={()=>nextBtn_fun()}>
          <FaAngleRight/>
         </button>
      </div>

      <div>
      <Tabs
      defaultActiveKey="meetings"
      className={`${styles.dash_tab} ${styles.meeting_tab}`}
    >
      <Tab eventKey="meetings" title="Meetings">
        {/* Div 1 */}
      <div className={styles.dash_meet_main_div}>
         <div className='d-flex justify-content-between align-items-center'>
           <div className={styles.dash_meetname_div} 
                style={{backgroundColor: '#189E0914',
                        color: "#189E09"
                }}>
            Marketing Bussiness
           </div>

           <div className={styles.dash_meet_arrow_div}
                onClick={()=>meet_open_fun(1)}>
            <FaAngleDown/>
           </div>
         </div>

         <div className={`${styles.meet_content_div} mt-3`} 
              ref={(el)=>meet_ref.current[1] = el}>
          <p className={styles.dash_meet_title}>
          Meeting with Leslie Perez
          </p>

          <p className={styles.dash_meet_time}>
          09:00 - 09:45 AM (UTC)
          </p>
         </div>
      </div>

       {/* Div 2 */}
       <div className={styles.dash_meet_main_div}>
         <div className='d-flex justify-content-between align-items-center'>
           <div className={styles.dash_meetname_div} 
                style={{backgroundColor: '#9E090914',
                        color: "#9E0909"
                }}>
            Brainstorming Session
           </div>

           <div className={styles.dash_meet_arrow_div}
                  onClick={()=>meet_open_fun(2)}>
            <FaAngleDown/>
           </div>
         </div>

         <div className={`${styles.meet_content_div} mt-3`} 
              ref={(el)=>meet_ref.current[2] = el}>
          <p className={styles.dash_meet_title}>
          Meeting with Leslie Perez
          </p>

          <p className={styles.dash_meet_time}>
          09:00 - 09:45 AM (UTC)
          </p>
         </div>
      </div>
      </Tab>
      <Tab eventKey="top_10_clients" title="Top 10 Clients">
      {/* <div className={styles.tbl_no_data_found}>
          No Data found
        </div> */}
        <NoDataFound/>
      </Tab>
    </Tabs>
      </div>
        
        </div>


      </Col>
     </Row>
    </div>
        {/* {console.log('currentDate_meeting:',currentDate_meeting)} */}
    </>
  )
}

export default SADashboard
