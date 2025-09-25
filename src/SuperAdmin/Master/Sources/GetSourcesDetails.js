import React from 'react'

export const GetSourcesDetails = async(auth_token,id) => 
{
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}sources/view/${id}`,{
        method: 'GET',
        headers: {
            'x-auth-token': auth_token
        }
      })

      const res_data = await response.json()
      return res_data
}

export default GetSourcesDetails
