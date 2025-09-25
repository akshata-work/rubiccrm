import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useServerStatus() {
    const [server_status,setServer_status] = useState([])
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    const auth_token = useSelector((state)=>state.crm_authData.token)
    useEffect(()=>{
          const get_status_fun = async () =>
          {
              try
              {
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/stats?reg_id=${reg_id}`,{
                  method: 'GET',
                  headers: {
                      'x-auth-token': auth_token
                  }
                })
  
                const res_data = await response.json()
                if(res_data.status === 1)
                {
                    setServer_status(res_data.data)
                }
                else
                {
                    setServer_status([])
                }
              }
              catch(error)
              {
                  console.error('Application errors:',error)
              }
  
          }
       get_status_fun()
      },[])
    return server_status
}

export default useServerStatus
