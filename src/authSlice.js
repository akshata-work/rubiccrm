import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    name: '',
    role: '',
    token: ''
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        name_val: (state,action) => {
         state.name = action.payload
        },
        role_val: (state,action) => {
        state.role = action.payload
        },
        token_val: (state,action) => {
         state.token = action.payload
        }
    }
});

export const {name_val,role_val,token_val} = authSlice.actions
export default authSlice.reducer