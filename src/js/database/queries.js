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
    EXERCISES_WITH_NAME_SUBSTRING__ID_NAME: gql`
        query Exercises($nameSubstring: String!) {
            exercises(nameSubstring: $nameSubstring) {
                name
            }
        }
    `,
    USER_EXERCISES__ID_NAME: gql`
        query UserExercises {
            userExercises {
                name
            }
        }
    `,
}

export default QUERIES
