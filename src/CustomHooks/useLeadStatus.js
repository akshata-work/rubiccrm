import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useLeadStatus() {
     const [status,setStatus] = useState([])
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
          const get_status_fun = async () =>
          {
              try
              {
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/lead-statuses/${reg_id}`,{
                  method: 'GET',
                  headers: {
                      'x-secret-key': process.env.REACT_APP_SECRET_KEY
                  }
                })
  
                const res_data = await response.json()
                if(res_data.status === '1')
                {
                    setStatus(res_data.data)
                }
                else
                {
                    setStatus([])
                }
              }
              catch(error)
              {
                  console.error('Application errors:',error)
              }
  
          }
       get_status_fun()
      },[])
    return status
}

export default useLeadStatus
