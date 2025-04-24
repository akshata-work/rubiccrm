import React, { useEffect, useState } from 'react'
//Css
import styles from "../../SuperAdmin/styles/CommonCSS/TableTopBar.module.css"



import { Form, InputGroup, Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../SuperAdmin/CommonComponent/NoDataFound';
import useUpcomingTerminatedServices from '../../CustomHooks/useUpcomingTerminatedServices';
import { AddPayScale } from '../../CommonData/AddPayScale';
import Loader from '../../CommonComponents/Loader';
import { IoSearch } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { GetTableSortColumn } from '../../CommonFunctions/GetTableSortColumn';
import { format } from 'date-fns';
import { GetDate7or15DaysDiff } from '../../CommonFunctions/GetDate7or15DaysDiff';


function UpcomingTermination() {
    //Data
        const [up_termination,setUp_termination] = useState([])
        const [originalData,setOriginalData] = useState([])
        const data_arr = useUpcomingTerminatedServices()
        const [loading,setLoading] = useState(false)
        useEffect(()=>{
            if(data_arr.length !== 0)
            {
              setUp_termination(data_arr)  
              setOriginalData(data_arr)
              setLoading(true)
            }
            else
            {
              setUp_termination([])  
              setOriginalData([])
            }
        },[data_arr])
    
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
                        val.termination_date?.toLowerCase().includes(e.target.value.toLowerCase()) ||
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
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('termination_date')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('termination_date')}/>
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
                        {val.termination_date !== 'undefined' && val.termination_date !== null ? 
                        <div className={styles.list_status_div}
                             style={GetDate7or15DaysDiff(val.termination_date)}>
                            {format(new Date(val.termination_date),'dd-MM-yyyy')}
                        </div>
                        : ''}  
                        </td>

                        <td>
                        {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : ''}
                        </td>
                        
                        <td>
                        {val.remarks !== 'undefined' && val.remarks !== null ? val.remarks : ''}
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

export default UpcomingTermination
