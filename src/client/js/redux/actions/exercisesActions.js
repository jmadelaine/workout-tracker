import { EXERCISES } from '../actionTypes'

export const setExercises = exercises => {
    return {
        type: EXERCISES.SET,
        exercises,
    }
}

export function addExercise(exercise) {
    return {
        type: EXERCISES.ADD,
        exercise,
    }
}
