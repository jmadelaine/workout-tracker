import { EXERCISES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export function loadExercises() {
    return function (dispatch) {
        return api.getExercises().then((response) => {
            dispatch({
                type: EXERCISES.LOAD_ALL,
                exercises: response.data
            });
        }).catch((error) => {
            dispatch(addNotification(notificationTypes.success, 'Failed to load exercises'));
        });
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