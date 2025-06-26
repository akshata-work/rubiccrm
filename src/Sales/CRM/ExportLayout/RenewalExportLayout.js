import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { format } from 'date-fns'
import CapitalizeFirstLetter from '../../../CommonFunctions/CapitalizeFirstLetter'
import { AddPayScale } from '../../../CommonData/AddPayScale'

function RenewalExportLayout() {
    const [data,setData] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
        const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
           //API
           getRenewal()
          
       },[])
    
    
       const getRenewal = async() =>
        {
          
            try
            {
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/renewals?reg_id=${reg_id}`,{
                    method: 'GET',
                    headers: {
                        'x-auth-token' : auth_token
                    }
                })

                const res_data = await response.json()
                console.log('res_data:',res_data)
                if(res_data.status === '1')
                {
                    const data_changed = res_data.data.map((val)=>({
                        ...val,
                        service_name: val.serviceDetail.service_name
                    }))
                    setData(data_changed)
                }
                else
                {
                    setData([])
                }
            }
            catch(error)
            {
                console.error('Api error:'.error)
            }
        }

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
