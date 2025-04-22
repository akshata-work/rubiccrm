import React, { useEffect } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import useGetClients from '../../../CustomHooks/useGetClients'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'

function ExportLayout() {
    const clients = useGetClients()
  return (
    <>
      <div className={styles.export_layout_main_div}>
       <div className={styles.export_logo_main_div}>
        <img src={logo} alt='logo' className={styles.export_logo}/>
       </div>

       {/* Table */}
        <div className={styles.list_main_div}>
               {
                   clients.length !== 0 ?
             <Table className={styles.list_main_table} responsive>
             <thead>
                       <tr>
                           <th>
                               <div className='d-flex gap-2 align-items-center'>
                                   Client 
                               </div>
                           </th>
                           <th>
                           <div className='d-flex gap-2 align-items-center'>
                                   Industry 
                               </div>
                           </th>
                           <th>
                           <div className='d-flex gap-2 align-items-center'>
                           Service 
                               </div>
                           </th>
                           <th>
                           <div className='d-flex gap-2 align-items-center'>
                                   Mobile No.
                               </div>
                           </th>
                           <th>
                           <div className='d-flex gap-2 align-items-center'>
                           Current Revenue 
                               </div>
                           </th>
                       </tr>
                   </thead>
                   <tbody>
                       {clients.map((val,index) => (
                           <tr key={index}>
                               <td>
                               
                               {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : ''}
                                   
                               </td>
                               
                               <td>
                               {val.industry_type !== 'undefined' && val.industry_type !== null ? val.industry_type : ''}
                               </td>
       
                               <td>
                               {/* {
                               val.service_name !== 'undefined' && val.service_name !== null ? 
                               <div
                               className={styles.list_status_div}
                               style={{ backgroundColor: '#AEE5AE54' }}
                           >
                               {val.service_name}
                           </div> 
                           : ''} */}
                                   
                               </td>
                              
       
                               <td>
                               {val.mobile_no !== 'undefined' && val.mobile_no !== null ? val.mobile_no : ''}
                                   
                               </td>
                               <td>
                               {val.current_revenue !== 'undefined' && val.current_revenue !== null ? 
                               `₹ ${val.current_revenue}`
                               : ''}
                               </td>
                               
                           </tr>
                       ))}
                   </tbody>
           </Table>
           :
           <NoDataFound/>
               }
             </div>
      </div>
    </>
  )
}

export default ExportLayout
