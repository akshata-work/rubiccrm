import React, { useEffect, useState } from 'react'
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
import { useNavigate } from 'react-router-dom';
import NoDataFound from '../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { AddPayScale } from '../../CommonData/AddPayScale';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import { format } from 'date-fns';
import Loader from '../../CommonComponents/Loader';

function RenewalBilling() {
      useEffect(()=>{
                       getRenewal()
                   },[])
                   
                   const auth_token = useSelector((state)=>state.crm_authData.token)
                   const reg_id = useSelector((state)=>state.crm_authData.reg_id)
                   const [loading,setLoading] = useState(false)
                   const getRenewal = async() =>
                   {
                     
                       try
                       {
                           const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/renewals?reg_id=${reg_id}`,{
                               method: 'GET',
                               headers: {
                                   'x-auth-token' : auth_token
                               }
                           })
       
                           const res_data = await response.json()
                           //console.log('res_data:',res_data)
                           if(res_data.status === '1')
                           {
                               const data_changed = res_data.data.map((val)=>({
                                   ...val,
                                   service_name: val.serviceDetail.service_name
                               }))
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
                           console.error('Api error:'.error)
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
                        val.renewal_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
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
      style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
        placeholder="Search Renewals & Billing"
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
       <div className={styles.topbar_filt_add_action_div}>
          <div className={styles.topbar_filt_add_div}>
          {/* Filter */}
          <div>
              <button className='tbl_filter_btn'>
                       <PiSlidersHorizontal/> Filter
              </button>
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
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
                   
                </tr>
            </thead>
            <tbody>
                {bills.map((val,index) => (
                    <tr key={index}>
                       <td>{index+1}</td>
                       <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.client_id)}>
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : ''}
                        </div>
                                                   
                        </td>
                        <td>
                        {val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : ''}  
                        </td>

                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : ''}  
                        </td>

                        <td>
                          
                        {val.renewal_date !== 'undefined' && val.renewal_date !== null ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(val.renewal_date)}>
                        {format(new Date(val.renewal_date),'dd-MM-yyyy')}
                        </div>
                        : ''}
                        
                        </td>
                        
                        <td>
                        {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : ''}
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
        </>
        :
        <Loader/>
    }
  </>
  )
}

export default RenewalBilling
