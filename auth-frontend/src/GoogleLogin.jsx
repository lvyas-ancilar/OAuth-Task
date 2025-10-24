import React from "react"
import {useGoogleLogin} from '@react-oauth/google'
import googleAuth from './api'
export default function GoogleLogin(){

    const responseGoogle = async (authResult)=>{
        try{
            if(authResult['code']){
                const result = await googleAuth(authResult['code'])
                console.log("Full response:", result);

                const {email , name ,picture} = result.data.user;
                const token  = result.data.token;
                console.log("User Info:", {email, name, picture});
                console.log("Token:", token);
                console.log(result.data.user)
            }
        }catch(err){
            console.log(err)
        }
    }

    const onLogin = useGoogleLogin({
        onSuccess : responseGoogle,
        onError: responseGoogle,
        flow : 'auth-code'
    })

    return (
    <>

    <h1>Google login</h1>
    <button onClick={onLogin}>Login with Google</button>
    </>)
}