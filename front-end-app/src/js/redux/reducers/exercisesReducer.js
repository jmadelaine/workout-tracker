import { EXERCISES } from '../actionTypes';

const initialState = {
    exercises: []
};

function exercisesReducer(state = initialState, action) {
    switch (action.type) {

        case EXERCISES.LOAD_SUCCESS:
            return action.exercises;

        case EXERCISES.SAVE_SUCCESS:
            return {
                ...state,
                exercises: [...state.exercises.filter((e) => e.id !== action.exercise.id), action.exercise]
            };

        default:
            return state;
    }
}

export default exercisesReducer;