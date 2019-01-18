import { EXERCISES } from '../actionTypes'

const initialState = {
    exercises: undefined,
}

function exercisesReducer(state = initialState, action) {
    switch (action.type) {
        case EXERCISES.SET:
            return {
                ...state,
                exercises: action.exercises,
            }

        case EXERCISES.ADD:
            return {
                ...state,
                exercises: [
                    ...state.exercises.filter(e => e.id !== action.exercise.id),
                    action.exercise,
                ],
            }

        default:
            return state
    }
}

export default exercisesReducer
