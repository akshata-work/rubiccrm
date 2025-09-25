import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'
import { format } from 'date-fns'
import CapitalizeFirstLetter from '../../../CommonFunctions/CapitalizeFirstLetter'

function ExportLayout({data}) {
   
  return (
    <>
      <div className={styles.export_layout_main_div}>
       <div className={styles.export_logo_main_div}>
        <img src={logo} alt='logo' className={styles.export_logo}/>
       </div>

       {/* Table */}
        <div className={styles.list_main_div}>
               {
                   data.length !== 0 ?
                   <Table className={styles.list_main_table} responsive>
                   <thead>
                             <tr>
                                 <th></th>
                                 <th>Quotation No. 
                                 </th>
                                 <th>
                                 Client Name 
                                 </th>
                                 <th>
                                 Quotation Date
                                 </th>
                                 <th>
                                 Cost 
                                 </th>
                                 <th>
                                 Validity Date 
                                 </th>
                                 <th>
                                 Payment Status 
                                 </th>
                             </tr>
                         </thead>
                         <tbody>
                             {data.map((val,index) => (
                                 <tr key={index}>
                                     <td>{index+1}</td>
                                     <td>
                                     {val.quotation_number !== 'undefined' && val.quotation_number !== null ? val.quotation_number : '-'}
                                         
                                     </td>
                                     
                                     <td>
                                     {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'} 
                                     </td>
                                    
             
                                     <td>
                                     {val.quotation_date ? 
                                      format(new Date(val.quotation_date),'dd-MM-yyyy')
                                      : '-'}
                                         
                                     </td>
                                     <td>
                                     {val.total !== 'undefined' && val.total !== null ? `₹ ${val.total}` : '-'}
                                     </td>
             
                                     <td>
                                     {
                                      val.validity_date ? 
                                      format(new Date(val.validity_date),'dd-MM-yyyy')
                                       : '-'}
                                     </td>

                                     <td>
                                        {val.payment_status !== 'undefined' && val.payment_status !== null ? CapitalizeFirstLetter(val.payment_status) : '-'}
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
