import React, { lazy, useEffect, useRef, useState } from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"

//Icons
import { IoSearch } from "react-icons/io5";
import { Dropdown, FormSelect, Table } from 'react-bootstrap';
import { PiSlidersHorizontal } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { FaAngleDown, FaAngleUp, FaCalendarAlt } from "react-icons/fa";
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddPayScale } from '../../CommonData/AddPayScale';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import { endOfMonth, format, startOfMonth } from 'date-fns';
import Loader from '../../CommonComponents/Loader';
import { useReactToPrint } from 'react-to-print';
import RenewalExportLayout from './ExportLayout/RenewalExportLayout';
//Date Range
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';

const StatusModal =lazy(()=>import('./RenewalStatusModal/StatusModal')) ;
const MessageToast =lazy(()=>import('../../SuperAdmin/CommonComponent/MessageToast')) ;

function RenewalBilling() {

    const [renewal_status_modal,setRenewal_status_modal] = useState(false)
     const [dateRange, setDateRange] = useState({ 
            start: startOfMonth(new Date()),
           end: endOfMonth(new Date()),
          });
      useEffect(()=>{
                       getRenewal()
                   },[renewal_status_modal,dateRange.start,dateRange.end])
                   
                   const auth_token = useSelector((state)=>state.crm_authData.token)
                   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
                   const [loading,setLoading] = useState(false)
                   const getRenewal = async() =>
                   {
                     
                       try
                       {
                        const from_date = format(new Date(dateRange.start),'yyyy-MM-dd')
                        const end_date = format(new Date(dateRange.end),'yyyy-MM-dd')
                        let apiUrl = `${process.env.REACT_APP_BASE_URL}clientService/renewals?reg_id=${reg_id}`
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
                               const data_changed = res_data.data.map((val)=>({
                                   ...val,
                                   service_name: val.serviceDetail ? val.serviceDetail.service_name : '',
                                   renewal_date_format: val.renewal_date ? format(new Date(val.renewal_date),'dd-MM-yyyy') : '-'
                               }))
                               //console.log('res_data:',data_changed)
                               setBills(data_changed)
                               setOrignalBills(data_changed)
                               setLoading(true)
                           }
                           else
                           {
                            setBills([])
                            setOrignalBills([])
                           }
                       }
                       catch(error)
                       {
                           console.error('Api error:',error)
                       }
                   }

    const [bills,setBills] = useState([])
    const [orignalBills,setOrignalBills] = useState([])

   

    //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (column) => {
    const sortedBills = GetTableSortColumn(bills,column,sortConfig, setSortConfig)
    setBills(sortedBills);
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
                    const filteredData = orignalBills.filter((val)=>
                        val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.cost?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.renewal_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.pay_cycle?.toLowerCase().includes(e.target.value.toLowerCase()) 
                    )

                    setBills(filteredData)
                }
                else
                {
                    setBills(orignalBills)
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
    
    //Renewal status
     const [toast_show,setToast_show] = useState(false)
     const [api_del_msg,setApi_del_msg] = useState('')
     const [color,setColor] = useState('')
     const [client_id,setClient_id] = useState()
     const [expiry_date,setExpiry_date] = useState()
    const renewalStatus = (id,exp_date) =>
    {
        setClient_id(id)
        setExpiry_date(exp_date)
        setRenewal_status_modal(true)
    }

     //Export
             const contentRef = useRef(null)
             const export_tbl = useReactToPrint({
               contentRef: contentRef,
               documentTitle: 'Leads List'
             })

//CSV
      const headers = [
        { label: 'Client Name', key: 'client_name' },
        { label: 'Service Name', key: 'service_name' },
        { label: 'Cost', key: 'cost' },
        { label: 'Starting Date', key: 'starting_date' },
        { label: 'Renewal date', key: 'renewal_date' },
        { label: 'Pay Cycle', key: 'pay_cycle' },
      ];
      const downloadCSV = () => {
        if(bills.length !== 0)
        {
          let csvContent = '';
        
        // Add headers
        csvContent += headers.map(header => `"${header.label}"`).join(',') + '\n';
    
        // Add data rows
        bills.forEach(item => {
          const row = headers.map(header => {
            if(header.key === 'starting_date')
              {
                if(item.starting_date)
                {
                  const name = format(new Date(item.starting_date),'dd-MM-yyyy')
                  return name
                }
              }
             else if(header.key === 'renewal_date')
                {
                  if(item.renewal_date)
                  {
                    const name = format(new Date(item.renewal_date),'dd-MM-yyyy')
                    return name
                  }
                }
             else if(header.key === 'pay_cycle')
                {
                  if(item.pay_cycle !== 'undefined' && item.pay_cycle !== null)
                  {
                    const name = getPayCycle(item.pay_cycle)
                    return name
                  }
                }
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
        link.setAttribute('download', 'Renewal & Bills List.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    
        }
      };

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
  return (
    <>
    {
        loading ?
        <>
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
      onKeyDown={(e)=>onkey_down(e)}
      style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
        placeholder="Search Renewals & Billing"
        />
    </InputGroup>


      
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

             {/* Export */}
             <div>
                <Dropdown align="end">
                                                  <Dropdown.Toggle className={styles.list_drp}
                                                                   style={{pointerEvents: bills.length !== 0 ? 'auto' : 'none'}}>
                                                  Export As
                                                  </Dropdown.Toggle>
                                            
                                                  <Dropdown.Menu className={styles.list_drp_menu}>
                                                    <Dropdown.Item onClick={()=>downloadCSV()}>CSV</Dropdown.Item>
                                                    <Dropdown.Item onClick={()=>export_tbl()}>PDF</Dropdown.Item>
                                                  </Dropdown.Menu>
                                                </Dropdown>
            </div>

          
          

          </div>

       </div>

    </div>
    {/* End of Top Bar */}

    {/* List */}
    <div className={styles.list_main_div}>
      {
          bills.length !== 0 ?
    <Table className={styles.list_main_table} responsive>
    <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service_name')}/>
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
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_date_format')}/>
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
                    <th></th>
                   
                </tr>
            </thead>
            <tbody>
                {bills.map((val,index) => (
                    <tr key={index}>
                       <td>{index+1}</td>
                       <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.client_id)}>
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                        </div>
                                                   
                        </td>
                        <td>
                        {val.service_name && val.service_name !== '' ? val.service_name : '-'}  
                        </td>

                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}  
                        </td>

                        <td>
                          
                        {val.renewal_date_format !== '-' ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(val.renewal_date)}>
                        {val.renewal_date_format}
                        </div>
                        : '-'}
                        
                        </td>
                        
                        <td>
                        {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : '-'}
                        </td>

                        <td>
                        <Dropdown>
      <Dropdown.Toggle className={styles.list_drp}>
      Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>renewalStatus(val.client_id,val.end_date)}>Update Renewal Status</Dropdown.Item>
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
    {/* Export */}
    <div className={styles.print_content} ref={contentRef}>
        <RenewalExportLayout data={bills}/>
    </div>
        </>
        :
        <Loader/>
    }

    {
        renewal_status_modal &&
        <StatusModal
        show={renewal_status_modal}
        onHide={()=>setRenewal_status_modal(false)}
        client_id={client_id}
        expiry_date={expiry_date}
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
    {/* {console.log(toast_show)} */}
  </>
  )
}

export default RenewalBilling
