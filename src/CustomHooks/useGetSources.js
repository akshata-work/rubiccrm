import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
function useGetSources() {
    const [source,setSource] = useState([])
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
        const get_source_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/sources/${reg_id}`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
                //console.log('source:',res_data)
                //const data = res_data.data.filter((val)=>val.status === 1) //If no match than empty array
                setSource(res_data.data) 
              }
              else
              {
                setSource([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }

        }
     get_source_fun()
    },[])
  return source
}

export default useGetSources
