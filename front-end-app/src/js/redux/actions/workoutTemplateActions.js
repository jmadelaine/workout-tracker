import { WORKOUT_TEMPLATES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationActions';
import notificationTypes from '../../enums/notificationTypes';

export function loadWorkoutTemplatesSuccess(workoutTemplates) {
    return {
        type: WORKOUT_TEMPLATES.LOAD_SUCCESS,
        workoutTemplates: workoutTemplates
    };
}

export function loadWorkoutTemplates() {
    return function (dispatch) {
        return api.getWorkoutTemplates().then((response) => {
            dispatch(loadWorkoutTemplatesSuccess(response.data));
        })
        .catch((error) => {
           dispatch(addNotification(notificationTypes.error, 'Failed to load workout templates'));
        });
    };
}