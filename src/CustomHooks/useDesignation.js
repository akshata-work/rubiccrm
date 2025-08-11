import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useDesignation() {
 const [data_list,setData_list] = useState([])
     const auth_token = useSelector((state)=>state.crm_authData.token)
        useEffect(()=>{
            const get_data_fun = async () =>
            {
                try
                {
                  const response = await fetch(`${process.env.REACT_APP_BASE_URL}designations/list`,{
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-auth-token': auth_token
                    }
                  })
    
                  const res_data = await response.json()
                  if(res_data.status === '1')
                  {
                    //console.log('res_data:',res_data)
                      const data = res_data.data.filter((val)=>val.status === 1) //If no match than empty array
                      setData_list(data)
                  }
                  else
                  {
                      setData_list([])
                  }
                }
                catch(error)
                {
                    console.error('Application errors:',error)
                }
    
            }
         get_data_fun()
        },[])
      return data_list
}

export default useDesignation
