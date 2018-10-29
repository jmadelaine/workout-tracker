import { WORKOUT_TEMPLATES } from '../actionTypes';
import api from '../../dataAccess/api';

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
            console.log(error);
        });
        // .catch((error) => {
        //     this.pushErrorToErrorQueue('Retrieve workout templates', error);
        // });
    };
}