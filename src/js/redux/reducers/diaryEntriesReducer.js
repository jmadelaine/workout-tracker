import _ from 'lodash'
import { DIARY_ENTRIES } from '../actionTypes'

const initialState = {
    diaryEntries: [],
}

function diaryEntriesReducer(state = initialState, action) {
    switch (action.type) {
        case DIARY_ENTRIES.ADD:
            return {
                ...state,
                diaryEntries: _.unionBy(
                    action.diaryEntries,
                    state.diaryEntries,
                    'date'
                ),
            }

        default:
            return state
    }
}

export default diaryEntriesReducer
