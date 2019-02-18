import gql from 'graphql-tag'

const MUTATIONS = {
    SIGN_IN: gql`
        mutation SignIn($email: String!, $password: String!) {
            signIn(email: $email, password: $password)
        }
    `,
    SIGN_OUT: gql`
        mutation SignOut {
            signOut
        }
    `,
    SIGN_UP: gql`
        mutation SignUp($email: String!, $username: String!, $password: String!) {
            signUp(email: $email, username: $username, password: $password)
        }
    `,
    SEND_FORGOT_PASSWORD_EMAIL: gql`
        mutation SendForgotPasswordEmail($email: String!) {
            sendForgotPasswordEmail(email: $email)
        }
    `,
    SEND_EMAIL_VERIFICATION_EMAIL: gql`
        mutation SendEmailVerificationEmail($email: String!) {
            sendEmailVerificationEmail(email: $email)
        }
    `,
    RESET_PASSWORD: gql`
        mutation ResetPassword($password: String!) {
            resetPassword(password: $password)
        }
    `,
}

export default MUTATIONS
