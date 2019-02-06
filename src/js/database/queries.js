import gql from 'graphql-tag'

const QUERIES = {
    VALIDATE_PASSWORD_RESET_TOKEN: gql`
        query IsPasswordResetTokenValid($passwordResetToken: String!) {
            isPasswordResetTokenValid(passwordResetToken: $passwordResetToken)
        }
    `,
}

export default QUERIES
