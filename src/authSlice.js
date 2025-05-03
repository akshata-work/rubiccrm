import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    fname: '',
    lname: '',
    reg_id: '',
    role: '',
    token: '',
    role_id: ''
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        fname_val: (state,action) => {
         state.fname = action.payload
        },
        lname_val: (state,action) => {
            state.lname = action.payload
        },
        reg_id_val: (state,action) => {
            state.reg_id = action.payload
        },
        role_val: (state,action) => {
        state.role = action.payload
        },
        token_val: (state,action) => {
         state.token = action.payload
        },
        role_id_val: (state,action) => {
            state.role_id = action.payload
        },
        resetState: () => initialState // Resets Redux state to initial values
    }
});

export const {fname_val,lname_val,reg_id_val,role_val,token_val,role_id_val,resetState} = authSlice.actions
export default authSlice.reducer