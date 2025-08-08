import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaAngleDown, FaAngleUp, FaCalendarAlt } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';

//Icons
import { CiMail } from "react-icons/ci";
import { MdOutlineAssignmentInd } from "react-icons/md";

//Chart
import { Chart as ChartJS, ArcElement, Tooltip, Legend, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useSelector } from 'react-redux';
import NoDataFound from '../CommonComponent/NoDataFound';
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import useGetSources from '../../CustomHooks/useGetSources';
import MainUpdateStatusModal from './UpdateStatusModal/MainUpdateStatusModal';
import useLeadStatus from '../../CustomHooks/useLeadStatus';
import Loader from '../../CommonComponents/Loader';
import useGetDoughnutService from './useGetDoughnutService';
import useGetDoughnutStatus from './useGetDoughnutStatus';
import useGetDoughnutSource from './useGetDoughnutSource';
import { useReactToPrint } from 'react-to-print';
import ExportLayout from './ExportLayout/ExportLayout';
import MessageToast from '../CommonComponent/MessageToast';
import ReallocationModal from './ReallocationModal/ReallocationModal';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import { endOfMonth, format, startOfMonth } from 'date-fns';

//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import useGetDoughnutIndustry from './useGetDoughnutIndustry';
import { GetTotalRevenue } from './GetTotalRevenue';
ChartJS.register(ArcElement, Tooltip, Legend);

