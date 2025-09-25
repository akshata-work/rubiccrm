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
     crm_authData: persistedReducer, // wrap your reducer with persistReducer
    },
    //Check what is there in the dispatch value
    // middleware: (getDefaultMiddleware) =>
    //     getDefaultMiddleware({
    //         serializableCheck: {
    //             warnAfter: 10, // Increase warning threshold
    //         },
    //     }).concat(store => next => action => {
    //         console.log("DISPATCHED ACTION:", action);
    //         return next(action);
    //     }),
})

const persistor = persistStore(store);

export {store,persistor}