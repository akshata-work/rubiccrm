import React, { useEffect, useState } from 'react'
//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';

import { Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../CommonComponent/NoDataFound';
import useGetClients from '../../../CustomHooks/useGetClients';
import { useNavigate } from 'react-router-dom';

function Client() {
    // Table
    const dummy_data = [
            { id: 1, client: 'Neeraj Shah', industry: 'Hotel', service: 'Social Media', mobile: '94829 29389',referred_by: 'Sachin Patil' },
            { id: 2, client: 'John Doe',  industry: 'IT', service: 'Hosting', mobile: '64829 29389',referred_by: 'Preeti Savant'  },
        ];
         
        const client_arr = useGetClients()
        //console.log('list:',client_arr)
        const [clients_data,setClients_data] = useState([])
       
        useEffect(()=>{
            setClients_data(client_arr.slice(0, 10))
        },[])
        
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedLeads = GetTableSortColumn(clients_data,column,sortConfig, setSortConfig)
        setClients_data(sortedLeads);
        };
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
            clients_data.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Client <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('company_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('company_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry_name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry_name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Mobile <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile_no')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile_no')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Revenue <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('current_revenue')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('current_revenue')}/>
                                </div>
                        </div>
                    </th>
                   
                </tr>
            </thead>
            <tbody>
                {clients_data.map((val,index) => (
                    <tr key={index}>
                       <td>{index+1}</td>
                        <td>
                        <div className={`${styles.list_info_img_div} ${styles.list_info_img_cursor_div}`} 
                            onClick={() => detail_fun(val.id)}>
                            {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : ''}
                        </div>
                            
                        </td>
                        <td>
                        {val.industry_name !== 'undefined' && val.industry_name !== null ? val.industry_name : ''}  
                        </td>
                        <td>
                          
                        {val.mobile_no !== 'undefined' && val.mobile_no !== null ? val.mobile_no : ''} 
                        
                        </td>
                        
                        <td>
                        {val.current_revenue !== 'undefined' && val.current_revenue !== null ? val.current_revenue : ''}
                        </td>

                        
                       
                    </tr>
                ))}
            </tbody>
    </Table>
    :
    <NoDataFound/>
        }
    </>
  )
}

export default Client
