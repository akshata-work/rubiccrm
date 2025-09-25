import React, { useEffect, useState } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/Server/ServerDetails.module.css'

import { GetTableSortColumn } from '../../../CommonFunctions/GetTableSortColumn'
import { useSelector } from 'react-redux'

import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound';
import { GetDate7or15DaysDiff } from '../../../CommonFunctions/GetDate7or15DaysDiff';
import { format } from 'date-fns';
import { Table } from 'react-bootstrap';

function Client({serverId}) {
    const [client_server,setClient_server] = useState([])
     const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
      useEffect(()=>{
    getClientServer()
  },[serverId])

  const getClientServer = async() =>
  {
    try
  {
    //console.log(`${process.env.REACT_APP_BASE_URL}server/clients?server_id=${serverId}&reg_id=${reg_id}`)
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/clients?server_id=${serverId}&reg_id=${reg_id}`,{
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': auth_token
        }
       })
       const res_data = await response.json()
       //console.log('res_data_client:',res_data)
       if(res_data.status === '1')
       {
        setClient_server(res_data.data)
       }
       else
       {
        setClient_server([])
       }
      
  }
  catch(error)
  {
    console.error('API error:',error)
  }
  }

   //Sorting
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
            
    const handleSort = (column) => {
    const sortedData = GetTableSortColumn(client_server,column,sortConfig, setSortConfig)
              setClient_server(sortedData);
          };
  return (
    <>
       {
                client_server.length !== 0 ?
                <div className={styles.list_main_div}>
          <Table className={styles.list_main_table} responsive>
          <thead>
                    <tr>
                        <th></th>
                        <th>
                        <div className='d-flex gap-2 align-items-center'>
                                Client Name <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('client_name')}/>
                                    </div>
                            </div>
                        </th>
      
                        <th>
                        <div className='d-flex gap-2 align-items-center'>
                               Package Name <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('package_name')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('package_name')}/>
                                    </div>
                            </div>
                        </th>
      
                        <th>
                        <div className='d-flex gap-2 align-items-center'>
                        Server Name <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('server_name')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('server_name')}/>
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
                        Renewal Date <div className='d-flex gap-0 flex-column'>
                                    <FaAngleUp className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
                                    <FaAngleDown className={styles.list_angle} onClick={() => handleSort('renewal_date')}/>
                                    </div>
                            </div>
                        </th>
                       
                    </tr>
                </thead>
                <tbody>
                    {client_server.map((val,index) => (
                        <tr key={index}>
                             <td>{index+1}</td>
                            <td>
                              {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                                
                            </td>
                            <td>
                            {val.package_name !== 'undefined' && val.package_name !== null ? val.package_name : '-'}
                                
                            </td>
      
                            <td>
                            {val.server_name !== 'undefined' && val.server_name !== null ? val.server_name : '-'}
                            </td>
      
                            <td>
                            {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}
                            </td>
      
                            <td>
                              {
                              val.renewal_date ? 
                              <div
                              className={styles.list_status_div}
                              style={GetDate7or15DaysDiff(val.renewal_date)}
                          >
                              {format(new Date(val.renewal_date),'dd-MM-yyyy')}
                          </div> 
                          : '-'}
                            </td>
      
      
                           
                        </tr>
                    ))}
                </tbody>
        </Table>
        </div>
        :
        <NoDataFound/>
            }
    </>
  )
}

export default Client
