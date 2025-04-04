import React, { useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { handleHeaderCheckbox, handleRowCheckbox } from '../../CommonFunctions/GetCheckBoxChecked';
import { useNavigate } from 'react-router-dom';

//Icons
import { CiMail } from "react-icons/ci";

//Chart
import { Chart as ChartJS, ArcElement, Tooltip, Legend, plugins } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useSelector } from 'react-redux';
import NoDataFound from '../CommonComponent/NoDataFound';
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import useGetSources from '../../CustomHooks/useGetSources';
import MainUpdateStatusModal from './UpdateStatusModal/MainUpdateStatusModal';
ChartJS.register(ArcElement, Tooltip, Legend);

function ViewLeads() {

    const [leads,setLeads] = useState([])

   const source_arr = useGetSources()

   const industry_arr = useGetIndustries()
   
    //Token
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    console.log('reg_id:',reg_id)
    useEffect(()=>{
       
        get_leads()
    },[source_arr,industry_arr])

    const get_leads = async () =>
        {
            const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=1`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token' : auth_token
                }
            })

            const res_data = await response.json()
            console.log('res_data:',res_data)
            if(res_data.status === '1')
            {
                //console.log(data)
                setLeads(res_data.leads)
            }
            else
            {
                setLeads([])
            }
        }
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const handleHeaderCheckbox_fun = () => {
        handleHeaderCheckbox(leads,setSelectedRows,selectAll)
        setSelectAll(!selectAll);
    };

    const handleRowCheckbox_fun = (id) => {
        handleRowCheckbox(id,setSelectedRows)
        setSelectAll(false);  // Uncheck header checkbox
    };

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedLeads = GetTableSortColumn(leads,column,sortConfig, setSortConfig)
    setLeads(sortedLeads);
    };

    const navigate = useNavigate()

    // Detail page
    const lead_detail_fun = (id) =>
    {
    //    navigate('/lead-details',{
    //     state:{
    //     lead_id: id
    //    }
    // })
    }

    // Doughnut Chart
    // const data = {
    //     labels: ['Hotel', 'Organic', 'PM', 'SEO','LinkedIn'],//Same for all the charts
    //     datasets: [
    //       {
    //         //label: 'Payment Breakdown',
    //         data: [453, 359, 20, 53],
    //         backgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED','#21D373'],
    //         hoverBackgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED','#21D373']
    //       }
    //     ]
    // };

    const baseDataConfig = {
        labels: ['Hotel', 'Organic', 'PM', 'SEO', 'LinkedIn'],
        datasets: [
            {
                backgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373'],
                hoverBackgroundColor: ['#BEA8FF', '#FF9D2B', '#E3E72D', '#31CBED', '#21D373']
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
            legend: {
                display: false,
            },
            tooltip: {
                enabled: false, // Disable default tooltip
                external: function (context) {
                  let tooltipEl = document.getElementById('chart-tooltip-doughnut');
              
                  if (!tooltipEl) {
                    tooltipEl = document.createElement('div');
                    tooltipEl.id = 'chart-tooltip-doughnut';
                    tooltipEl.style.width = '90px';
                    tooltipEl.style.position = 'absolute';
                    tooltipEl.style.background = '#ffffff';
                    tooltipEl.style.border = '1px solid #EEEEEE';
                    tooltipEl.style.borderRadius = '24px 24px 24px 0px';
                    tooltipEl.style.padding = '10px 15px';
                    tooltipEl.style.pointerEvents = 'none';
                    tooltipEl.style.boxShadow = '0px 3px 5px 0px #0000001A';
                    tooltipEl.style.transition = 'all 0.2s ease-out';
                    tooltipEl.style.zIndex = '10'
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
                        ₹${raw.toLocaleString()}
                        </span>
                         <div style="
                                    position: absolute;
                                    bottom: -20px;
                                    left: -20%;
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
        cutout: '80%'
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
            ctx.font = '500 18px "Inter", sans-serif';
            ctx.fillStyle = '#000000';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
    
            // Display "2,300" and "Industry" on two separate lines
            ctx.fillText(mainText, centerX, centerY - 10); // First line
            ctx.font = '500 12px "Inter", sans-serif'; // Smaller font for second line
            ctx.fillText(subText, centerX, centerY + 15);  // Second line
            // ctx.fillText("2,300", centerX, centerY - 10); // First line
            // ctx.font = '500 12px "Inter", sans-serif';              // Smaller font for second line
            // ctx.fillText("Industry", centerX, centerY + 15); // Second line
        }
    };
    
    //The different Data for all the three doughnut
    const chart1Data = { ...baseDataConfig, 
                         datasets: [{ ...baseDataConfig.datasets[0], data: [453, 359, 20, 53,45] }],
                         customText: { main: '2,300', sub: 'Industry' }
                        };

    const chart2Data = { ...baseDataConfig, 
                         datasets: [{ ...baseDataConfig.datasets[0], data: [120, 240, 60, 80,85] }],
                         customText: { main: '2,300', sub: 'Source' }
                        };

    const chart3Data = { ...baseDataConfig, 
                         datasets: [{ ...baseDataConfig.datasets[0], data: [300, 400, 150, 200,100] }],
                         customText: { main: '2,300', sub: 'Leads' }
                        };

    const options1 = {
              ...options,
           customText: { main: '2,300', sub: 'Industry' }
   };

   const options2 = {
    ...options,
    customText: { main: '2,300', sub: 'Source' }
    };

   const options3 = {
    ...options,
    customText: { main: '2,300', sub: 'Leads' }
   };



   //Filter
    //Filter Option
    const filter_option_ref = useRef(null)
    const filter_btn_div_ref = useRef(null)
    const [filter_drp,setFilter_drp] = useState(false);
 
    const show_filter_option = () =>
    { 
     filter_option_ref.current.classList.toggle(styles.tbl_filter_content_display)
     setFilter_drp(!filter_drp)
    }
    
    //Closing the filter drp when clicked outside the div
    const handleClickOutside = (event) => 
     {
         if(filter_option_ref.current && !filter_option_ref.current.contains(event.target) &&
         filter_btn_div_ref.current && !filter_btn_div_ref.current.contains(event.target))
            {
             filter_option_ref.current.classList.remove(styles.tbl_filter_content_display)
            }
     }
   
     useEffect(()=>{
       if(filter_drp)
       {
         document.addEventListener('mousedown',handleClickOutside)
       }
       else
       {
         document.removeEventListener('mousedown',handleClickOutside)
       }
     },[filter_drp])
    //End of Closing the filter drp when clicked outside the div
    const [filters, setFilters] = useState({});
   const handle_change = async (e) =>
   {
    //  const {name,value,checked} = e.target
    //  let updatedFilters = { ...filters };

    //  if (checked) {
    //     // If key exists, append value; otherwise, create an array
    //     if (updatedFilters[name]) {
    //         updatedFilters[name] = [...new Set([...updatedFilters[name], value])]; // Ensure unique values
    //     } else {
    //         updatedFilters[name] = [value]; // Store first value as array
    //     }
    // } else {
    //     // Remove unchecked value
    //     if (Array.isArray(updatedFilters[name])) {
    //         updatedFilters[name] = updatedFilters[name].filter((v) => v !== value);
    //         if (updatedFilters[name].length === 0) delete updatedFilters[name]; // Remove key if empty
    //     } else {
    //         delete updatedFilters[name];
    //     }
    // }

    // //console.log("updatedFilters:", updatedFilters);
    // setFilters(updatedFilters);

    // // Convert object to query string, ensuring multiple values for the same key
    // const queryString = Object.keys(updatedFilters)
    //     .map((key) =>
    //         updatedFilters[key]
    //             .map((val) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    //             .join("&")
    //     )
    //     .join("&");
    //  //API should be called if there is there data in queryString
    //  if(queryString)
    //  {
    //     const url = `${process.env.REACT_APP_BASE_URL}leads/filter/?${queryString}`;
    //     //console.log(url); // This will update dynamically based on checkboxes
       
    //     const response = await fetch(url,{
    //         method: 'GET',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'x-auth-token': auth_token
    //         }
    //     })
    //     const res_data = await response.json()
    //     //console.log('res_data:',res_data)
    //     if(res_data.status === '1')
    //     {
    //         if(res_data.data.length !== 0)
    //         {
    //             setLeads(res_data)
    //         }
    //         else
    //         {
    //             setLeads([])
    //         }
    //     }
    //     else
    //     {
    //         setLeads([])
    //     }

    //  }
    //  else //No filter
    //  {
    //     get_leads()
    //  }
 
    
   }

    //Search bar
       const [search_val,setSearch_val] = useState('')
   
       const onHandle_fun = (e) =>
       {
           setSearch_val(e.target.value)
       }

       

    //Open Update modal
    const [update_status_name,setUpdate_status_name] = useState('')
    const [update_status_modal,setUpdate_status_modal] = useState(false)
    const open_update_modal = (status_name) =>
    {
        setUpdate_status_name(status_name)
       setUpdate_status_modal(true)
    }
  return (
    <>

    {/* Donghnut Chart */}
    <div className={styles.chart_main_div}>
        {/* Lead Industry */}
        <div>
    <Doughnut data={chart1Data} options={options1} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.view_lead_chart} />
    
    <p className={styles.view_lead_chart_title}>
    Lead Industry    
    </p>
    </div>

    {/* Lead Source */}
    <div>
    <Doughnut data={chart2Data} options={options2} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.view_lead_chart} />
    
    <p className={styles.view_lead_chart_title}>
    Lead Source    
    </p>
    </div>

     {/* Lead Services */}
     <div>
    <Doughnut data={chart3Data} options={options3} plugins={[
                    doughnutLabel
                   ]}
                    className={styles.view_lead_chart} />
    
    <p className={styles.view_lead_chart_title}>
    Lead Services    
    </p>
    </div>
    </div>
    {/* End of Donghnut */}
      {/* Top Bar */}
      <div className={styles.top_bar_main_div}>
         {/* Seacrh bar & List */}
         <div className={styles.topbar_search_list}>
         <InputGroup className={styles.top_search_bar}>
        <InputGroup.Text>
        <IoSearch style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
        style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Leads"
          />
      </InputGroup>


        {/* Pagination */}
        <div className='d-flex gap-2 align-items-center'>
         <Form.Group className='d-flex align-items-center gap-2'>
            <Form.Label className={styles.top_pag_drp_label}>
                Showing
            </Form.Label>
            <FormSelect name='page_num'
                        className={styles.top_pag_drp}>
                        <option value='1'>1</option>
                        <option value='20'>20</option>
            </FormSelect>
         </Form.Group>

         <p className={styles.top_pag_remain_val}>
            of <span>60</span> result
         </p>
        </div>
         </div>

         {/* Filter,Add,Action */}
         <div className={`${styles.topbar_filt_add_action_div} ${styles.lead_topbar_filt_add_action_div}`}>
            <div className={`${styles.topbar_filt_add_div} ${styles.lead_topbar_filt_add_div}`}>
            {/* Filter */}
            <div className='tbl_filter_btn_main_div'>
                <button className='tbl_filter_btn'
                        onClick={()=> show_filter_option()}
                        ref={filter_btn_div_ref}>
                         <PiSlidersHorizontal/> Filter
                </button>
            {/* Filter_drp_content */}
        <div className={styles.tbl_filter_content} ref={filter_option_ref}>
          {/* Source */}
          <p className={styles.lead_filter_title}>
            Source
          </p>
          <ul className={styles.lead_filter_ul}>
            {
                source_arr.length !== 0 &&
                source_arr.map((val,index)=>{
                    return  <li key={index}>
                    <Form.Check 
                 type='checkbox'
                 label={val.source_name}
                 name='source_id'
                 className={styles.tbl_filter_check}
                 value={val.id}
                 onChange={(e)=>handle_change(e)}/>
                    </li>
                })
               
            }
              
          </ul>
          

          {/* Industry */}
          <p className={styles.lead_filter_title}>
          Industry
          </p>
          <ul className={styles.lead_filter_ul}>
            {
                industry_arr.length !== 0 &&
                industry_arr.map((val,index)=>{
                    return  <li key={index}>
                    <Form.Check 
                 type='checkbox'
                 label={val.industry_name}
                 name='industry_id'
                 className={styles.tbl_filter_check}
                 value={val.id}
                 onChange={(e)=>handle_change(e)}/>
                    </li>
                })
               
            }
              
          </ul>
        </div>
            </div>

            {/* Add New Lead */}
            <div>
                <button className={`${styles.crm_add_new_btn} tbl_add_btn`} onClick={()=>navigate('/add-lead')}>
                 <FaPlus/> Add
                </button>
            </div>
            </div>

            {/* Action */}
            <div>
                <FormSelect name='action'
                            className='tbl_common_action'>
                            <option value='action'>Action</option>
                            <option value='add'>Add</option>
                </FormSelect>
            </div>
         </div>

      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
        {
            leads.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th>
                        <Form.Check
                            type='checkbox'
                            checked={selectAll}
                            onChange={handleHeaderCheckbox_fun}
                        />
                    </th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Lead Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('lead_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('lead_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Company Name <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Lead Source <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('source')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('source')}/>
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
                                onClick={() => handleSort('sales_representative')}
                                />
                                <FaAngleDown className={styles.list_angle} 
                                onClick={() => handleSort('sales_representative')}
                                />
                                </div>
                        </div>
                    </th>
                    
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {leads.map((lead,index) => (
                    <tr key={index}>
                        <td>
                            <Form.Check
                                type='checkbox'
                                checked={selectedRows.includes(index)}
                                onChange={() => handleRowCheckbox_fun(index)}
                            />
                        </td>
                        <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} onClick={() => lead_detail_fun(lead.lead_id)}>
                                
                                <p>
                            {lead.lead_name !== 'undefined' && lead.lead_name !== null ? lead.lead_name : ''}
                            </p>
                            </div>
                            
                        </td>

                        <td>
                            <div className={styles.list_info_img_div}>
                               
                                <p>
                            {lead.company_name !== 'undefined' && lead.company_name !== null ? lead.company_name : ''}
                            </p>
                            </div>
                            
                        </td>
                        <td>
                        {
                        lead.source !== 'undefined' && lead.source !== null ? 
                        <div
                        className={styles.list_status_div}
                        style={{ backgroundColor: 'transparent' }}
                    >
                        {lead.source}
                    </div> 
                    : ''}
                            
                        </td>
                        <td style={{color: lead.color_code
                        }}>
                        {lead.status !== 'undefined' && lead.status !== null ? lead.status : ''}
                        </td>

                        <td>
                        {lead.sales_representative !== 'undefined' && lead.sales_representative !== null ? lead.sales_representative : ''}
                            
                        </td>
                       
                        <td>
                        <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Update Status
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>open_update_modal('new')}>New</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('qualified')}>Qualified</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('proposal')}>Proposal</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('follow-up')}>Follow-up</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('on-hold')}>On hold</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('converted')}>Converted</Dropdown.Item>
        <Dropdown.Item onClick={()=>open_update_modal('lost')}>Lost</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
                        </td>
                    </tr>
                ))}
            </tbody>
    </Table>
    :
    <NoDataFound/>
        }
      </div>
      {/* End of List */}

      {/* {console.log('leads:',leads)} */}

      {/* Modal */}
      <MainUpdateStatusModal
       show={update_status_modal}
       onHide={()=>setUpdate_status_modal(false)}
       status_name={update_status_name}
       />
    </>
  )
}

export default ViewLeads
