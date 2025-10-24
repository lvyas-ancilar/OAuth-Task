import { useState } from 'react'
import {BrowserRouter , Route , Routes , Navigate} from 'react-router-dom'
import './App.css'
import GoogleLogin from './GoogleLogin'
import {GoogleOAuthProvider} from '@react-oauth/google'

function App() {
  const [count, setCount] = useState(0)
  const GoogleAuthWrapper = ()=>{
    return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
        <GoogleLogin></GoogleLogin>
    </GoogleOAuthProvider>
  )}
  return (
    <BrowserRouter>

      <Routes>
          <Route path= '/'  element = {<GoogleAuthWrapper/>}/>
          
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
