import React, { useEffect, useState } from 'react'
//Css
import styles from "../styles/CommonCSS/TableTopBar.module.css"



import { Dropdown, Form, InputGroup, Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../CommonComponent/NoDataFound';
import useUpcomingTerminatedServices from '../../CustomHooks/useUpcomingTerminatedServices';
import { AddPayScale } from '../../CommonData/AddPayScale';
import Loader from '../../CommonComponents/Loader';
import { IoSearch } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { format } from 'date-fns';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';
import UpdateStatusModal from './ListActionModal/UpdateStatusModal';
import MessageToast from '../CommonComponent/MessageToast';
import { useSelector } from 'react-redux';


function UpcomingTermination() {
    //Data
        const [up_termination,setUp_termination] = useState([])
        const [originalData,setOriginalData] = useState([])
        const [loading,setLoading] = useState(false)
        const [updateStatusModal,setUpdateStatusModal] = useState(false)
        useEffect(()=>{
            getData()
        },[updateStatusModal])
        
         const auth_token = useSelector((state)=>state.crm_authData.token)
    //console.log(auth_token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)

        const getData = async() =>
        {
             try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/upcoming-terminations?reg_id=${reg_id}`,
                 {
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 //console.log('res_data_terminated_up:',res_data)
                 if(res_data.status === '1')
                 {
                    const data = res_data.data.map((val)=>({
                        ...val,
                       termination_date_format: val.termination_date ? format(new Date(val.termination_date),'dd-MM-yyyy') : '',
                    }))
                    setUp_termination(data)  
                    setOriginalData(data)
                    setLoading(true)
                 }
                 else
                 {
                    setUp_termination([])
                    setOriginalData([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
        }
    
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
                
        const handleSort = (column) => {
        const sortedData = GetTableSortColumn(up_termination,column,sortConfig, setSortConfig)
        setUp_termination(sortedData);
        };
        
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

        //Search bar
            const [search_val,setSearch_val] = useState('')
        
            const onHandle_fun = (e) =>
            {
                setSearch_val(e.target.value)
        
                if(e.target.value !== '')
                {
                    const filteredData = originalData.filter((val) => 
                        val.client_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.service_name?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.cost?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.termination_date_format?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.pay_cycle?.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        val.remarks?.toLowerCase().includes(e.target.value.toLowerCase())
                    )
                    setUp_termination(filteredData)
                }
                else
                {
                    setUp_termination(originalData)
                }
            }

            //Detail Page
            const navigate = useNavigate()
            const detail_fun = (id) =>
            {
                navigate('/cilent-details',{
                    state:{
                        client_id: id
                    }
                 })
            }

            const onkey_down = (e) =>
  {
    if(e.key === 'Enter')
    {
      onHandle_fun(e)
    }
  }

   //Update Status
    //Toast
          const [toast_show,setToast_show] = useState(false)
                    const [api_del_msg,setApi_del_msg] = useState('')
                    const [color,setColor] = useState('')
    const [client_id,setClient_id] = useState()
    const update_status = (id) =>
    {
      setClient_id(id)
      setUpdateStatusModal(true)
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
        <IoSearch  style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}/>
        </InputGroup.Text>
        <Form.Control
        name='search_val'
        value={search_val}
        onChange={(e)=>onHandle_fun(e)}
        onKeyDown={(e)=>onkey_down(e)}
        style={{color: search_val !== '' ? '#4F4F4F' : '#2A2A3C80'}}
          placeholder="Search Client"
          />
      </InputGroup>
      
      

         </div>


      </div>
      {/* End of Top Bar */}

      {/* List */}
      <div className={styles.list_main_div}>
      {
            up_termination.length !== 0 ?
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
                            Termination Date <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('termination_date_format')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('termination_date_format')}/>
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
                    Remarks <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('remarks')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('remarks')}/>
                                </div>
                        </div>
                    </th>
                   
                </tr>
            </thead>
            <tbody>
                {up_termination.map((val,index) => (
                    <tr key={index}>
                       <td>{index+1}</td>
                       <td>
                            <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.client_id)}>
                            {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                        </div>
                                                   
                        </td>
                        <td>
                        {val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : '-'}  
                        </td>

                        <td>
                        {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}  
                        </td>

                        <td>
                        {val.termination_date_format ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(val.termination_date)}>
                        {val.termination_date_format}
                        </div>
                        : '-'}  
                        </td>

                        <td>
                        {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : '-'}
                        </td>
                        
                        <td>
                        {val.remarks !== 'undefined' && val.remarks !== null ? val.remarks : '-'}
                        </td>

                         <td>
                             <Dropdown align="end">
      <Dropdown.Toggle className={styles.list_drp}>
      Action
      </Dropdown.Toggle>

      <Dropdown.Menu className={styles.list_drp_menu}>
        <Dropdown.Item onClick={()=>update_status(val.client_id)}>Update Status</Dropdown.Item>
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
     
     
      </>
      :
      <Loader/>
    }

    {
                updateStatusModal &&
                <UpdateStatusModal
                show={updateStatusModal}
                onHide={()=> setUpdateStatusModal(false)}
                client_id={client_id}
                setApi_del_msg={setApi_del_msg}
                setToast_show={setToast_show}
                setColor={setColor}/>
              }
    
              {/* Toast */}
              {
                      toast_show &&
                      <MessageToast
                      show={toast_show}
                      setShow={setToast_show}
                      api_msg={api_del_msg}
                      color={color}/>
                  }
    </>
  )
}

export default UpcomingTermination
