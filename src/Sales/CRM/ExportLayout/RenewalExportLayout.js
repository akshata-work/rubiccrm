import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'
import { format } from 'date-fns'
import { AddPayScale } from '../../../CommonData/AddPayScale'

function RenewalExportLayout({data}) {
   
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
                                 <th>Client 
                                 </th>
                                 <th>
                                 Service
                                 </th>
                                 <th>
                                 Cost
                                 </th>
                                  <th>
                                 Date
                                 </th>
                                 <th>
                                 Pay Cycle 
                                 </th>
                             </tr>
                         </thead>
                         <tbody>
                             {data.map((val,index) => (
                                 <tr key={index}>
                                     <td>{index+1}</td>
                                     <td>
                                     {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : '-'}
                                         
                                     </td>
                                     
                                     <td>
                                     {val.service_name !== 'undefined' && val.service_name !== null ? val.service_name : '-'}
                                     </td>
                                    
             
                                     <td>
                                     {val.cost !== 'undefined' && val.cost !== null ? `₹${val.cost}` : '-'}
                                         
                                     </td>
                                    
                                    <td>
                          
                        {val.renewal_date ? 
                        <div className={styles.list_status_div}>
                        {format(new Date(val.renewal_date),'dd-MM-yyyy')}
                        </div>
                        : '-'}
                        
                        </td>

                                     <td>
                                     {val.pay_cycle !== 'undefined' && val.pay_cycle !== null ? getPayCycle(val.pay_cycle) : '-'}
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

export default RenewalExportLayout
