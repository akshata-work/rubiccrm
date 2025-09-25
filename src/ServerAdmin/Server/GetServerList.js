
export const GetServerList = async(auth_token,reg_id) =>
{
    try
    {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}server/list/${reg_id}`,{
       method: 'GET',
       headers: {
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

