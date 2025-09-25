import React, { useEffect, useState } from 'react'
//CSS
import styles from '../../styles/SADashboard/SADashboard.module.css'

import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn';

import { Table } from 'react-bootstrap';

//Icons
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../CommonComponent/NoDataFound';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { GetDate7or15DaysDiff } from '../../../CommonFunctions/GetDate7or15DaysDiff';

function ServerRenewal() {
            
        
            const [data,setData] = useState([])
        
            useEffect(()=>{
                getRenewal()
            },[])
            
            const auth_token = useSelector((state)=>state.crm_authData.token)
            const reg_id = useSelector((state)=>state.crm_authData.reg_id)
            const today = new Date()
            const getRenewal = async() =>
            {
                try
                {
                    const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/renewals?reg_id=${reg_id}`,{
                        method: 'GET',
                        headers: {
                            'x-auth-token' : auth_token
                        }
                    })

                    const res_data = await response.json()
                    //console.log('res_data:',res_data)
                    if(res_data.status === 1)
                    {
                        const sorted = res_data.data.sort((a, b) => {
                            const diffA = Math.abs(new Date(a.renewal_date) - today);
                            const diffB = Math.abs(new Date(b.renewal_date) - today);
                            return diffA - diffB;
                          });

                          setData(sorted)
                    }
                    else
                    {
                        setData([])
                    }
                }
                catch(error)
                {
                    console.error('Api error:'.error)
                }
            }
          
            //Sorting
            const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
        
            const handleSort = (column) => {
            const sortedData = GetTableSortColumn(data,column,sortConfig, setSortConfig)
            setData(sortedData);
            };
    //Detail Page
    const navigate = useNavigate()
    const detail_fun = (id) =>
    {
        navigate('/server-details',{
            state: {
                server_id : id
               }
         })
    }
  return (
    <>
       {
            data.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th></th>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                            Name <div className='d-flex gap-0 flex-column'>
                                 {/* 'name' This name the name coming from the api should be same */}
                                <FaAngleUp className={styles.list_angle}  onClick={() => handleSort('name')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('name')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Space (in GB) <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('space_gb')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Bandwidth (in GB) <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('bandwidth_gb')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('bandwidth_gb')}/>
                                </div>
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Cost <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_cost')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_cost')}/>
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
                    Description <div className='d-flex gap-0 flex-column'>
                                <FaAngleUp className={styles.list_angle} onClick={() => handleSort('description')}/>
                                <FaAngleDown className={styles.list_angle} onClick={() => handleSort('description')}/>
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
                            onClick={() => detail_fun(val.id)}>
                            {val.name !== 'undefined' && val.name !== null ? val.name : '-'}
                        </div>
                            
                        </td>
                        <td>
                        {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : '-'}  
                        </td>

                        <td>
                        {val.bandwidth_gb !== 'undefined' && val.bandwidth_gb !== null ? val.bandwidth_gb : '-'}  
                        </td>

                        <td>
                        {val.renewal_cost !== 'undefined' && val.renewal_cost !== null ? `₹${val.renewal_cost}` : '-'}  
                        </td>

                        <td>
                          
                        {val.renewal_date ? 
                        <div className={styles.dash_tbl_service_div}
                             style={GetDate7or15DaysDiff(val.renewal_date)}>
                        {val.renewal_date}
                        </div>
                        : '-'}
                        
                        </td>
                        
                        <td>
                        {val.description !== 'undefined' && val.description !== null ? val.description : '-'}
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

export default ServerRenewal
