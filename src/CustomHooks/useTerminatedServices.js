
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useTerminatedServices(from_date = '', to_date = '') {
    const [termination,setTermination] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
    //console.log(auth_token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)

    //console.log('from_date_term:',from_date)
    //console.log('to_date_term:',to_date)
       useEffect(()=>{
           const get_up_ter_fun = async () =>
           {
            let apiUrl = `${process.env.REACT_APP_BASE_URL}clientService/terminated?reg_id=${reg_id}`;

            if (from_date && to_date) //This handles empty,undefined aand null
              {
              apiUrl += `&from_date=${from_date}&to_date=${to_date}`;
            }

            //console.log('apiUrl_trem:',apiUrl)
               try
               {
                 const response = await fetch(apiUrl,
                 {
                   method: 'GET',
                   headers: {
                       'x-auth-token': auth_token
                   }
                 })
   
                 const res_data = await response.json()
                 //console.log('res_data_terminated:',res_data)
                 if(res_data.status === '1')
                 {
                    setTermination(res_data.data)
                 }
                 else
                 {
                    setTermination([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_up_ter_fun()
       },[from_date,to_date])
     return termination
}

export default useTerminatedServices
