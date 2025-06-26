

export const GetServiceList = async(auth_token,reg_id) =>
{
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/list-by-revenue?reg_id=${reg_id}`,{
        method: 'GET',
        headers: {
            'x-auth-token': auth_token
        }
      })

      const res_data = await response.json()
      return res_data
}

