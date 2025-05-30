import styles from '../../styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../CommonComponent/NoDataFound'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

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
                          //console.log(res_data)
                          setData(res_data.leads)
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
                                      <th>Name 
                                      </th>
                                      <th>
                                      Company 
                                      </th>
                                      <th>
                                      Source
                                      </th>
                                      <th>
                                      Status 
                                      </th>
                                      <th>
                                      Handled By 
                                      </th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {data.map((val,index) => (
                                      <tr key={index}>
                                          <td>{index+1}</td>
                                          <td>
                                          {val.lead_name !== 'undefined' && val.lead_name !== null ? val.lead_name : '-'}
                                              
                                          </td>
                                          
                                          <td>
                                          {val.company_name !== 'undefined' && val.company_name !== null ? val.company_name : '-'}
                                          </td>
                                         
                  
                                          <td>
                                          {val.source !== 'undefined' && val.source !== null ? val.source : '-'}
                                              
                                          </td>
                                          <td>
                                          {val.status !== 'undefined' && val.status !== null ? val.status : '-'}
                                          </td>
                  
                                          <td>
                                          {val.sales_representative !== 'undefined' && val.sales_representative !== null ? val.sales_representative : '-'}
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
