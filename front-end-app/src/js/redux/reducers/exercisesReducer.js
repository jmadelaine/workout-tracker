import { EXERCISES } from '../actionTypes';

const initialState = {
    exercises: []
};

function exercisesReducer(state = initialState, action) {
    switch (action.type) {

        case EXERCISES.LOAD_ALL_SUCCESS:
            return {
                ...state,
                exercises: action.exercises
            };

        case EXERCISES.SAVE_EXERCISE:
            return {
                ...state,
                exercises: [...state.exercises.filter((e) => e.id !== action.exercise.id), action.exercise]
            };

        default:
            return state;
    }
}

export default exercisesReducer;