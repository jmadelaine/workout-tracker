import React, { useState } from 'react'
import { Redirect } from 'react-router-dom'

import SignInPage from './pages/signIn'
import SignUpPage from './pages/signUp'
import ForgotPasswordPage from './pages/forgotPassword'
import ResetPasswordPage from './pages/resetPassword'
import EmailVerificationSentPage from './pages/emailVerificationSent'
import SendEmailVerificationPage from './pages/emailVerification'
import EmailVerifiedPage from './pages/emailVerified'
import EmailNotVerifiedPage from './pages/emailNotVerified'

import { StoreConsumer } from '../../store/index'
import ROUTES from '../../routes'

const SUB_ROUTES = {
    FORGOT_PASSWORD: '/forgotpassword',
    EMAIL_NOT_VERIFIED: '/emailnotverified',
    EMAIL_VERIFICATION: '/emailverification',
    EMAIL_VERIFICATION_SENT: '/emailverificationsent',
    EMAIL_VERIFIED: '/emailverified',
}

const AuthContainer = props => {
    const { store, route } = props
    const { isUserAuthenticated } = store
    const [currentPath, setCurrentPath] = useState(route)
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')

    if (isUserAuthenticated) {
        return <Redirect to={ROUTES.ROOT} />
    }

    if (currentPath === ROUTES.SIGN_IN) {
        if (route !== ROUTES.SIGN_IN) {
            return <Redirect to={ROUTES.SIGN_IN} />
        }

        return (
            <StoreConsumer>
                <SignInPage
                    email={email}
                    setEmail={setEmail}
                    showSignUpPage={() => setCurrentPath(ROUTES.SIGN_UP)}
                    showForgotPasswordPage={() => setCurrentPath(`${route}${SUB_ROUTES.FORGOT_PASSWORD}`)}
                    showEmailNotVerifiedPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_NOT_VERIFIED}`)}
                />
            </StoreConsumer>
        )
    }

    if (currentPath === ROUTES.SIGN_UP) {
        if (route !== ROUTES.SIGN_UP) {
            return <Redirect to={ROUTES.SIGN_UP} />
        }

        return (
            <SignUpPage
                email={email}
                setEmail={setEmail}
                username={username}
                setUsername={setUsername}
                showSignInPage={() => setCurrentPath(ROUTES.SIGN_IN)}
                showEmailVerificationSentPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_VERIFICATION_SENT}`)}
            />
        )
    }

    if (currentPath === ROUTES.RESET_PASSWORD) {
        return <ResetPasswordPage />
    }

    if (currentPath.endsWith(SUB_ROUTES.FORGOT_PASSWORD)) {
        return (
            <ForgotPasswordPage
                email={email}
                setEmail={setEmail}
                showSignInPage={() => setCurrentPath(ROUTES.SIGN_IN)}
            />
        )
    }

    if (currentPath.endsWith(SUB_ROUTES.EMAIL_VERIFICATION)) {
        return (
            <SendEmailVerificationPage
                email={email}
                showSignInPage={() => setCurrentPath(ROUTES.SIGN_IN)}
                showEmailVerificationSentPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_VERIFICATION_SENT}`)}
            />
        )
    }

    if (currentPath.endsWith(SUB_ROUTES.EMAIL_VERIFICATION_SENT)) {
        return (
            <EmailVerificationSentPage
                email={email}
                showSignInPage={() => setCurrentPath(ROUTES.SIGN_IN)}
                showEmailVerificationPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_VERIFICATION}`)}
            />
        )
    }

    if (currentPath.endsWith(SUB_ROUTES.EMAIL_NOT_VERIFIED)) {
        return (
            <EmailNotVerifiedPage
                showEmailVerificationPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_VERIFICATION}`)}
            />
        )
    }

    if (currentPath.endsWith(SUB_ROUTES.EMAIL_VERIFIED)) {
        return <EmailVerifiedPage />
    }

    return (
        <StoreConsumer>
            <SignInPage
                email={email}
                setEmail={setEmail}
                showSignUpPage={() => setCurrentPath(ROUTES.SIGN_UP)}
                showForgotPasswordPage={() => setCurrentPath(`${route}${SUB_ROUTES.FORGOT_PASSWORD}`)}
                showEmailNotVerifiedPage={() => setCurrentPath(`${route}${SUB_ROUTES.EMAIL_NOT_VERIFIED}`)}
            />
        </StoreConsumer>
    )
}

export default AuthContainer
