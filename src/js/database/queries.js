import gql from 'graphql-tag'

const QUERIES = {
    IS_USER_AUTHENTICATED: gql`
        query IsUserAuthenticated {
            isUserAuthenticated
        }
    `,
    GET_WORKOUT_EXERCISES_BY_DATE: gql`
        query WorkoutExercisesByDate($date: String!) {
            workoutExercisesByDate(date: $date) {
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
    GET_WORKOUT_EXERCISES_NAMES: gql`
        query WorkoutExercises {
            workoutExercises {
                id
                name
            }
        }
    `,
}

export default QUERIES
