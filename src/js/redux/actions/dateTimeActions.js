import { DATE_TIME } from '../actionTypes'
import {
    getDateStringFromDateTimeMs,
    getLocalDateTimeMsFromDateTimeUtcMs,
} from '../../utils/util'

export const setCurrentDate = () => {
    return dispatch => {
        const currentDate = getDateStringFromDateTimeMs(
            getLocalDateTimeMsFromDateTimeUtcMs(Date.now())
        )
        dispatch({
            type: DATE_TIME.SET_CURRENT_DATE,
            currentDate,
        })
    }
}
