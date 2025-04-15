

export const GetUserDetails = async(id,auth_token) =>
{
    try
    {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}users/view/${id}`,{
       method: 'GET',
       headers: {
        'Content-Type': 'application/json',
         'x-auth-token': auth_token
       }
      })
      const res_data = await response.json()
      return res_data
    }
    catch(error)
    {
     console.error('Api error:',error)
    }
}

