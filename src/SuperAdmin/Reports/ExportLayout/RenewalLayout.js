import styles from '../../styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../CommonComponent/NoDataFound'

function RenewalLayout({data}) {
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
                                        <th>Date 
                                        </th>
                                        <th>
                                        Lead Name 
                                        </th>
                                        <th>
                                        Company
                                        </th>
                                        <th>
                                        Status 
                                        </th>
                                        <th>
                                        Handled By
                                        </th>
                                        <th>
                                        Closure Date
                                        </th>
                                        <th>
                                        Est. Revenue
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((val,index) => (
                                        <tr key={index}>
                                            <td>{index+1}</td>
                                            <td>
                                            {val.created_date  ? val.created_date : '-'}
                                                
                                            </td>
                                            
                                            <td>
                                            {val.full_name ? val.full_name : '-'}
                                            </td>
                                           
                    
                                            <td>
                                            {val.company_name ? val.company_name : '-'}
                                                
                                            </td>
                                            <td>
                                            {val.status ? val.status : '-'}
                                            </td>
                    
                                            <td>
                                            {val.sales_representative ? val.sales_representative : '-'}
                                            </td>
       
                                            <td>
                                            {val.closure_date ? val.closure_date : '-'}
                                            </td>
       
                                            <td>
                                            {val.total_est_revenue !== '-' ? `₹${val.total_est_revenue}` : '-'}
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

export default RenewalLayout
