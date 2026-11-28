import { configureStore } from '@reduxjs/toolkit'
import  userReducer  from './userSlice'

// Redux Store is the central place where your application's global state (data) is stored

export const store = configureStore({
  reducer: {
    user:userReducer   // user is the key (name) under which the reducer's state is stored in the Redux store
  }
})