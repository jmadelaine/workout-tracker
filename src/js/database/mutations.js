import gql from 'graphql-tag'

const MUTATIONS = {
    SIGN_IN: gql`
        mutation SignIn($email: String!, $password: String!) {
            signIn(email: $email, password: $password)
        }
    `,
    SIGN_UP: gql`
        mutation SignUp($email: String!, $username: String!, $password: String!) {
            signUp(email: $email, username: $username, password: $password)
        }
    `,
}

export default MUTATIONS
