import React, { useState } from 'react'

import SignInPage from './pages/signIn'
import SignUpPage from './pages/signUp'
import ForgotPasswordPage from './pages/forgotPassword'
import ResetPasswordPage from './pages/resetPassword'
import EmailVerificationSentPage from './pages/emailVerificationSent'
import SendEmailVerificationPage from './pages/emailVerification'
import EmailVerifiedPage from './pages/emailVerified'
import EmailNotVerifiedPage from './pages/emailNotVerified'

const CredentailsContainer = props => {
    const { page } = props
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [subPage, setSubPage] = useState('')

    if (subPage === 'sendEmailVerification') {
        return (
            <SendEmailVerificationPage
                email={email}
                showSignInPage={() => setSubPage('')}
                showEmailVerificationSentPage={() => setSubPage('emailNotVerified')}
            />
        )
    }

    if (subPage === 'emailVerificationSent') {
        return (
            <EmailVerificationSentPage
                email={email}
                showSignInPage={() => setSubPage('')}
                showEmailVerificationPage={() => setSubPage('sendEmailVerification')}
            />
        )
    }

    if (subPage === 'emailNotVerified') {
        return (
            <EmailNotVerifiedPage
                showSignInPage={() => setSubPage('')}
                showEmailVerificationPage={() => setSubPage('sendEmailVerification')}
            />
        )
    }

    if (subPage === 'emailVerified') {
        return <EmailVerifiedPage showSignInPage={() => setSubPage('')} />
    }

    if (subPage === 'forgotPassword') {
        return <ForgotPasswordPage email={email} setEmail={setEmail} showSignInPage={() => setSubPage('')} />
    }

    if (page === 'signUp') {
        return (
            <SignUpPage
                signUserIn={() => false}
                email={email}
                setEmail={setEmail}
                username={username}
                setUsername={setUsername}
                showEmailVerificationSent={() => setSubPage('emailVerificationSent')}
            />
        )
    }

    if (page === 'resetPassword') {
        return <ResetPasswordPage />
    }

    return (
        <SignInPage
            email={email}
            setEmail={setEmail}
            showForgotPasswordPage={() => setSubPage('forgotPassword')}
            showEmailNotVerifiedPage={() => setSubPage('emailNotVerified')}
        />
    )
}

export default CredentailsContainer
