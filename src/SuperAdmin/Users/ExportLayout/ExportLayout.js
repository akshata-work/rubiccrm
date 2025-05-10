import React, { useEffect, useState } from 'react'

//Css
import styles from '../../styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../CommonComponent/NoDataFound'
import { useSelector } from 'react-redux'
import { GetUserList } from '../../../CommonFunctions/GetUserList'
import { format } from 'date-fns'
import { AddUserRole } from '../../../CommonData/AddUserRole'

function ExportLayout() {
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const [users,setUsers] = useState([])
    useEffect(()=>{
            getUserData()
              
          },[])
    
          const getUserData = async () =>
          {
            try
            {
                 const res_data = await GetUserList(auth_token)
                 //console.log('res_data:',res_data)
                 if(res_data.status === '1')
                {
                    setUsers(res_data.data)
                }
                else
                {
                    setUsers([])
                }
            }
            catch(error)
            {
                console.error('API error:',error)
            }
          }
     //User Role
        const user_role_arr = AddUserRole
        const get_user_role = (rol_name) =>
        {
           if(user_role_arr.length !== 0)
           {
            const result = user_role_arr.filter((val)=> val.value === rol_name)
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
      <div className={styles.export_layout_main_div}>
       <div className={styles.export_logo_main_div}>
        <img src={logo} alt='logo' className={styles.export_logo}/>
       </div>

       {/* Table */}
       <div className={styles.list_main_div}>
        {
            users.length !== 0 ?
      <Table className={styles.list_main_table} responsive>
      <thead>
                <tr>
                    <th>
                        <div className='d-flex gap-2 align-items-center'>
                           First Name
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                            Last Name
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Email
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                    Mobile
                        </div>
                    </th>
                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                           Role 
                        </div>
                    </th>

                    <th>
                    <div className='d-flex gap-2 align-items-center'>
                           Joining Date
                        </div>
                    </th>

                    <th>User Status</th>
                </tr>
            </thead>
            <tbody>
                {users.map((val,index) => (
                    <tr key={index}>
                        <td>
                        {val.first_name !== 'undefined' && val.first_name !== null ? val.first_name : ''}
                            
                        </td>
                        <td>
                        {val.last_name !== 'undefined' && val.last_name !== null ? val.last_name : ''}
                            
                        </td>
                        <td>
                        {val.email !== 'undefined' && val.email !== null ? val.email : ''}
                        </td>
                       
                        <td>
                        {val.mobile_number !== 'undefined' && val.mobile_number !== null ? val.mobile_number : ''}
                        </td>

                        <td>
                        {val.user_role !== 'undefined' && val.user_role !== null ? get_user_role(val.user_role) : ''}
                        </td>

                        <td>
                        {val.joining_date !== 'undefined' && val.joining_date !== null ?
                                format(new Date(val.joining_date),'MM-dd-yyyy') : ''}
                            
                        </td>
                        
                        <td>
                        {val.status !== 'undefined' && val.status !== null ? 
                         val.status === 1 ? 'Active' : 'In Active' : ''}
                        </td>
                    </tr>
                ))}
            </tbody>
    </Table>
    :
    <NoDataFound/>
        }
      </div>
       {/* End of Table */}
       </div>
    </>
  )
}

export default ExportLayout
