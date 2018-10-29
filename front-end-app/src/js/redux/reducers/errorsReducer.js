import { ERRORS } from '../actionTypes';

const initialState = {
    errors: []
};

function errorsReducer(state = initialState, action) {
        switch (action.type) {
        case ERRORS.ADD:
            return {
                ...state,
                errors: [...state.errors, action.error]
            };

        case ERRORS.REMOVE:
            return (state.errors.length > 0) ? {
                ...state,
                errors: [state.errors.filter(e => e.id !== action.id)]
            } : state;

        default:
            return state;
    }
}

export default errorsReducer;