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

function Package({serverId}) {
     const [server_package,setServer_package] = useState([])
      const auth_token = useSelector((state)=>state.crm_authData.token)
  const reg_id = useSelector((state)=>state.crm_authData.reg_id)
     useEffect(()=>{
         getServerPackages()
       },[serverId])

     const getServerPackages = async() =>
  {
     try
  {
    //console.log(`${process.env.REACT_APP_BASE_URL}server/packages/${serverId}?reg_id=${reg_id}`)
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/packages/${serverId}?reg_id=${reg_id}`,{
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': auth_token
        }
       })
       const res_data = await response.json()
       console.log('res_data_pack:',res_data)
       if(res_data.status === 1)
       {
        setServer_package(res_data.data)
       }
       else
       {
        setServer_package([])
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
      const sortedData = GetTableSortColumn(server_package,column,sortConfig, setSortConfig)
                setServer_package(sortedData);
            };
  return (
    <>
      {
          server_package.length !== 0 ?
          <div className={styles.list_main_div}>
    <Table className={styles.list_main_table} responsive>
    <thead>
              <tr>
                  <th></th>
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
                              <FaAngleUp className={styles.list_angle} onClick={() => handleSort('cost')}/>
                              <FaAngleDown className={styles.list_angle} onClick={() => handleSort('cost')}/>
                              </div>
                      </div>
                  </th>
                 
              </tr>
          </thead>
          <tbody>
              {server_package.map((val,index) => (
                  <tr key={index}>
                       <td>{index+1}</td>
                      <td>
                        {val.package_name !== 'undefined' && val.package_name !== null ? val.package_name : '-'}
                          
                      </td>
                      <td>
                      {val.space_gb !== 'undefined' && val.space_gb !== null ? val.space_gb : '-'}
                          
                      </td>

                      <td>
                      {val.bandwidth_gb !== 'undefined' && val.bandwidth_gb !== null ? val.bandwidth_gb : '-'}
                      </td>

                      <td>
                      {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}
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

export default Package
