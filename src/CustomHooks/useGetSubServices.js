import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetSubServices() {
    const [sub_services,setSub_services] = useState([])
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
        const get_services_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/getSubServices/${reg_id}`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
                setSub_services(res_data.data)
              }
              else
              {
                setSub_services([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }

        }
     get_services_fun()
    },[])
  return sub_services
}

export default useGetSubServices
