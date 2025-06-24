import styles from '../../styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../CommonComponent/NoDataFound'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { format } from 'date-fns'

function RenewalLayout() {
    const [data,setData] = useState([])
           const auth_token = useSelector((state)=>state.crm_authData.token)
               const reg_id = useSelector((state)=>state.crm_authData.reg_id)
            useEffect(()=>{
                   get_leads()
               },[])
           
           
               const get_leads = async () =>
                   {
                       //console.log('page_id:',page_id)
                       //console.log(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}&page_id=${page_id}`)
                       try
                       {
                       const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/list/?id=${reg_id}`,{
                           method: 'GET',
                           headers: {
                               'Content-Type': 'application/json',
                               'x-auth-token' : auth_token
                           }
                       })
           
                       const res_data = await response.json()
                       //console.log('res_data_print:',res_data)
                       if(res_data.status === '1')
                       {
                            const data = res_data.leads.map((val)=>({
                                           ...val,
                                           created_date: val.created ? format(new Date(val.created),'dd-MM-yyyy') : '-',
                                           closure_date: val.estimated_closure_date ? format(new Date(val.estimated_closure_date),'dd-MM-yyyy') : '-'
                                         }))
                           //console.log(res_data)
                           setData(data)
                       }
                       else
                       {
                           setData([])
                       }
                     }
                     catch(error)
                           {
                             console.error('API error:',error)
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
                                            {val.estimated_revenue ? `₹${val.estimated_revenue}` : '-'}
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
