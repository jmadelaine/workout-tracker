import { WORKOUT_TEMPLATES } from '../actionTypes'
import api from '../../dataAccess/api'
import { addNotification } from './notificationsActions'
import { NOTIFICATION_TYPES } from '../../constants'

export const loadAllWorkoutTemplates = () => {
    return async (dispatch) => {
        try {
            dispatch({
                type: WORKOUT_TEMPLATES.LOAD_ALL_REQUEST
            })
            const response = await api.getWorkoutTemplates()
            dispatch({
                type: WORKOUT_TEMPLATES.LOAD_ALL_SUCCESS,
                workoutTemplates: response.data
            })
        }
        catch (error) {
            dispatch({
                type: WORKOUT_TEMPLATES.LOAD_ALL_FAILURE
            })
            dispatch(addNotification(NOTIFICATION_TYPES.ERROR, 'Failed to load workout templates'))
        }
    }
}