// In your React component
import React, { useEffect } from 'react';

 export default function GoogleLoginButton({ onSuccess }) {
  useEffect(() => {
    window.google.accounts.id.initialize({
      client_id: '626109665276-jtsgqirrte4furgt50q40iqhafnebhdr.apps.googleusercontent.com',
      callback: handleCredentialResponse,
    });
    window.google.accounts.id.renderButton(
      document.getElementById('google-signin-btn'),
      { theme: 'outline', size: 'large' }
    );
  }, []);

  const handleCredentialResponse = (response) => {
    // response.credential is the ID token
    onSuccess(response.credential);
    console.log('Google login successful:', response.credential);
  };

  return <div id="google-signin-btn"></div>;
}
