import React, { useEffect, useState } from 'react'
function useGetSources() {
    const [source,setSource] = useState([])
    useEffect(()=>{
        const get_source_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/sources`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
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
