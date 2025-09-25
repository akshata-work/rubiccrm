import React from 'react'

export const GetCountryDetails = async(auth_token,id) => 
{
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}countries/view/${id}`,{
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'x-auth-token': auth_token
        }
      })

      const res_data = await response.json()
      return res_data
}

export default GetCountryDetails
