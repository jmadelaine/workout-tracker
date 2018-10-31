import { WORKOUT_TEMPLATES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export function loadWorkoutTemplates() {
    return function (dispatch) {
        return api.getWorkoutTemplates().then((response) => {
            dispatch({
                type: WORKOUT_TEMPLATES.LOAD_ALL,
                workoutTemplates: response.data
            });
        }).catch((error) => {
            dispatch(addNotification(notificationTypes.error, 'Failed to load workout templates'));
        });
    };
}