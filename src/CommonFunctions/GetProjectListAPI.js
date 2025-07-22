export const GetProjectListAPI = async(auth_token) => 
{
  try
  {
    
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}projects/list`,{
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
    console.error('API error:',error)
  }
}

export default GetProjectListAPI