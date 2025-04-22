import React, { useEffect, useState } from 'react'
//CSS
import styles from '../../../SuperAdmin/styles/SADashboard/SADashboard.module.css'

import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';

import { Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';

function NewLead() {
    // Table
    const dummy_data = [
            { id: 1, client: 'Neeraj Shah', industry: 'Hotel', service: 'Social Media', mobile: '94829 29389',referred_by: 'Sachin Patil' },
            { id: 2, client: 'John Doe',  industry: 'IT', service: 'Hosting', mobile: '64829 29389',referred_by: 'Preeti Savant'  },
        ];
    
        const [clients_data,setClients_data] = useState([])
    
        useEffect(()=>{
            setClients_data(dummy_data)
        },[])
      
        //Sorting
        const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
        const handleSort = (column) => {
        const sortedLeads = GetTableSortColumn(clients_data,column,sortConfig, setSortConfig)
        setClients_data(sortedLeads);
        };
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
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('client')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Industry <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('industry')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Service <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('service')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('service')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Mobile <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('mobile')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Referred By <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('referred_by')}/>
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
                        {val.client !== 'undefined' && val.client !== null ? val.client : ''}
                            
                        </td>
                        <td>
                        {val.industry !== 'undefined' && val.industry !== null ? val.industry : ''}  
                        </td>
                        <td>
                          
                        {val.service !== 'undefined' && val.service !== null ? 
                        <div className={styles.dash_tbl_service_div}
                             style={{backgroundColor: '#EDF1F5'}}>
                        {val.service}
                        </div>
                        : ''}
                        
                        </td>
                        
                        <td>
                        {val.mobile !== 'undefined' && val.mobile !== null ? val.mobile : ''}
                        </td>

                        <td>
                        {val.referred_by !== 'undefined' && val.referred_by !== null ? val.referred_by : ''}
                            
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

export default NewLead
