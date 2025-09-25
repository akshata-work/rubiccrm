

export const FunUpdateAPI = async (res_body,auth_token) => {
    try
    {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}leads/updateStatus`,{
           method: 'POST',
           headers:{
               'Content-Type': 'application/json',
               'x-auth-token': auth_token
           },
           body: JSON.stringify(res_body)
        })
       
        const res_data = await response.json()
        return res_data

    }
    catch(error)
    {
        console.error('Api error:',error)
    }
}

