export const GetStatesList = async(auth_token,id) =>
{
     try
    {
     const response = await fetch(`${process.env.REACT_APP_BASE_URL}states/list?country_id=${parseInt(id)}`,{
       method: 'GET',
       headers: {
        'Content-Type': 'application/json',
         'x-auth-token': auth_token
       }
      })
      const res_data = await response.json()
      if(res_data.status === '1')
       {
        const data = res_data.data.filter((val)=>val.status === '1') //If no match than empty array
        return data
        }
        else
       {
          return []
        }
    }
    catch(error)
    {
     console.error('Api error:',error)
    }
}