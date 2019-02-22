import gql from 'graphql-tag'

const QUERIES = {
    IS_USER_AUTHENTICATED: gql`
        query IsUserAuthenticated {
            isUserAuthenticated
        }
    `,
    GET_USER_WORKOUT_EXERCISES: gql`
        query WorkoutExercises($date: String!) {
            workoutExercises(date: $date) {
                id
                name
                workSets {
                    reps
                    weight
                }
            }
        }
    `,
    VALIDATE_PASSWORD_RESET_TOKEN: gql`
        query IsPasswordResetTokenValid($passwordResetToken: String!) {
            isPasswordResetTokenValid(passwordResetToken: $passwordResetToken)
        }
    `,
    GET_EXERCISES_BY_NAME_SUBSTRING: gql`
        query GetExercisesByNameSubstring($substring: String!) {
            getExercisesByNameSubstring(substring: $substring) {
                name
            }
        }
    `,
    GET_USER_EXERCISES: gql`
        query GetUserExercises {
            getUserExercises {
                name
            }
        }
    `,
}

export default QUERIES
