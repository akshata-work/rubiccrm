import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetAllClients() {
   const [client,setClient] = useState([])
   const auth_token = useSelector((state)=>state.crm_authData.token)
      useEffect(()=>{
          const get_dept_fun = async () =>
          {
              try
              {
                const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/list1`,{
                  method: 'GET',
                  headers: {
                      'x-auth-token': auth_token
                  }
                })
  
                const res_data = await response.json()
                if(res_data.status === '1')
                {
                    const data = res_data.clients.filter((val)=>val.status === 1) //If no match than empty array
                    setClient(data)
                }
                else
                {
                    setClient([])
                }
              }
              catch(error)
              {
                  console.error('Application errors:',error)
              }
  
          }
       get_dept_fun()
      },[])
    return client
}

export default useGetAllClients
