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
    EXERCISES_WITH_IMPLEMENTED_DATA_BY_NAME_SUBSTRING: gql`
        query ExercisesWithImplementedData($nameSubstring: String!) {
            exercisesWithImplementedData(nameSubstring: $nameSubstring) {
                name
                usersWhoImplementedCount
                hasUserImplemented
            }
        }
    `,
    EXERCISES_WITH_IMPLEMENTED_DATA_FOR_USER: gql`
        query ExercisesWithImplementedDataForUser {
            exercisesWithImplementedDataForUser {
                name
                usersWhoImplementedCount
                hasUserImplemented
            }
        }
    `,
    USER_EXERCISES__NAME: gql`
        query UserExercises {
            userExercises {
                name
            }
        }
    `,
}

export default QUERIES
