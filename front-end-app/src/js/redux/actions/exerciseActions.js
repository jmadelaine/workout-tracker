import { EXERCISES } from '../actionTypes';
import api from '../../dataAccess/api';

export function loadExercisesSuccess(exercises) {
    return {
        type: EXERCISES.LOAD_SUCCESS,
        exercises: exercises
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
            console.log(error);
        });
        // .catch((error) => {
        //     this.pushErrorToErrorQueue('Retrieve exercises', error);
        // });
    };
}

export function saveExercise(exercise) {
    return function (dispatch, getState) {
        return api.saveExercise(exercise).then((response) => {
            dispatch(saveExerciseSuccess(response.data));
        })
        .catch((error) => {
            console.log(error);
        });
        // .catch((error) => {
        //     this.pushErrorToErrorQueue('Retrieve exercises', error);
        // });
    };
}