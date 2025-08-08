import React from 'react'

export const GetProformaDetailAPI = async(id,auth_token) => {
    try
    {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}proforma/view/${parseInt(id)}`,{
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
      console.error('API error:',error)
    }
}

export default GetProformaDetailAPI
