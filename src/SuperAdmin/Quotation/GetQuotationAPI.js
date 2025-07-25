import React from 'react'

export const GetQuotationAPI = async (id,auth_token) => {
   try
   {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}quotation/view/${parseInt(id)}`,{
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': auth_token
        }
       })
       const res_data = await response.json()
       //console.log('res_data:',res_data)
      return res_data
   }
   catch(error)
   {
    console.error('Api error:',error)
   }
}

export default GetQuotationAPI
