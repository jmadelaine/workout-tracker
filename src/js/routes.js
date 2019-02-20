export const ROUTES = {
    DASHBOARD: '/dashboard',
    DIARY: '/diary',
    RESET_PASSWORD: '/resetpassword', // TODO: should be sign in page but valid token sets sub page as this
    ROOT: '/',
    SIGN_IN: '/signin',
    SIGN_UP: '/signup',
}

export const AUTH_SUB_ROUTES = {
    FORGOT_PASSWORD: '/forgotpassword',
    EMAIL_NOT_VERIFIED: '/emailnotverified',
    EMAIL_VERIFICATION: '/emailverification',
    EMAIL_VERIFICATION_SENT: '/emailverificationsent',
    EMAIL_VERIFIED: '/emailverified',
}

export const APP_SUB_ROUTES = {
    ADD_TO_DIARY: '/addtodiary',
}
