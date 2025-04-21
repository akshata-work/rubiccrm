import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetMyServices(id,service_modal) {
    const [service,setService] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
       useEffect(()=>{
           const get_service_fun = async () =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/services/${id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                //  console.log(`${process.env.REACT_APP_BASE_URL}client/services/${id}`)
                //  console.log('res_data_my_ser:',res_data)
                 if(res_data.status === '1')
                 {
                    setService(res_data.data)
                 }
                 else
                 {
                    setService([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_service_fun()
       },[id,service_modal])
     return service
}

export default useGetMyServices
