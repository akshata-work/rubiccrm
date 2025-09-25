import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetIndustries() {
    const [industries,setIndustries] = useState([])
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
        const get_industries_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/industries/${reg_id}`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              //console.log('industry_type:',res_data)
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
