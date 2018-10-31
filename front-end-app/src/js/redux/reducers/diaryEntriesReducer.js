import { DIARY_ENTRIES } from '../actionTypes';

const initialState = {
    diaryEntries: []
};

function diaryEntriesReducer(state = initialState, action) {
    switch (action.type) {

        case DIARY_ENTRIES.LOAD_ENTRY:
            // TODO: if we keep loading entries, eventually we'll need
            // to clear this array
            return {
                ...state,
                diaryEntries: [...state.diaryEntries, action.diaryEntry]
            };
            
        default:
            return state;
    }
}

export default diaryEntriesReducer;