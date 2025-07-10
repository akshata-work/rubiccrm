import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { FaAngleDown, FaAngleUp, FaCalendarAlt } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddPayScale } from '../../CommonData/AddPayScale';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import { endOfMonth, format, startOfMonth } from 'date-fns';
import Loader from '../../CommonComponents/Loader';
//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import useGetServices from '../../CustomHooks/useGetServices';


function Revenue() {

     const [dateRange, setDateRange] = useState({ 
            start: startOfMonth(new Date()),
           end: endOfMonth(new Date()),
          });
      useEffect(()=>{
                       getRevenue()
                   },[dateRange.start,dateRange.end])
                   
                   const auth_token = useSelector((state)=>state.crm_authData.token)
                   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
                   const [loading,setLoading] = useState(false)
                   const [total_revenue,setTotal_revenue] = useState()
                   const getRevenue = async() =>
                   {
                     
                       try
                       {
                        const from_date = format(new Date(dateRange.start),'yyyy-MM-dd')
                        const end_date = format(new Date(dateRange.end),'yyyy-MM-dd')
                        let apiUrl = `${process.env.REACT_APP_BASE_URL}clientService/revenuelist?reg_id=${reg_id}`
                        if(from_date && end_date)
                        {
                          apiUrl += `&from_date=${from_date}&to_date=${end_date}`
                        }
                        //console.log('apiUrl:',apiUrl)
                           const response = await fetch(apiUrl,{
                               method: 'GET',
                               headers: {
                                   'x-auth-token' : auth_token
                               }
                           })
       
                           const res_data = await response.json()
                           
                           if(res_data.status === '1')
                           {
                               //console.log('res_data:',res_data)
                               const new_data = res_data.data.revenueList.map((val)=>({
                                ...val,
                                starting_date_format: val.starting_date ? format(new Date(val.starting_date),'dd-MM-yyyy') : '-',
                                end_date_format: val.end_date ? format(new Date(val.end_date),'dd-MM-yyyy') : '-'
                               }))
                               setData(new_data)
                               setTotal_revenue(res_data.data.totalRevenue)
                               setOrignalData(new_data)
                               setLoading(true)
                           }
                           else
                           {
                            setData([])
                            setOrignalData([])
                           }
                       }
                       catch(error)
                       {
                           console.error('Api error:',error)
                       }
                   }

    const [data,setData] = useState([])
    const [orignalData,setOrignalData] = useState([])

   

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
    setData(sortedData);
    };

    const navigate = useNavigate()

    // Detail page
    const detail_fun = (id) =>
        {
            navigate('/cilent-details',{
                state:{
                    client_id: id
                }
             })
        }

     //Search bar
            const [search_val,setSearch_val] = useState('')
        
            const onHandle_fun = (e) =>
            {
                setSearch_val(e.target.value)
                if(e.target.value !== '')
                {
                    const filteredData = orignalData.filter((val)=>
                        val.starting_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.end_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.cost?.toString().toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.pay_cycle?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.company_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.sub_service_name?.toLowerCase().includes(e.target.value.toLowerCase()) 
                    )

                    setData(filteredData)
                }
                else
                {
                    setData(orignalData)
                }
            }

            //Pay Cycle
                 const pay_cycle_arr = AddPayScale
            
                const getPayCycle = (id) =>
                {
                    if(pay_cycle_arr.length !== 0)
                        {
                            const result = pay_cycle_arr.filter((val)=>val.value === id)
                            if(result.length !== 0)
                                {
                                    return result[0].name
                                }
                                else
                                {
                                    return ''
                                } 
                        }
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
            }
   //Filters
   const [sub_service_arr,setSub_service_arr] = useState([]) 
   //Service
    const service_arr_data = useGetServices()
           const [servcie_arr,setServcie_arr] = useState([])
           useEffect(()=>{
                 if(service_arr_data.length !== 0)
                 {
                   const filter_data = service_arr_data.filter((val)=>val.is_parent === 1)
                  //console.log('filter_data:',filter_data)
                  setServcie_arr(filter_data)
                 }
               },[service_arr_data])
    const getSubService = async(id) =>
     {
       try
       {
         const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/getSubServices/${id}`,{
           method: 'GET',
           headers: {
               'x-secret-key': process.env.REACT_APP_SECRET_KEY
           }
         })
   
         const res_data = await response.json()
         if(res_data.status === '1')
         {
           setSub_service_arr(res_data.data)
         }
         else
         {
           setSub_service_arr([])
         }
       }
       catch(error)
       {
           console.error('Application errors:',error)
       }
     }
    const [formData,setFormData] = useState({
           service_name: '',
           sub_service_id: '',
       })

    const [filters, setFilters] = useState({});
       const handle_change = async (e) =>
       {
         const {name,value} = e.target
         let updatedFilters = { ...filters };
         
         if(name === 'service_name')
        {
          getSubService(value)
          
            setFormData({
              ...formData,
              [name]: value,
              sub_service_id: '' //Since on change of the service the sub service shouldn't show first value selected
            })

            //Updating filters
            updatedFilters[name] = value;
            updatedFilters.sub_service_id = '';
           // console.log('updatedFilters:',updatedFilters)
        }
        else //for sub_service_id
        {
            setFormData({
          ...formData,
          [name]: value
         })
         
         //Updating filters
         updatedFilters[name] = value;
         //console.log('updatedFilters:',updatedFilters)
        }
    
        //console.log("updatedFilters:", updatedFilters);
        setFilters(updatedFilters);
    
        // Convert object to query string, ensuring multiple values for the same key
        const queryString = new URLSearchParams(updatedFilters).toString();
         //console.log('queryString:',queryString)
         //API should be called if there is there data in queryString
         if(queryString)
         {
            let url = `${process.env.REACT_APP_BASE_URL}clientService/revenuelist?reg_id=${reg_id}`;
             if (dateRange.start && dateRange.end) //This handles empty,undefined aand null
            {
              url += `&from_date=${format(new Date(dateRange.start),'yyyy-MM-dd')}&to_date=${format(new Date(dateRange.end),'yyyy-MM-dd')}&${queryString}`;
            }
            else
            {
              url += `&${queryString}`;
            }
            //console.log(url); // This will update dynamically based on checkboxes
           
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
              const new_data = res_data.data.revenueList.map((val)=>({
                                ...val,
                                starting_date_format: val.starting_date ? format(new Date(val.starting_date),'dd-MM-yyyy') : '-',
                                end_date_format: val.end_date ? format(new Date(val.end_date),'dd-MM-yyyy') : '-'
              }))
              setData(new_data)
              setTotal_revenue(res_data.data.totalRevenue)
              setOrignalData(new_data)
    
            }
            else
            {
                setData([])
                setOrignalData([])
            }
    
         }
        
       }
    
       //No filter
       const no_filter_fun = () =>
       {
        getRevenue()
        //Clearing the filters
        setFormData({
            service_name: '',
           sub_service_id: '',
        })

        setFilters({})
        
       }
  return (
    <>
    {
        loading ?
        <>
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
        placeholder="Search Revenue"
        />
    </InputGroup>

 {/* Filter */}
       <div className={styles.lead_tbl_filter_content}>
          {/* Services */}
           <Form.Group>
            <Form.Select name='service_name'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.service_name}
                         style={{ color: formData.service_name === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.service_name === "" ? "13px" : "16px",
                            fontWeight: formData.service_name === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Service</option>
                        {
                          ((servcie_arr.length !== 0) &&
                        (servcie_arr.filter((val)=>val.status !== 0).length !== 0)) ?
                          servcie_arr.filter((val)=>val.status !== 0).map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
          </Form.Group>

           {/* Sub Services */}
           {
            formData.service_name !== "" &&
           <Form.Group>
            <Form.Select name='sub_service_id'
                         className={`${styles.add_form_input} ${styles.lead_filter_input}`}
                         value={formData.sub_service_id}
                         style={{ color: formData.sub_service_id === "" ? "#CBCBCB" : "#000000",
                            fontSize: formData.sub_service_id === "" ? "13px" : "16px",
                            fontWeight: formData.sub_service_id === "" ? "300px" : "400", }} 
                          onChange={(e)=> handle_change(e)}>
                        <option value='' disabled>Select Sub Service</option>
                         {
                          sub_service_arr.length !== 0 ?
                          sub_service_arr.map((val,index)=>{
                            return <option value={val.id} key={index}>{val.service_name}</option>
                          })
                          :
                          <option value='' disabled>0 Data</option>
                        }
                        
            </Form.Select>
          </Form.Group>
           }




          {/* Clear */}
          <button className={styles.no_filter_option} onClick={()=>no_filter_fun()}>
            Clear
          </button>
        </div>
      
       </div>

       {/* Filter,Add,Action */}
       <div className={styles.topbar_filt_add_action_div}>
          <div className={styles.topbar_filt_add_div}>
            {/* DateRange */}
          <div>
               <DateRangePicker onApply={handleEvent} 
                                                       initialSettings={{ startDate: new Date(), endDate: new Date() }}>
                                      <div className='dash_date_range_main_div'>
                                       <Form.Control type="text" className='dash_date'
                                                     placeholder='Selecct Date Range'
                                                      value={`${format(dateRange.start,'dd MMMM yyyy')} to ${format(dateRange.end,'dd MMMM yyyy')}`}
                                                     />
                                      <FaCalendarAlt className='dash_cal_icon'/>
                            
                                  </div>
                                      </DateRangePicker>
          </div>

             

          
          

          </div>

       </div>

    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          data.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Company Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                     <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Service <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('service_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                                </div>
                        </div>
                    </th>
                     <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Sub Service <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('sub_service_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('sub_service_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Start Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('starting_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('starting_date_format')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            End Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('end_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('end_date_format')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Pay Cycle <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('pay_cycle')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('pay_cycle')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('cost')}/>
                                </div>
                        </div>
                    </th>
                   
                </tr>
            </thead>
            <tbody>
                {data.map((val,index) => (
                    <tr key={index}>
                       <td>{index+1}</td>
                       <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.client_id)}>
                            {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : '-'}
                        </div>
                                                   
                        </td>

                        <td>
                        {val.service_name ? val.service_name : '-'}  
                        </td>

                        <td>
                        {val.sub_service_name ? val.sub_service_name : '-'}  
                        </td>

                        <td>
                        {val.starting_date_format}  
                        </td>

                        <td>
                          
                        {val.end_date_format !== '-' ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(val.end_date)}>
                        {val.end_date_format}
                        </div>
                        : '-'}
                        
                        </td>

                        <td>
                        {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : '-'}
                        </td>

                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}  
                        </td>
                    </tr>
                ))}

                <tr>
                    <td colSpan={7} className='text-end'>
                            Total Revenue:
                    </td>
                    <td colSpan={1}>
                        {total_revenue ? `₹${total_revenue}` : '-'}  
                    </td>
                </tr>
            </tbody>
  </Table>
  :
  <NoDataFound/>
      }
    </div>
    {/* End of List */}
   
        </>
        :
        <Loader/>
    }

    
    {/* {console.log(toast_show)} */}
    {/* {console.log('filters:',filters)} */}
  </>
  )
}

export default Revenue
