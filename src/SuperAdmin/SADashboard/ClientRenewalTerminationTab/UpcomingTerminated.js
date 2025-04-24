import React, { useEffect, useState } from 'react'
//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';

import { Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../CommonComponent/NoDataFound';

import useUpcomingTerminatedServices from '../../../CustomHooks/useUpcomingTerminatedServices'
import { AddPayScale } from '../../../CommonData/AddPayScale';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { GetDate7or15DaysDiff } from '../../../CommonFunctions/GetDate7or15DaysDiff';

function UpcomingTerminated({from_date,to_date}) {
    
    //Data
    const [up_termination,setUp_termination] = useState([])
    const data_arr = useUpcomingTerminatedServices(from_date,to_date)
    useEffect(()=>{
        setUp_termination(data_arr)  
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
                        <div className={styles.dash_tbl_service_div}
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
        {/* {console.log('up_termination:',up_termination)} */}
    </>
    
  )
}

export default UpcomingTerminated
