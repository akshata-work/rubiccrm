import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetDoughnutService() {
    const [data,setData] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
       useEffect(()=>{
           const get_data_fun = async () =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/leads-by-service/${reg_id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 setData(res_data)
                //  if(res_data.status === '1')
                //  {
                //     setData(res_data.breakdown)
                //  }
                //  else
                //  {
                //     setData([])
                //  }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_data_fun()
       },[])
     return data
}

export default useGetDoughnutService
