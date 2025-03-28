import React, { useEffect, useState } from 'react'

function useGetServices() {
    const [services,setServices] = useState([])
    useEffect(()=>{
        const get_services_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/services`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
                setServices(res_data.data)
              }
              else
              {
                setServices([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }

        }
     get_services_fun()
    },[])
  return services
}

export default useGetServices
