
export const GetClientDetailAPI = async (id,auth_token) =>
{
   try
   {
   const response = await fetch(`${process.env.REACT_APP_BASE_URL}client/view/${id}`,{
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
