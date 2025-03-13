import {configureStore} from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // sessionStorage mention storage/session and for localstorage just mention storage

import authReducer from './authSlice'

const persistConfig = {
    key: 'authStore',
    storage
}

const persistedReducer = persistReducer(persistConfig,authReducer)

const store = configureStore({
    reducer:{
     authData: persistedReducer, // wrap your reducer with persistReducer
    }
})

const persistor = persistStore(store);

export {store,persistor}