function ViewLeads() {

    const [leadsData,setLeadsData] = useState([])
    const [originalDataLeads,setOriginalDataLeads] = useState([]) //For search store the original data
    const [total_pages,setTotal_pages] = useState()

   const source_arr = useGetSources()

   const industry_arr = useGetIndustries()
   const [status_update_check,setStatus_update_check] = useState(false)
   const [loading,setLoading] = useState(false)
   const [reallocateLead_modal,setReallocateLead_modal] = useState(false)
    const [dateRange, setDateRange] = useState({ 
          start: startOfMonth(new Date()),
          end: endOfMonth(new Date()),
         });

     //List of users
    const [user,setUser] = useState([])
    useEffect(()=>{
      getUser()
    },[])

    const getUser = async() =>
    {
         try
                {
                  const res_data = await GetUserList(auth_token);
                  //console.log('user list:',res_data)
                  if(res_data.status === '1')
                  {
                    setUser(res_data.data)
                  }
                  else 
                  {
                    setUser([])
                  }
                }
                catch(error)
                {
                   console.error('API error:',error)
                }
    }

    //Pagination hook
    const [page_id,setPage_id] = useState(1)
    //const [total_leads,setTotal_leads] = useState(0)
   
    //Token
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
       setStatus_update_check(false) //Change so that it could hit api again
        get_leads()
    },[status_update_check,page_id,reallocateLead_modal,dateRange.start,dateRange.end,user])


    const get_leads = async () =>
        {
            //console.log('page_id:',page_id)
            //console.log(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`)
            try
            {
               let apiUrl = `${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`;

            if (dateRange.start && dateRange.end) //This handles empty,undefined aand null
              {
              apiUrl += `&from_date=${format(new Date(dateRange.start),'yyyy-MM-dd')}&to_date=${format(new Date(dateRange.end),'yyyy-MM-dd')}`;
            }
            //console.log('list_apiUrl:',apiUrl)
            const response = await fetch(apiUrl,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token' : auth_token
                }
            })

            const res_data = await response.json()
            //console.log('res_data_list:',res_data)
            if(res_data.status === '1')
            {
              const data = res_data.leads.map((val)=>({
                ...val,
                created_date: val.created ? format(new Date(val.created),'dd-MM-yyyy') : '-',
                closure_date: val.estimated_closure_date ? format(new Date(val.estimated_closure_date),'dd-MM-yyyy') : '-',
                assigned_to_format: val.assigned_to ? get_assigned_to_name(val.assigned_to) : '-',
                total_est_revenue: (val.estimated_revenue || val.estimated_revenue_annually || val.estimated_revenue_monthly) ? 
                                  GetTotalRevenue(val.estimated_revenue,val.estimated_revenue_annually,val.estimated_revenue_monthly) : '-'
              }))
              //console.log('res_data_list_data:',data)
                setLeadsData(data)
                setOriginalDataLeads(data) //For search bar
                setTotal_pages(res_data.total_pages)
                setLoading(true)
            }
            else
            {
                setLeadsData([])
            }
          }
          catch(error)
                {
                  console.error('API error:',error)
                }
        }
  
    //Assigned to name
    const get_assigned_to_name = (user_id) =>
    {
      if(user.length !== 0)
      {
        const result = user.find((val) => val.id === parseInt(user_id))
        if(result)
        {
          return `${result.first_name} ${result.last_name}`
        }
      }
    }
    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedLeads = GetTableSortColumn(leadsData,column,sortConfig, setSortConfig)
    setLeadsData(sortedLeads);
    };

    const navigate = useNavigate()

    // Detail page
    const lead_detail_fun = (id) =>
    {
       navigate('/lead-details',{
        state:{
        lead_id: id
       }
    })
    }

    // Doughnut Chart

    // const options = {
    //     responsive: true,
    //     interaction: {
    //         mode: 'index', // Ensures all datasets at the same index are shown
    //         intersect: true, // Ensures tooltip appears even if hovering between points
    //       },
    //     plugins: {
    //         legend: {
    //             display: false,
    //         },
    //         tooltip: {
    //             enabled: false, // Disable default tooltip
    //             external: function (context) {
    //               let tooltipEl = document.getElementById('chart-tooltip-doughnut');
              
    //               if (!tooltipEl) {
    //                 tooltipEl = document.createElement('div');
    //                 tooltipEl.id = 'chart-tooltip-doughnut';
    //                 // tooltipEl.style.width = '100px';
    //                 tooltipEl.style.position = 'absolute';
    //                 tooltipEl.style.background = '#ffffff';
    //                 tooltipEl.style.border = '1px solid #EEEEEE';
    //                 tooltipEl.style.borderRadius = '24px 24px 24px 0px';
    //                 tooltipEl.style.padding = '10px 15px';
    //                 tooltipEl.style.pointerEvents = 'none';
    //                 tooltipEl.style.boxShadow = '0px 3px 5px 0px #0000001A';
    //                 tooltipEl.style.transition = 'all 0.2s ease-out';
    //                 tooltipEl.style.zIndex = '10'
    //                 document.body.appendChild(tooltipEl);
    //               }
              
    //               const tooltipModel = context.tooltip;
    //               if (tooltipModel.opacity === 0) {
    //                 tooltipEl.style.opacity = 0;
    //                 return;
    //               }
              
    //               // Check if all datasets appear
    //               //console.log("Tooltip Data Points:", tooltipModel.dataPoints);
              
    //               let innerHtml = `<div style="display: flex; flex-direction: column; position: relative; z-index:15">`;
              
    //               tooltipModel.dataPoints.forEach((point) => {
    //                 const { dataset, raw,label } = point; //dataset gives borderColor,label and raw gives data
    //                 //Adding another div to the innerHTML
    //                 innerHtml += `
    //                     <span style="font-size: 12px; font-weight: 600; color: #131313; margin-bottom: 0px; text-transform: uppercase;
    //                                   word-break: break-word;">
    //                     ${label}
    //                     </span>
    //                     <span style="font-size: 16px; color: ${dataset.backgroundColor[point.dataIndex]}; font-weight: 700">
    //                     ${label === 'No Data' ? '0' : raw.toLocaleString()}
    //                     </span>
    //                     `;
    //               });
              
    //               innerHtml += `</div>`;
    //               tooltipEl.innerHTML = innerHtml;
          
    //               // Get chart position the tooltip position
    //               const chartRect = context.chart.canvas.getBoundingClientRect();
    //               const tooltipWidth = tooltipEl.offsetWidth || 180;
    //               const tooltipHeight = tooltipEl.offsetHeight || 50;
          
    //               let left = chartRect.left + window.scrollX + tooltipModel.caretX + 15;
    //               let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 10;
          
    //               // Prevent overflowing right
    //               if (left + tooltipWidth > window.innerWidth) {
    //                   left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 15;
    //               }
          
    //               // Prevent overflowing left
    //               if (left < 10) {
    //                   left = 10;
    //               }
          
    //               // Prevent overflowing top
    //               if (top < 10) {
    //                   top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
    //               }
          
    //               tooltipEl.style.left = `${left}px`;
    //               tooltipEl.style.top = `${top}px`;
    //               tooltipEl.style.opacity = 1;
    //             }
    //           },
    //     },
    //     cutout: '80%'
    // };
  
    //To show the tooltip on load
    const generateOptions = (tooltipId, customText) => {
  let tooltipShown = false; // closure variable

  return {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: true,
    },
    customText: customText,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
        external: function (context) {
          const tooltipModel = context.tooltip;

          let tooltipEl = document.getElementById(tooltipId);
          if (!tooltipEl) {
            tooltipEl = document.createElement('div');
            tooltipEl.id = tooltipId;
            tooltipEl.style.position = 'absolute';
            tooltipEl.style.background = '#ffffff';
            tooltipEl.style.border = '1px solid #EEEEEE';
            tooltipEl.style.borderRadius = '24px 24px 24px 0px';
            tooltipEl.style.padding = '10px 15px';
            tooltipEl.style.pointerEvents = 'none'; // don't capture mouse
            tooltipEl.style.boxShadow = '0px 3px 5px 0px #0000001A';
            tooltipEl.style.transition = 'all 0.2s ease-out';
            // tooltipEl.style.zIndex = '10';
            // document.body.appendChild(tooltipEl); //This adds to the document body so it doesn't get removed when the page is changed before the chart tooltip is loaded
            // ✅ Append inside the chart container, not document.body
            const chartCanvas = context.chart.canvas;
            chartCanvas.parentNode.appendChild(tooltipEl);
          }
          
          if (tooltipModel.opacity === 0) {
            // tooltipEl.style.opacity = 0;
            // return;
            const chart = context.chart;

  const data = chart.data.datasets?.[0]?.data || [];
if (!data.length) return; //If from api the data is coming empty so that the page does'nt break

const maxValue = Math.max(...data);
if (maxValue === -Infinity) return; //If from api the data is coming empty so that the page does'nt break

const maxIndex = data.indexOf(maxValue);
const segment = chart.getDatasetMeta(0).data?.[maxIndex];
if (!segment) return; //If from api the data is coming empty so that the page does'nt break

  const label = chart.data.labels[maxIndex];
  const value = chart.data.labels[maxIndex] !== "No Data" ? data[maxIndex] : 0; //When there is no data coming from the api than it should show 0 in place of 1 since in the fallback 
  const color = chart.data.datasets[0].backgroundColor[maxIndex];

  const innerHtml = `
    <div style="display: flex; flex-direction: column;">
      <span style="font-size: 12px; font-weight: 600; color: #131313;">${label}</span>
      <span style="font-size: 16px; color: ${color}; font-weight: 700">${value.toLocaleString()}</span>
    </div>`;

  tooltipEl.innerHTML = innerHtml;

   const chartRect = context.chart.canvas.getBoundingClientRect();
          const tooltipWidth = tooltipEl.offsetWidth || 180;
          const tooltipHeight = tooltipEl.offsetHeight || 50;

          let left = chartRect.left + window.scrollX + tooltipModel.caretX + 15;
          let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 10;

          if (left + tooltipWidth > window.innerWidth) {
            left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 15;
          }
          if (left < 10) left = 10;
          if (top < 10) {
            top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
          }

          tooltipEl.style.left = `${left}px`;
          tooltipEl.style.top = `${top}px`;
  tooltipEl.style.opacity = 1;
  return; // prevent normal hover tooltip rendering
          }

          let innerHtml = `<div style="display: flex; flex-direction: column;">`;

          tooltipModel.dataPoints.forEach((point) => {
            const { dataset, raw, label } = point;
            innerHtml += `
              <span style="font-size: 12px; font-weight: 600; color: #131313;">
                ${label}
              </span>
              <span style="font-size: 16px; color: ${dataset.backgroundColor[point.dataIndex]}; font-weight: 700">
                ${label === 'No Data' ? '0' : raw.toLocaleString()}
              </span>
            `;
          });

          innerHtml += `</div>`;
          tooltipEl.innerHTML = innerHtml;

          const chartRect = context.chart.canvas.getBoundingClientRect();
          const tooltipWidth = tooltipEl.offsetWidth || 180;
          const tooltipHeight = tooltipEl.offsetHeight || 50;

          let left = chartRect.left + window.scrollX + tooltipModel.caretX + 15;
          let top = chartRect.top + window.scrollY + tooltipModel.caretY - tooltipHeight - 10;

          if (left + tooltipWidth > window.innerWidth) {
            left = chartRect.left + window.scrollX + tooltipModel.caretX - tooltipWidth - 15;
          }
          if (left < 10) left = 10;
          if (top < 10) {
            top = chartRect.top + window.scrollY + tooltipModel.caretY + 10;
          }

          tooltipEl.style.left = `${left}px`;
          tooltipEl.style.top = `${top}px`;
          tooltipEl.style.opacity = 1;
        },
      },
    },
    animation: {
      onComplete: (animation) => {
        if (tooltipShown) return; // prevent repeat
        tooltipShown = true; // mark as done

        const chart = animation.chart;
        const data = chart.data.datasets?.[0]?.data || [];
if (!data.length) return;

const maxValue = Math.max(...data);
if (maxValue === -Infinity) return;

const maxIndex = data.indexOf(maxValue);
const segment = chart.getDatasetMeta(0).data?.[maxIndex];
if (!segment) return;


        if (segment) {
          chart.setActiveElements([{ datasetIndex: 0, index: maxIndex }]);
          chart.tooltip.setActiveElements(
            [{ datasetIndex: 0, index: maxIndex }],
            { x: segment.x, y: segment.y }
          );
          chart.update();
        }
      },
    },
    cutout: '80%',
  };
};

 // Handle mouse leave - restore highest tooltip
  const handleMouseLeave = (e) => {
     //console.log('Mouse left canvas', e.target);
    // Get canvas from event target
    const canvas = e.target;

    // Get Chart instance by canvas id
    const chart = ChartJS.getChart(canvas);

    if (!chart) return;

    const data = chart.data.datasets?.[0]?.data || [];
    //console.log('data:',data)
if (!data.length) return;

const maxValue = Math.max(...data);
if (maxValue === -Infinity) return;

const maxIndex = data.indexOf(maxValue);
const segment = chart.getDatasetMeta(0).data?.[maxIndex];
if (!segment) return;

    if (segment) {
      chart.setActiveElements([{ datasetIndex: 0, index: maxIndex }]);
      chart.tooltip.setActiveElements(
        [{ datasetIndex: 0, index: maxIndex }],
        { x: segment.x, y: segment.y }
      );
      chart.update();
    }
  };

  // Handle mouse enter - clear active tooltip so hover works
  const handleMouseEnter = (e) => {
     //console.log('Mouse enter canvas', e.target);
    const canvas = e.target;
    const chart = ChartJS.getChart(canvas);
    if (!chart) return;

    chart.setActiveElements([]);
    chart.tooltip.setActiveElements([], { x: 0, y: 0 });
    chart.update();
  };

  //To clear the tooltip from the DOM which comes on load so that it is not shown in other places
  useEffect(() => {
  // return () => {
  //   const tooltipIds = [
  //     'chart-tooltip-doughnut-1',
  //     'chart-tooltip-doughnut-2',
  //     'chart-tooltip-doughnut-3',
  //     'chart-tooltip-doughnut-4',
  //   ];

  //   // tooltipIds.forEach((id) => {
  //   //   const el = document.getElementById(id);
  //   //   if (el) el.remove();
  //   // });
  //    tooltipIds.forEach((id) => {
  //     const el = document.getElementById(id);
  //     if (el && el.parentNode) {
  //       el.parentNode.removeChild(el);
  //     }
  //   });
  // };

  return () => {
    document.querySelectorAll('[id^="chart-tooltip-doughnut"]').forEach(el => {
      if (el?.parentNode) el.parentNode.removeChild(el);
    });
  };
}, []);
    
    const doughnutLabel = {
        id: 'doughnutLabel',
        afterDatasetsDraw(chart, args, plugins) {
            const { ctx } = chart;
            const centerX = chart.getDatasetMeta(0).data[0].x;
            const centerY = chart.getDatasetMeta(0).data[0].y;
            
           // Correct way to access custom text
        const mainText = chart.config.options.customText?.main || 'Default Main';
        const subText = chart.config.options.customText?.sub || '0';

            ctx.save();
            ctx.font = '500 18px "Inter", sans-serif';
            ctx.fillStyle = '#000000';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            ctx.fillText(subText, centerX, centerY - 8); //Ref is used since the current value was not coming once the API was getting hit

           ctx.font = '300 14px "Inter", sans-serif';
            // Display "2,300" and "Industry" on two separate lines
            ctx.fillText(mainText, centerX, centerY + 8); // First line
        }
    };
    
    //The different Data for all the three doughnut
    const [graph_loading,setGraph_loading] = useState({
      service: false,
      status: false,
      source: false,
      industry: false
    })
    //Industry
     const industry_doughnut_arr = useGetDoughnutIndustry(format(new Date(dateRange.start),'yyyy-MM-dd'),format(new Date(dateRange.end),'yyyy-MM-dd'))
    const [industry_doughnut,setIndustry_doughnut] = useState([])
    const [industry_total,setIndustry_total] = useState()
   //console.log('industry_doughnut_arr:',industry_doughnut_arr)
    useEffect(()=>{
      if(industry_doughnut_arr.status === '1')
        {
          setIndustry_doughnut(industry_doughnut_arr.breakdown)
          if(industry_doughnut_arr.length !== 0)
          {
            setIndustry_total(industry_doughnut_arr.total)
          }
          else
          {
            setIndustry_total(0)
          }
          setGraph_loading({
            ...graph_loading,
            industry: true
          })
        }
        else
        {
          setIndustry_doughnut([])
          setGraph_loading({
            ...graph_loading,
            industry: true
          })
        }
    },[industry_doughnut_arr])
    
    const industry_noDataFallback = [
  {
    label: 'No Data',
    value: 1, // Only for rendering the circle
    color: '#e0e0e0' // Light gray or neutral color
  }
];
    //Industry
    const isAllZero_industry = (data) => data.every(item => item.value === 0);//If all values are 0.If there is empty array than it will return true
    const DoughnutSafeData_industry = isAllZero_industry(industry_doughnut) ? industry_noDataFallback : industry_doughnut;
    //console.log(DoughnutSafeData_industry)
    const baseDataConfigService_industry = {
      labels: DoughnutSafeData_industry.map((val)=>val.label),
      datasets: [
          {
              backgroundColor:  DoughnutSafeData_industry.map((val)=>val.color),
              hoverBackgroundColor:  DoughnutSafeData_industry.map((val)=>val.color)
          }
      ]
  };

    const chart1Data_industry = { ...baseDataConfigService_industry, 
                         datasets: [{ ...baseDataConfigService_industry.datasets[0], 
                                        data:  DoughnutSafeData_industry.map((val)=>val.value) 
                                      }],
                         customText: { main: 'Industry',sub: industry_total }
                        };
    
  //   const options1_industry = {
  //             ...options,
  //          customText: { main: 'Industry',sub: 10 }
  //  };
  
  //Need to set the option this way so that tooltip id is different for each graph
  //Add this id in the useEffect below handleMouseEnter function so that the tooltip is removed from the DOM
  const options1_industry = generateOptions('chart-tooltip-doughnut-1', {
  main: 'Industry',
  sub: industry_total
});

   //Service
    //API data
    const service_doughnut_arr = useGetDoughnutService(format(new Date(dateRange.start),'yyyy-MM-dd'),format(new Date(dateRange.end),'yyyy-MM-dd'))
    const [service_doughnut,setService_doughnut] = useState([])
    const [service_total,setService_total] = useState()
    //console.log('service_doughnut:',service_doughnut_arr)
    useEffect(()=>{
      if(service_doughnut_arr.status === '1')
        {
          setService_doughnut(service_doughnut_arr.breakdown)
          if(service_doughnut_arr.length !== 0)
          {
            setService_total(service_doughnut_arr.total)
          }
          else
          {
            setService_total(0)
          }
          setGraph_loading({
            ...graph_loading,
            service: true
          })
        }
        else
        {
          setService_doughnut([])
          setGraph_loading({
            ...graph_loading,
            service: true
          })
        }
    },[service_doughnut_arr])
    
    const noDataFallback = [
  {
    label: 'No Data',
    value: 1, // Only for rendering the circle
    color: '#e0e0e0' // Light gray or neutral color
  }
];
    //Service
    const isAllZero_service = (data) => data.every(item => item.value === 0);//If all values are 0.If there is empty array than it will return true
    const serviceDoughnutSafeData_service = isAllZero_service(service_doughnut) ? noDataFallback : service_doughnut;
    const baseDataConfigService = {
      labels: serviceDoughnutSafeData_service.map((val)=>val.label),
      datasets: [
          {
              backgroundColor:  serviceDoughnutSafeData_service.map((val)=>val.color),
              hoverBackgroundColor:  serviceDoughnutSafeData_service.map((val)=>val.color)
          }
      ]
  };

    const chart1Data = { ...baseDataConfigService, 
                         datasets: [{ ...baseDataConfigService.datasets[0], 
                                        data:  serviceDoughnutSafeData_service.map((val)=>val.value) 
                                      }],
                         customText: { main: 'Service',sub: service_total }
                        };
    
  //   const options1 = {
  //             ...options,
  //          customText: { main: 'Service',sub: 10 }
  //  };
  
   //Need to set the option this way so that tooltip id is different for each graph
  //Add this id in the useEffect below handleMouseEnter function so that the tooltip is removed from the DOM
  const options1 = generateOptions('chart-tooltip-doughnut-2', {
  main: 'Service',
  sub: service_total
});

  //Status
  //API data
  const status_doughnut_arr = useGetDoughnutStatus(format(new Date(dateRange.start),'yyyy-MM-dd'),format(new Date(dateRange.end),'yyyy-MM-dd'))
  //console.log('status_doughnut:',status_doughnut_arr)
  const [status_doughnut,setStatus_doughnut] = useState([])
   const [status_total,setStatus_total] = useState()
  useEffect(()=>{
    if(status_doughnut_arr.status === '1')
      {
        setStatus_doughnut(status_doughnut_arr.breakdown)
        if(status_doughnut_arr.length !== 0)
          {
            setStatus_total(status_doughnut_arr.total)
          }
          else
          {
            setStatus_total(0)
          }
        setGraph_loading({
          ...graph_loading,
          status: true
        })
      }
      else
      {
        setStatus_doughnut([])
        setGraph_loading({
          ...graph_loading,
          status: true
        })
      }
  },[status_doughnut_arr])

  const isAllZero_status = (data) => data.every(item => item.value === 0);//If all values are 0
    const serviceDoughnutSafeData_status = isAllZero_status(status_doughnut) ? noDataFallback : status_doughnut;
  const baseDataConfigStatus = {
    labels: serviceDoughnutSafeData_status.map((val)=>val.label),
    datasets: [
        {
            backgroundColor: serviceDoughnutSafeData_status.map((val)=>val.color),
            hoverBackgroundColor: serviceDoughnutSafeData_status.map((val)=>val.color)
        }
    ]
};
    const chart2Data = { ...baseDataConfigStatus, 
                         datasets: [{ ...baseDataConfigStatus.datasets[0], data: serviceDoughnutSafeData_status.map((val)=>val.value) }],
                         customText: { main: 'Status',sub: status_total}
                        };
  // const options2 = {
  //   ...options,
  //   customText: { main: 'Status',sub: 10 }
  //   };
  
   //Need to set the option this way so that tooltip id is different for each graph
  //Add this id in the useEffect below handleMouseEnter function so that the tooltip is removed from the DOM
  const options2 = generateOptions('chart-tooltip-doughnut-3', {
  main: 'Status',
  sub: status_total
});

