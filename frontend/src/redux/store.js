import { configureStore } from '@reduxjs/toolkit'
import { useReducer } from './userSlice'

// Redux Store is the central place where your application's global state (data) is stored

export const store = configureStore({
  reducer: {
    user:useReducer
  }
})