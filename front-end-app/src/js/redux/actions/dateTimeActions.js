import { DATE_TIME } from '../actionTypes'
import { addNotification } from './notificationsActions'
import { NOTIFICATION_TYPES } from '../../constants'
import { getDateStringFromDateTimeMs, getLocalDateTimeMsFromDateTimeUtcMs } from '../../utils/util'

export const setCurrentDate = () => {
    return (dispatch) => {
        const dateString = getDateStringFromDateTimeMs(getLocalDateTimeMsFromDateTimeUtcMs(Date.now()))
        dispatch({
            type: DATE_TIME.SET_CURRENT_DATE,
            currentDate: dateString
        })
    }
}