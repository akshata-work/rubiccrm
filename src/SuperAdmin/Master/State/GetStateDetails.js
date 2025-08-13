import React from 'react'

export const GetStateDetails = async(auth_token,id) => 
{
    try
    {
        
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}states/view/${id}`,{
        method: 'GET',
        headers: {
            'Content-Type' : 'application/json',
            'x-auth-token': auth_token
        }
      })

      const res_data = await response.json()
      return res_data
    }
    catch(error)
    {
        console.error('API error:',error)
    }
}

export default GetStateDetails
