import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetServerList() {
    const [server,setServer] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
       useEffect(()=>{
           const get_dept_fun = async () =>
           {
               try
               {
                 const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/list/${reg_id}`,{
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 //console.log('res_data:',res_data)
                 if(res_data.status === 1)
                 {
                    setServer(res_data.data)
                 }
                 else
                 {
                    setServer([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_dept_fun()
       },[])
     return server
}

export default useGetServerList
