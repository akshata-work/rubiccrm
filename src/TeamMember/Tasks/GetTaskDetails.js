export const GetTaskDetails = async(role_id,auth_token,id) =>
    {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}internal_tasks/view/${id}/${role_id}`,{
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'x-auth-token': auth_token
            }
           })
           const res_data = await response.json()
           //console.log('res_data:',res_data)
          return res_data
    }
    
    export default GetTaskDetails