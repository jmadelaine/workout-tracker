import { EXERCISES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationActions';
import notificationTypes from '../../enums/notificationTypes';

export function loadExercisesSuccess(exercises) {
    return {
        type: EXERCISES.LOAD_SUCCESS,
        exercises: exercises
    };
}

export function loadExercisesFailure(error) {
    return {
        type: EXERCISES.LOAD_FAILURE,
        error: error
    };
}

export function saveExerciseSuccess(exercise) {
    return {
        type: EXERCISES.SAVE_SUCCESS,
        exercise: exercise
    };
}

export function loadExercises() {
    return function (dispatch) {
        return api.getExercises().then((response) => {
            dispatch(loadExercisesSuccess(response.data));
        })
        .catch((error) => {
            dispatch(addNotification(notificationTypes.success, 'Failed to load exercises'));
        });
    };
}

export function saveExercise(exercise) {
    return function (dispatch, getState) {
        return api.saveExercise(exercise).then((response) => {
            dispatch(saveExerciseSuccess(response.data));
        })
        .catch((error) => {
            dispatch(addNotification(notificationTypes.error, 'Failed to save exercise'));
        });
        // .catch((error) => {
        //     this.pushErrorToErrorQueue('Retrieve exercises', error);
        // });
    };
}