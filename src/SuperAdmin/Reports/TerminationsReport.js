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

import { useSelector } from 'react-redux';
import NoDataFound from '../CommonComponent/NoDataFound';
import useGetIndustries from '../../CustomHooks/useGetIndustries';
import useGetSources from '../../CustomHooks/useGetSources';
import useLeadStatus from '../../CustomHooks/useLeadStatus';
import Loader from '../../CommonComponents/Loader';
import { useReactToPrint } from 'react-to-print';
//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import { endOfMonth, format, startOfMonth } from 'date-fns';
import { GetUserList } from '../../CommonFunctions/GetUserList';
import TerminationLayout from './ExportLayout/TerminationLayout';
import { TerminationCSV } from './CSV/TerminationCSV';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';

function TerminationsReport() {
  const [leadsData,setLeadsData] = useState([])
  const [originalDataLeads,setOriginalDataLeads] = useState([]) //For search store the original data
  const [total_pages,setTotal_pages] = useState()

 const source_arr = useGetSources()

 const industry_arr = useGetIndustries()
 const [loading,setLoading] = useState(false)


  //Pagination hook
  const [page_id,setPage_id] = useState(1)
  //const [total_leads,setTotal_leads] = useState(0)
   const [dateRange, setDateRange] = useState({ 
           start: startOfMonth(new Date()),
          end: endOfMonth(new Date()),
        });
 
  //Token
  const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
  useEffect(()=>{
      get_leads()
  },[page_id,dateRange.start,dateRange.end])


  const get_leads = async () =>
      {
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
                              total_est_revenue: (val.estimated_revenue || val.estimated_revenue_annually || val.estimated_revenue_monthly) ? 
                                  get_total_revenue(val.estimated_revenue,val.estimated_revenue_annually,val.estimated_revenue_monthly) : '-'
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

       //Total revenue
        const get_total_revenue = (revenue,annually_revenue,monthly_revenue) =>
        {
          const revenue_amt = revenue ? parseFloat(revenue) : 0
          const annually_revenue_amt = annually_revenue ? parseFloat(annually_revenue) : 0
          const monthly_revenue_amt = monthly_revenue ? parseFloat(monthly_revenue) : 0
          const total = (revenue_amt + annually_revenue_amt + monthly_revenue_amt).toFixed(2)
          return total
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


  const [formData,setFormData] = useState({
      source_id: '',
      industry_id: '',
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
        url += `&from_date=${format(new Date(dateRange.start),'yyyy-MM-dd')}&to_date=${format(new Date(dateRange.end),'yyyy-MM-dd')}&${queryString}`;
      }
      else
      {
        url += `&${queryString}`;
      }
     //console.log(url);
      const response = await fetch(url,{
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
              'x-auth-token': auth_token
          }
      })
      const res_data = await response.json()
      //console.log('res_data_filter:',res_data)
      if(res_data.status === '1')
      {
           const data = res_data.leads.map((val)=>({
                          ...val,
                          created_date: val.created ? format(new Date(val.created),'dd-MM-yyyy') : '-',
                          closure_date: val.estimated_closure_date ? format(new Date(val.estimated_closure_date),'dd-MM-yyyy') : '-',
                          total_est_revenue: (val.estimated_revenue || val.estimated_revenue_annually || val.estimated_revenue_monthly) ? 
                                  get_total_revenue(val.estimated_revenue,val.estimated_revenue_annually,val.estimated_revenue_monthly) : '-'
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
      source_id: '',
      industry_id: '',
      sales: '',
      status: ''
  })
  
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
             val.sales_representative?.toLowerCase().includes(e.target.value.toLowerCase()) ||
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
 

//Pagination
const handle_pagination_change = (e) =>
{
  setPage_id(e.target.value)
}



 //Export
    const contentRef = useRef(null)
    const export_tbl = useReactToPrint({
      contentRef: contentRef,
      documentTitle: 'Termination Report'
    })

    //CSV
    const headers = [
      { label: 'Created Date', key: 'created_date' },
        { label: 'Lead Name', key: 'full_name' },
        { label: 'Company Name', key: 'company_name' },
        { label: 'Handled By', key: 'sales_representative' },
        { label: 'Status', key: 'status' },
        { label: 'Estimated Closure Date', key: 'closure_date' },
         { label: 'Estimated Revenue', key: 'total_est_revenue' }
    ];

   //Date Range
         //const [dateRange, setDateRange] = useState({ start: '', end: '' });
        

          // Function to handle date selection
          const handleEvent = (event, picker) => {
            setDateRange({
              start: picker.startDate,
              end: picker.endDate
            });
          }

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

    const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }
return (
  <>
   {
      (loading ) ?
      <>

    {/* Top Bar */}
    <div className={`${styles.top_bar_main_div} ${styles.report_top_bar_main_div}`}>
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
      onKeyDown={(e)=>onkey_down(e)}
      style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
        placeholder="Search Leads"
        />
    </InputGroup>
       </div>

       {/* Add,Action */}
       <div className={`${styles.topbar_filt_add_action_div} ${styles.lead_topbar_filt_add_action_div}`}>
          <div className={`${styles.topbar_filt_add_div} ${styles.lead_topbar_filt_add_div}`}>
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
      
       </div>
    </div>

     {/* Filter */}
        <div className={styles.top_bar_main_div}>
       <div className={styles.lead_tbl_filter_content}>
          {/* Source */}
           <Form.Group>
            {/* <Form.Label className={styles.add_form_label}>
            Source
            </Form.Label> */}
            <Form.Select name='source_id'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.source_id}
                         style={{ color: formData.source_id === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.source_id === "" ? "13px" : "16px",
                            fontWeight: formData.source_id === "" ? "300px" : "400", }} 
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
            <Form.Select name='industry_id'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.industry_id}
                         style={{ color: formData.industry_id === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.industry_id === "" ? "13px" : "16px",
                            fontWeight: formData.industry_id === "" ? "300px" : "400", }} 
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
                            lead_status.filter((val)=>val.id !== 1).map((val,index)=>{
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

         {/* Export */}
          <div>
             <Dropdown align="end">
                  <Dropdown.Toggle className={styles.list_drp}
                  style={{pointerEvents: leadsData.length !== 0 ? 'auto' : 'none'}}>
                  Export As
                  </Dropdown.Toggle>
            
                  <Dropdown.Menu className={styles.list_drp_menu}>
                    <Dropdown.Item onClick={()=>TerminationCSV(leadsData,headers)}>CSV</Dropdown.Item>
                    <Dropdown.Item onClick={()=>export_tbl()}>PDF</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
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
                                onClick={() => handleSort('sales_representative')}
                                />
                                <FaAngleDown className={styles.list_angle} 
                                onClick={() => handleSort('sales_representative')}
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
                        {lead.sales_representative !== 'undefined' && lead.sales_representative !== null ? lead.sales_representative : '-'}
                            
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

       {/* Export */}
            <div className={styles.print_content} ref={contentRef}>
             <TerminationLayout data={leadsData}/>
            </div>
      </>
      :
      <Loader/>
   }
  </>
)
}

export default TerminationsReport
