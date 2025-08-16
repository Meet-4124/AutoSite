import { useState } from 'react'
import './App.css'
import GoogleLoginButton from './components/testingauth'

function App() {
  const handleGoogleLogin = (credential) => {
    console.log('Google login successful:', credential);
  };

  return (
    <>
      <GoogleLoginButton onSuccess={handleGoogleLogin} />
    </>
  )
}

export default App
