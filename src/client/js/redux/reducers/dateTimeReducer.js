import { DATE_TIME } from '../actionTypes'
import { getCurrentDateString } from '../../utils/util'

const initialState = {
    currentDate: getCurrentDateString(),
}

function dateTimeReducer(state = initialState, action) {
    switch (action.type) {
        case DATE_TIME.SET_CURRENT_DATE:
            return {
                ...state,
                currentDate: action.currentDate,
            }

        default:
            return state
    }
}

export default dateTimeReducer
