export const GetTaskDetails = async(id,auth_token,reg_id) =>
    {
        const response = await fetch(`${process.env.REACT_APP_BASE_URL}internal_tasks/view/${id}/${reg_id}`,{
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