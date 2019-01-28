import React, { useState } from 'react'
import SignInPage from './signIn'
import SignUpPage from './signUp'
import ForgotPasswordPage from './forgotPassword'
import ChangePasswordPage from './changePassword'
import ResetPasswordPage from './resetPassword'

const CredentailsContainer = props => {
    const { signUserIn } = props
    const [pageType, setPageType] = useState(0)
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')

    const showSignIn = () => setPageType(0)
    const showSignUp = () => setPageType(1)
    const showForgotPassword = () => setPageType(2)

    if (pageType === 1) {
        // new users sign up here
        return <SignUpPage signUserIn={signUserIn} email={email} setEmail={setEmail} username={username} setUsername={setUsername} showSignIn={showSignIn} />
    } else if (pageType === 2) {
        // users enter email here to get password reset link
        return <ForgotPasswordPage email={email} setEmail={setEmail} showSignIn={showSignIn} />
    } else if (pageType === 3) {
        // users enter old and new passwords here to change pasword
        return <ChangePasswordPage email={email} setEmail={setEmail} showSignIn={showSignIn} />
    } else if (pageType === 4) {
        // users arrive here from forgot password email link. Enter email and new password
        return <ResetPasswordPage showSignIn={showSignIn} />
    } else {
        // users sign in here
        return <SignInPage email={email} setEmail={setEmail} showSignUp={showSignUp} showForgotPassword={showForgotPassword} />
    }
}

export default CredentailsContainer
