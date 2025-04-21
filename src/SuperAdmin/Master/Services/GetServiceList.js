

export const GetServiceList = async(auth_token) =>
{
    const response = await fetch(`${process.env.REACT_APP_BASE_URL}clientService/list-by-revenue`,{
        method: 'GET',
        headers: {
            'x-auth-token': auth_token
        }
      })

      const res_data = await response.json()
      return res_data
}

export default GetServiceList

