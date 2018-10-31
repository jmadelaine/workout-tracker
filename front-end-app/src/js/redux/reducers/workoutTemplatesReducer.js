import { WORKOUT_TEMPLATES } from '../actionTypes';

const initialState = {
    workoutTemplates: []
};

function workoutTemplatesReducer(state = initialState, action) {
    switch (action.type) {

        case WORKOUT_TEMPLATES.LOAD_ALL:
            return {
                ...state,
                workoutTemplates: action.workoutTemplates
            };

        default:
            return state;
    }
}

export default workoutTemplatesReducer;