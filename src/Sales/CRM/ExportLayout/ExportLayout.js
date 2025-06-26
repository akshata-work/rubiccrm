import React, { useEffect } from 'react'

//Css
import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import useGetClients from '../../../CustomHooks/useGetClients'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'
import { format } from 'date-fns'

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
                                 <th></th>
                                 <th>Client 
                                 </th>
                                 <th>
                                 Industry 
                                 </th>
                                 <th>
                                 Mobile No. 
                                 </th>
                                 <th>
                                 Current Revenue 
                                 </th>
                                 <th>
                                 Date 
                                 </th>
                                 <th>
                                 Status 
                                 </th>
                             </tr>
                         </thead>
                         <tbody>
                             {clients.filter((val)=>val.status === 1).map((val,index) => (
                                 <tr key={index}>
                                     {/* <td>
                                         <Form.Check
                                             type='checkbox'
                                             checked={selectedRows.includes(index)}
                                             onChange={() => handleRowCheckbox_fun(index)}
                                         />
                                     </td> */}
                                     <td>{index+1}</td>
                                     <td>
                                     {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : '-'}
                                         
                                     </td>
                                     
                                     <td>
                                     {val.industry_name !== 'undefined' && val.industry_name !== null ? val.industry_name : '-'}
                                     </td>
                                    
             
                                     <td>
                                     {val.mobile_no !== 'undefined' && val.mobile_no !== null ? val.mobile_no : '-'}
                                         
                                     </td>
                                     <td>
                                     {val.current_revenue !== 'undefined' && val.current_revenue !== null ? 
                                     `₹ ${val.current_revenue}`
                                     : '-'}
                                     </td>

                                     <td>
                                     {val.created_date ? format(new Date(val.created_date),'dd-MM-yyyy') : '-'}
                                     </td>
             
                                     <td>
                                     {val.status !== 'undefined' && val.status !== null ? 
                                     val.status === 1 ? 'Active' : 'In Active'
                                     : '-'}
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
