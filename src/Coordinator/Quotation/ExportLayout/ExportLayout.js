import styles from '../../../SuperAdmin/styles/ExportLayout/ExportLayout.module.css'

//Images
import logo from '../../../assets/logo.png'
import { Table } from 'react-bootstrap'
import NoDataFound from '../../../SuperAdmin/CommonComponent/NoDataFound'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { format } from 'date-fns'
import CapitalizeFirstLetter from '../../../CommonFunctions/CapitalizeFirstLetter'

function ExportLayout() {
    const [data,setData] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
        const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
           //API
           getQuotation_list()
          
       },[])
    
    
       const getQuotation_list = async () =>
        {
          try
          {
            
           const response = await fetch(`${process.env.REACT_APP_BASE_URL}quotation/list`,{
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
            setData(res_data.data)
           }
           else
           {
            setData([])
           }
          }
          catch(error)
          {
            console.log('Api error:',error)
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
                                     {val.quotation_number !== 'undefined' && val.quotation_number !== null ? val.quotation_number : ''}
                                         
                                     </td>
                                     
                                     <td>
                                     {val.client_name !== 'undefined' && val.client_name !== null ? val.client_name : ''} 
                                     </td>
                                    
             
                                     <td>
                                     {val.quotation_date !== 'undefined' && val.quotation_date !== null ? 
                                      format(new Date(val.quotation_date),'dd-MM-yyyy')
                                      : ''}
                                         
                                     </td>
                                     <td>
                                     {val.total !== 'undefined' && val.total !== null ? `₹ ${val.total}` : ''}
                                     </td>
             
                                     <td>
                                     {
                                      val.validity_date !== 'undefined' && val.validity_date !== null ? 
                                      format(new Date(val.validity_date),'dd-MM-yyyy')
                                       : ''}
                                     </td>

                                     <td>
                                        {val.payment_status !== 'undefined' && val.payment_status !== null ? CapitalizeFirstLetter(val.payment_status) : ''}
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
