import { EXERCISES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export const loadAllExercises = () => {
    return async (dispatch) => {
        try {
            dispatch({
                type: EXERCISES.LOAD_ALL_REQUEST
            });
            const response = await api.getExercises();
            dispatch({
                type: EXERCISES.LOAD_ALL_SUCCESS,
                exercises: response.data
            });
        }
        catch (error) {
            dispatch({
                type: EXERCISES.LOAD_ALL_FAILURE
            });
            dispatch(addNotification(notificationTypes.error, 'Failed to load exercises'));
        }
    };
}

export function saveExercise(exercise) {
    return function (dispatch, getState) {
        return api.saveExercise(exercise).then((response) => {
            dispatch({
                type: EXERCISES.SAVE_EXERCISE,
                exercise: response.data
            });
        }).catch((error) => {
            dispatch(addNotification(notificationTypes.error, 'Failed to save exercise'));
        });
    };
}