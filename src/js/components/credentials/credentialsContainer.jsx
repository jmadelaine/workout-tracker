import React, { useState } from 'react'
import { Route, Switch } from 'react-router-dom'

import SignInPage from './signIn'
import SignUpPage from './signUp'
import ForgotPasswordPage from './forgotPassword'
import ResetPasswordPage from './resetPassword'
import ChangePasswordPage from './changePassword'
import EmailVerificationSent from './emailVerificationSent'
import SendEmailVerification from './sendEmailVerification'
import EmailVerified from './emailVerified'
import EmailNotVerified from './emailNotVerified'

const CredentailsContainer = props => {
    const { signUserIn } = props
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')

    return (
        <Switch>
            <Route
                path="/signin"
                component={() => (
                    <SignInPage email={email} setEmail={setEmail} />
                )}
            />
            <Route
                path="/signup"
                component={() => (
                    <SignUpPage
                        signUserIn={signUserIn}
                        email={email}
                        setEmail={setEmail}
                        username={username}
                        setUsername={setUsername}
                    />
                )}
            />
            <Route
                path="/forgotpassword"
                component={() => (
                    <ForgotPasswordPage email={email} setEmail={setEmail} />
                )}
            />
            <Route
                path="/resetpassword"
                component={() => <ResetPasswordPage />}
            />
        </Switch>
    )

    // } else if (pageType === 4) {
    //     // users arrive here from forgot password email link. Enter email and new password
    //     return <ResetPasswordPage showSignIn={showSignIn} />
    // } else if (pageType === 5) {
    //     // shown if user wants to resend verification email after signing up
    //     return (
    //         <SendEmailVerification
    //             email={email}
    //             showEmailVerificationSent={showEmailVerificationSent}
    //         />
    //     )
    // } else if (pageType === 6) {
    //     // users arrive here after successful signup.
    //     return (
    //         <EmailVerificationSent
    //             email={email}
    //             showSendEmailVerification={showSendEmailVerification}
    //         />
    //     )
    // } else if (pageType === 7) {
    //     // users arrive here after trying to login without email verified
    //     return (
    //         <EmailNotVerified
    //             email={email}
    //             showSendEmailVerification={showSendEmailVerification}
    //         />
    //     )
    // } else if (pageType === 8) {
    //     // users arrive here after successful email verification by clicking link in email
    //     return <EmailVerified email={email} showSignIn={showSignIn} />
    // } else {
    //     // users sign in here
    //     return (
    //         <SignInPage
    //             email={email}
    //             setEmail={setEmail}
    //             showSignUp={showSignUp}
    //             showForgotPassword={showForgotPassword}
    //         />
    //     )
    // }
}

export default CredentailsContainer
