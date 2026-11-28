import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import { me } from './features/auth'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'

const App = () => {
  const dispatch = useDispatch()  // send actions to the store
  useEffect(()=>{    // useEffect runs after your component renders for the first time because of empty dependency array []
    const fetch= async()=>{
      try{
        const data = await me()  // API request to get the current user's information.
        console.log(data)
        dispatch(setUserData(data))  // Sends the API response to Redux, where the reducer updates the global user state.
      }catch(error){
        console.log(error)
      }
    }
    fetch()
  },[])
  return (
    <>
     <BrowserRouter>
     <Routes>
    <Route path='/login' element={<Login/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