//Source
const source_doughnut_arr = useGetDoughnutSource(format(new Date(dateRange.start),'yyyy-MM-dd'),format(new Date(dateRange.end),'yyyy-MM-dd'))
//console.log('source_doughnut:',source_doughnut_arr)
const [source_doughnut,setSource_doughnut] = useState([])
const [source_total,setSource_total] = useState()
  useEffect(()=>{
    if(source_doughnut_arr.status === '1')
      {
        setSource_doughnut(source_doughnut_arr.breakdown)
        if(source_doughnut_arr.length !== 0)
          {
            setSource_total(source_doughnut_arr.total)
          }
          else
          {
            setSource_total(0)
          }
        setGraph_loading({
          ...graph_loading,
          source: true
        })
      }
      else
      {
        setSource_doughnut([])
        setGraph_loading({
          ...graph_loading,
          source: true
        })
      }
  },[source_doughnut_arr])

  const isAllZero_source = (data) => data.every(item => item.value === 0);//If all values are 0
    const serviceDoughnutSafeData_source = isAllZero_source(source_doughnut) ? noDataFallback : source_doughnut;
const baseDataConfigSource = {
  labels: serviceDoughnutSafeData_source.map((val)=>val.label),
  datasets: [
      {
          backgroundColor: serviceDoughnutSafeData_source.map((val)=>val.color),
          hoverBackgroundColor: serviceDoughnutSafeData_source.map((val)=>val.color)
      }
  ]
};
    const chart3Data = { ...baseDataConfigSource, 
                         datasets: [{ ...baseDataConfigSource.datasets[0], data: serviceDoughnutSafeData_source.map((val)=>val.value) }],
                         customText: { main: 'Source',sub: source_total }
                        };

