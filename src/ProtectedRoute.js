import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux';

function ProtectedRoute({children}) {
    const user_token = useSelector((state) => state.authData.token)

   if(user_token === '')
   {
    return <Navigate to="/" />
   }
   else
   {
    return user_token !== '' ? children : <Navigate to="/" />;
   }
}

export default ProtectedRoute
