export const GetProjDetails = async(id,auth_token) => {
    try
    {
      
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/view/${parseInt(id)}`,{
          method: 'GET',
          headers: {
            'x-auth-token': auth_token
          }
         })
         const res_data = await response.json()
         //console.log('res_data:',res_data)
        return res_data
      }
      catch(error)
      {
        console.log('API error:',error)
      }
  }
  