// const options3 = {
//     ...options,
//     customText: {  main: 'Source',sub: 10  }
//    };


 //Need to set the option this way so that tooltip id is different for each graph
  //Add this id in the useEffect below handleMouseEnter function so that the tooltip is removed from the DOM
const options3 = generateOptions('chart-tooltip-doughnut-4', {
  main: 'Source',
  sub: source_total
});

    const [formData,setFormData] = useState({
        source: '',
        industry: '',
        sales: '',
        status: ''
    })
    const [filters, setFilters] = useState({});
   const handle_change = async (e) =>
   {
     const {name,value} = e.target
     let updatedFilters = { ...filters };

     updatedFilters[name] = value;
     setFormData({
      ...formData,
      [name]: value
     })

    //console.log("updatedFilters:", updatedFilters);
    setFilters(updatedFilters);

    // Convert object to query string, ensuring multiple values for the same key
    const queryString = new URLSearchParams(updatedFilters).toString();
     //console.log('queryString:',queryString)
     //API should be called if there is there data in queryString
     if(queryString)
     {
      let url = `${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`;
      if (dateRange.start && dateRange.end) //This handles empty,undefined aand null
      {
        url += `&${queryString}&from_date=${format(new Date(dateRange.start),'yyyy-MM-dd')}&to_date=${format(new Date(dateRange.end),'yyyy-MM-dd')}`;
      }
      else
      {
        url += `&${queryString}`;
      }
        
      console.log(url); // This will update dynamically based on checkboxes
       
        const response = await fetch(url,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': auth_token
            }
        })
        const res_data = await response.json()
        console.log('res_data_filter:',res_data)
        if(res_data.status === '1')
        {
          const data = res_data.leads.map((val)=>({
                ...val,
                created_date: val.created ? format(new Date(val.created),'dd-MM-yyyy') : '-',
                closure_date: val.estimated_closure_date ? format(new Date(val.estimated_closure_date),'dd-MM-yyyy') : '-',
                 assigned_to_format: val.assigned_to ? get_assigned_to_name(val.assigned_to) : '-',
                total_est_revenue: (val.estimated_revenue || val.estimated_revenue_annually || val.estimated_revenue_monthly) ? 
                                  GetTotalRevenue(val.estimated_revenue,val.estimated_revenue_annually,val.estimated_revenue_monthly) : '-'
              }))
            setLeadsData(data)
            setOriginalDataLeads(data) //For search bar
            //setTotal_pages(res_data.total_pages) //Set the total pages

        }
        else
        {
            setLeadsData([])
            setOriginalDataLeads([])
        }

     }
    
   }

   //No filter
   const no_filter_fun = () =>
   {
    //Call get_lead function and the page_id is set to 1
    setPage_id(1)
    get_leads()
    //Clearing the filters
    setFormData({
        source: '',
        industry: '',
        sales: '',
        status: ''
    })

     setFilters({})
    
   }

    //Search bar
       const [search_val,setSearch_val] = useState('')
   
       const onHandle_fun = (e) =>
       {
           setSearch_val(e.target.value)
           
           if(e.target.value !== '')
           {
            //Filtering
            const filtered_data = originalDataLeads.filter((val)=>
             val.created_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
             val.full_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
             val.company_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
             val.status?.toLowerCase().includes(e.target.value.toLowerCase())  ||
             val.assigned_to_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
             val.closure_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
             val.total_est_revenue?.toLowerCase().includes(e.target.value.toLowerCase())

            )
             
            //console.log('filtered_data:',filtered_data)
            setLeadsData(filtered_data) //updating the leads data
           }
           else //When searchbar is empty
           {
            setLeadsData(originalDataLeads) //updating the leads data
           }
       }

       
