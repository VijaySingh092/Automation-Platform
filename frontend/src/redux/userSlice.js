import { createSlice } from '@reduxjs/toolkit'

// Slice is a small part of your Redux Store that manages a particular type of data

export const userSlice = createSlice({
  name: 'user',  // The name of the slice
  initialState:{  // The starting data
    userData:null
  },
  // Reducers are functions responsible for updating your Redux state .Functions that update the data
  reducers:{   
    // state represents the current state of your slice it helps to access the data inside the slice
    // Action is an object that tells Redux what you want to do and optionally carries the data needed to do it
    setUserData:(state, action)=>{
        state.userData = action.payload   // action.payload  It contains the data you want to send to the reducer
    }
  }
})

// When you create a reducer named setUserData, Redux Toolkit automatically creates an action creator with the same name
// Action Creator is a function that creates and returns an Action object
// an action creator prepares an action that you can send to Redux using dispatch()
export const { setUserData } = userSlice.actions  // It means we are taking setUserData out of the userSlice.actions object and storing it in a separate variable. We export it so that other components can use this action

// When you use createSlice(), Redux Toolkit automatically creates a reducer function
// you can access that reducer using: userSlice.reducer
//  we export it because we need to register this reducer inside our main Redux Store
// reducer funtion : Uses the payload to update state through the matching reducer
export default userSlice.reducer