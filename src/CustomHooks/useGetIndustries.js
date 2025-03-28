import React, { useEffect, useState } from 'react'

function useGetIndustries() {
    const [industries,setIndustries] = useState([])
    useEffect(()=>{
        const get_industries_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/industries`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
                setIndustries(res_data.data)
              }
              else
              {
                setIndustries([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }

        }
     get_industries_fun()
    },[])
  return industries
}

export default useGetIndustries