//Lead Status
  const lead_status = useLeadStatus()
  //console.log('lead_status:',lead_status)
    //Open Update modal
   const [update_status_id,setUpdate_status_id] = useState('')
   const [lead_id,setLead_id] = useState()
         const [update_status_modal,setUpdate_status_modal] = useState(false)
         const [est_closure_date,setEst_closure_date] = useState()
         const open_update_modal = (status_id,lead_id_val,est_date) =>
         {
            setLead_id(lead_id_val)
           setUpdate_status_id(status_id)
           setEst_closure_date(est_date ? est_date : '')
            setUpdate_status_modal(true)
         }

  //Pagination
  const handle_pagination_change = (e) =>
  {
    setPage_id(e.target.value)
  }

  //Convert to client
  const convert_client = (id) =>
  {
    navigate('/add-client',{
      state: {
        leadId: id
      }
    })
  }

   //Export
      const contentRef = useRef(null)
      const export_tbl = useReactToPrint({
        contentRef: contentRef,
        documentTitle: 'Leads List'
      })

      //CSV
      const headers = [
        { label: 'Created Date', key: 'created_date' },
        { label: 'Lead Name', key: 'full_name' },
        { label: 'Company Name', key: 'company_name' },
        { label: 'Handled By', key: 'assigned_to_format' },
        { label: 'Status', key: 'status' },
        { label: 'Estimated Closure Date', key: 'closure_date' },
         { label: 'Estimated Revenue', key: 'total_est_revenue' }
      ];
      const downloadCSV = () => {
        if(leadsData.length !== 0)
        {
          let csvContent = '';
        
        // Add headers
        csvContent += headers.map(header => `"${header.label}"`).join(',') + '\n';
    
        // Add data rows
        leadsData.forEach(item => {
          const row = headers.map(header => {
            
            const value = item[header.key];
            return `"${value == null ? '' : value}"`;//handles if value is undefined or null
          });
          csvContent += row.join(',') + '\n';
        });
    
        // Create blob and download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
    
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'Leads List.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    
        }
      };

      //Reallocation of lead
       const [toast_show,setToast_show] = useState(false)
           const [api_del_msg,setApi_del_msg] = useState('')
           const [color,setColor] = useState('')

      const reallocate_lead = (id) =>
      {
        setLead_id(id)
        setReallocateLead_modal(true)
      }

      

    const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

   //Date Range
         //const [dateRange, setDateRange] = useState({ start: '', end: '' });
          // Function to handle date selection
          const handleEvent = (event, picker) => {
            setDateRange({
              start: picker.startDate,
              end: picker.endDate
            });
        
          };
  return (
    <>
     {
        (loading && graph_loading.service 
          && graph_loading.status &&
          graph_loading.source &&
        graph_loading.industry ) ?
        <>
    {/* Donghnut Chart */}
    <div className={styles.chart_date_range_main_div}>
      <div className={styles.date_range_main_div}>
       <DateRangePicker onApply={handleEvent} 
                                 initialSettings={{ startDate: new Date(), endDate: new Date() }}>
                <div className='dash_date_range_main_div'>
                 <Form.Control type="text" className='dash_date'
                               placeholder='Selecct Date Range'
                                // value={(dateRange.start !== '' && dateRange.end !== '') ?
                                //   `${format(dateRange.start,'MM/dd/yyyy')} - ${format(dateRange.end,'MM/dd/yyyy')}`
                                //   : ''
                                // }
                                value={`${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`}
                               />
                <FaCalendarAlt className='dash_cal_icon'/>
      
            </div>
                </DateRangePicker>
      </div>
      <div className={styles.chart_main_div}>
       {/* Industry */}
        <div>
          {
            //service_doughnut.length !== 0 &&
      <>      
    <Doughnut data={chart1Data_industry} options={options1_industry} plugins={[
                    doughnutLabel
                   ]}
                   onMouseLeave={handleMouseLeave}
                   onMouseEnter={handleMouseEnter}
                    className={styles.view_lead_chart} />
    <p className={styles.view_lead_chart_title}>
    Industry    
    </p>
    </>
                    // :
                    // <NoDataFound/>
                  }
    
    
    </div>
        {/* Service */}
        <div>
          {
            //service_doughnut.length !== 0 &&
      <>      
    <Doughnut data={chart1Data} options={options1} plugins={[
                    doughnutLabel
                   ]}
                   onMouseLeave={handleMouseLeave}
                   onMouseEnter={handleMouseEnter}
                    className={styles.view_lead_chart} />
    <p className={styles.view_lead_chart_title}>
    Service    
    </p>
    </>
                    // :
                    // <NoDataFound/>
                  }
    
    
    </div>

    {/* Status */}
    <div>
      {
        // status_doughnut.length !== 0 &&
        <>
    <Doughnut data={chart2Data} options={options2} plugins={[
                    doughnutLabel
                   ]}
                   onMouseLeave={handleMouseLeave}
               onMouseEnter={handleMouseEnter}
                    className={styles.view_lead_chart} />
     <p className={styles.view_lead_chart_title}>
    Status    
    </p>
    </>
                    // :
                    // <NoDataFound/>
    }
      
    
   
    </div>

     {/* Source */}
     <div>
      {
        //source_doughnut.length !== 0 &&
        <>
        <Doughnut //ref={chartRef_source}
                  data={chart3Data} options={options3} plugins={[
                        doughnutLabel
                       ]}
                       onMouseLeave={handleMouseLeave}
               onMouseEnter={handleMouseEnter}
                        className={styles.view_lead_chart} />
        <p className={styles.view_lead_chart_title}>
         Source    
        </p>
        </>
        // :
        // <NoDataFound/>

      }
    
   
    </div>
    </div>
    </div>
    {/* End of Donghnut */}

      {/* Top Bar */}
      <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={`${styles.topbar_search_list} ${styles.lead_topbar_search_list}`}>
         <InputGroup className={styles.top_search_bar}>
        <InputGroup.Text>
        <IoSearch style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
        onKeyDown={(e)=>onkey_down(e)}
        style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Leads"
          />
      </InputGroup>


        {/* Filter */}
       <div className={styles.lead_tbl_filter_content}>
          {/* Source */}
           <Form.Group>
            {/* <Form.Label className={styles.add_form_label}>
            Source
            </Form.Label> */}
            <Form.Select name='source'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.source}
                         style={{ color: formData.source === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.source === "" ? "13px" : "16px",
                            fontWeight: formData.source === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Source</option>
                        {
                            source_arr.length !== 0 ?
                            source_arr.map((val,index)=>{
                                return <option value={val.id} key={index}>{val.source_name}</option>
                            })
                            :
                            <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
          </Form.Group>

          {/* Industry */}
          <Form.Group>
            {/* <Form.Label className={styles.add_form_label}>
            Industry
            </Form.Label> */}
            <Form.Select name='industry'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.industry}
                         style={{ color: formData.industry === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.industry === "" ? "13px" : "16px",
                            fontWeight: formData.industry === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Industry</option>
                        {
                            ((industry_arr.length !== 0) &&
                             (industry_arr.filter((val)=>val.status ? val.status !== 0 : val).length !== 0)) ?
                            industry_arr.filter((val)=>val.status ? val.status !== 0 : val).map((val,index)=>{
                                return <option value={val.id} key={index}>{val.industry_name}</option>
                            })
                            :
                            <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
          </Form.Group>

          {/* Handled By */}
          <Form.Group>
            {/* <Form.Label className={styles.add_form_label}>
            Handled By
            </Form.Label> */}
            <Form.Select name='sales'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.sales}
                         style={{ color: formData.sales === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.sales === "" ? "13px" : "16px",
                            fontWeight: formData.sales === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Handled By</option>
                        {
                      user.length !== 0 ?
                      user.map((val,index)=>{
                        return <option value={val.id} key={index}>{val.first_name} {val.last_name}</option>
                      })
                      :
                      <option value='' disabled>0 Data</option>
                     }
                        
            </Form.Select>
          </Form.Group>

           {/* Status */}
           <Form.Group>
            {/* <Form.Label className={styles.add_form_label}>
            Status
            </Form.Label> */}
            <Form.Select name='status'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.status}
                         style={{ color: formData.status === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.status === "" ? "13px" : "16px",
                            fontWeight: formData.status === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Status</option>
                        {
                            lead_status.length !== 0 ?
                            lead_status.map((val,index)=>{
                                return <option value={val.id} key={index}>{val.status_name}</option>
                            })
                            :
                            <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
          </Form.Group>

          {/* Clear */}
          <button className={styles.no_filter_option} onClick={()=>no_filter_fun()}>
            Clear
          </button>
        </div>
         </div>

         {/* Filter,Add,Action */}
         <div className={`${styles.topbar_filt_add_action_div} ${styles.lead_topbar_filt_add_action_div}`}>
            <div className={`${styles.topbar_filt_add_div} ${styles.lead_topbar_filt_add_div}`}>
              {/* Export */}
            <div>
               <Dropdown align="end">
                    <Dropdown.Toggle className={styles.list_drp}
                                     style={{pointerEvents: leadsData.length !== 0 ? 'auto' : 'none'}}>
                    Export As
                    </Dropdown.Toggle>
              
                    <Dropdown.Menu className={styles.list_drp_menu}>
                      <Dropdown.Item onClick={()=>downloadCSV()}>CSV</Dropdown.Item>
                      <Dropdown.Item onClick={()=>export_tbl()}>PDF</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
            </div>
            

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/add-lead')}>
                 + Add
                </button>
            </div>
            </div>

         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            leadsData.length !== 0 ?
            <>
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Date <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  
                                           onClick={() => handleSort('created_date')}
                                  />
                                <FaAngleDown className={styles.list_angle} 
                                             onClick={() => handleSort('created_date')}
                                  />
                                </div>
                        </div>
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Lead Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('full_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('full_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Company <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Status <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('status')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('status')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Handled By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} 
                                onClick={() => handleSort('assigned_to_format')}
                                />
                                <FaAngleDown className={styles.list_angle} 
                                onClick={() => handleSort('assigned_to_format')}
                                />
                                </div>
                        </div>
                    </th>

                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Closure Date <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  
                                           onClick={() => handleSort('closure_date')}
                                  />
                                <FaAngleDown className={styles.list_angle} 
                                             onClick={() => handleSort('closure_date')}
                                  />
                                </div>
                        </div>
                    </th>

                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Est. Revenue <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  
                                           onClick={() => handleSort('total_est_revenue')}
                                  />
                                <FaAngleDown className={styles.list_angle} 
                                             onClick={() => handleSort('total_est_revenue')}
                                  />
                                </div>
                        </div>
                    </th>
                    
                    <th></th>

                    <th></th>
                </tr>
            </thead>
            <tbody>
                {leadsData.map((lead,index) => (
                    <tr key={index}>
                         <td>{index+1}</td>
                          <td>
                        {
                        lead.created_date !== '-' ? 
                        <div className={styles.list_status_div}>
                       {lead.created_date}
                        </div>
                        : '-'}  
                        </td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                                 onClick={() => lead_detail_fun(lead.lead_id)}>
                                
                                <p>
                            {lead.full_name !== 'undefined' && lead.full_name !== null ? lead.full_name : '-'}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                            <div className={styles.list_info_img_div}>
                               
                                <p>
                            {lead.company_name !== 'undefined' && lead.company_name !== null ? lead.company_name : '-'}
                            </p>
                            </div>
                            
                        </td>
                        <td style={{color: lead.color_code
                        }}>
                        {lead.status !== 'undefined' && lead.status !== null ? lead.status : '-'}
                        </td>

                        <td>
                        {lead.assigned_to_format} 
                            {/* Told to print assigned_to over here first it was sales_representatives */}
                        </td>
                        
                         <td>
                        {
                        lead.closure_date !== '-' ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(lead.closure_date)}>
                       {lead.closure_date}
                        </div>
                        : '-'}  
                        </td>

                                                 <td>
                        {lead.total_est_revenue !== '-' ? 
                        `₹${lead.total_est_revenue}`
                        : '-'}  
                        </td>


                        <td>
                          {
                            lead.lead_status_id !== 6 ?
                        <Dropdown align="end">
      <Dropdown.Toggle className={`${styles.list_drp} ${styles.leads_list_drp}`}>
      Update Status
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        {
                  lead_status.length !== 0 &&
                  lead_status.filter((val)=>val.id !== 1).map((val,index)=>{
                    return <Dropdown.Item onClick={()=>open_update_modal(val.id,lead.lead_id,lead.estimated_closure_date)} key={index}>
                      {val.status_name}
                    </Dropdown.Item>
                  })
                }
      </Dropdown.Menu>
                        </Dropdown>
                        :
                        <>
                        {
                          ((lead.lead_status_id === 6) && (!lead.client_id)) && //the status is "Close Won" and client_id is !== null
                          <button className={`${styles.list_drp} ${styles.leads_list_drp}`}
                                onClick={()=>convert_client(lead.lead_id)}>
                          Convert into Client
                        </button>
                        }
                        </>
                        
                          }
                        </td>

                        <td>
                           <div className='action_view_edit_del_div'
                                onClick={()=>reallocate_lead(lead.lead_id)}>
                                <MdOutlineAssignmentInd/>
                            <div className='action_text_div'>
                                Reallocation
                            </div>
                          </div>
                        </td>
                    </tr>
                ))}
            </tbody>
    </Table>

    {/* Pagination */}
     <div className='d-flex gap-2 align-items-center mb-3'>
         <Form.Group className='d-flex align-items-center gap-2'>
            <Form.Label className={styles.top_pag_drp_label}>
                Showing
            </Form.Label>
            <FormSelect name='page_num'
                        className={styles.top_pag_drp}
                        onChange={(e)=>handle_pagination_change(e)}>
                            {
                                total_pages > 0 &&
                                Array.from({ length: total_pages }, (_, i) => i + 1).map((val,index)=>{
                                  return <option value={val} key={index}>{val}</option>
                                })
                            }
            </FormSelect>
         </Form.Group>

         <p className={styles.top_pag_remain_val}>
            of <span>{total_pages}</span> result
         </p>
        </div>
    </>

    
    :
    <NoDataFound/>
        }
      </div>
      
      {/* End of List */}

      {/* {console.log('leads:',leads)} */}

      {/* Modal */}
      {
        update_status_modal &&
      <MainUpdateStatusModal
             show={update_status_modal}
             onHide={()=>setUpdate_status_modal(false)}
             status_id={update_status_id}
             lead_id={lead_id}
             est_closure_date={est_closure_date}
             setStatus_update_check={setStatus_update_check}
             setApi_del_msg={setApi_del_msg}
             setToast_show={setToast_show}
             setColor={setColor}/>
      }

      {
        reallocateLead_modal &&
        <ReallocationModal
        show={reallocateLead_modal}
        onHide={()=>setReallocateLead_modal(false)}
        lead_id={lead_id}
        setApi_del_msg={setApi_del_msg}
        setToast_show={setToast_show}
        setColor={setColor}/>
      }
          
        {
        toast_show &&
        <MessageToast
        show={toast_show}
        setShow={setToast_show}
        api_msg={api_del_msg}
       color={color}/>
    }
         {/* Export */}
              <div className={styles.print_content} ref={contentRef}>
               <ExportLayout data={leadsData}/>
              </div>
        </>
        :
        <Loader/>
     }
     {/* {console.log('loading:',loading)}
     {console.log('graph_loading:',graph_loading)} */}

      {/* {console.log('filters:',filters)} */}
    </>
  )
}

export default ViewLeads
