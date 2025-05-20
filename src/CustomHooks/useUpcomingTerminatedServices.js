
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

function useUpcomingTerminatedServices(from_date = '', to_date = '') {
  //from_date = '', to_date = '' so that if i don't pass from_date , to_date Than also it works
    const [up_termination,setUp_termination] = useState([])
    const auth_token = useSelector((state)=>state.crm_authData.token)
    //console.log(auth_token)
    const reg_id = useSelector((state)=>state.crm_authData.reg_id)
    //console.log('from_date_up_term:',from_date)
    //console.log('to_date_up_term:',to_date)
       useEffect(()=>{
           const get_up_ter_fun = async () =>
           {
            let apiUrl = `${process.env.REACT_APP_BASE_URL}clientService/upcoming-terminations?reg_id=${reg_id}`;

            if (from_date && to_date) //This handles empty,undefined aand null
              {
              apiUrl += `&from_date=${from_date}&to_date=${to_date}`;
            }

            //console.log('apiUrl_up_term:',apiUrl)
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
                 //console.log('res_data_terminated_up:',res_data)
                 if(res_data.status === '1')
                 {
                    setUp_termination(res_data.data)
                 }
                 else
                 {
                    setUp_termination([])
                 }
               }
               catch(error)
               {
                   console.error('Application errors:',error)
               }
   
           }
        get_up_ter_fun()
       },[from_date,to_date])
     return up_termination
}

export default useUpcomingTerminatedServices
