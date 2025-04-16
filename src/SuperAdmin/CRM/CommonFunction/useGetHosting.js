import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetHosting(id) {
    const [hosting,setHosting] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
       useEffect(()=>{
           const get_hosting_fun = async () =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/hostings/${id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 if(res_data.status === '1')
                 {
                    setHosting(res_data.data)
                 }
                 else
                 {
                    setHosting([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_hosting_fun()
       },[id])
     return hosting
}

export default useGetHosting
