import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useGetDepartments() {
    const [dept,setDept] = useState([])
     const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    useEffect(()=>{
        const get_dept_fun = async () =>
        {
            try
            {
              const response = await fetch(`${process.env.REACT_APP_BASE_URL}masters/departments/${reg_id}`,{
                method: 'GET',
                headers: {
                    'x-secret-key': process.env.REACT_APP_SECRET_KEY
                }
              })

              const res_data = await response.json()
              if(res_data.status === '1')
              {
                setDept(res_data.data)
              }
              else
              {
                setDept([])
              }
            }
            catch(error)
            {
                console.error('Application errors:',error)
            }

        }
     get_dept_fun()
    },[])
  return dept
}

export default useGetDepartments
