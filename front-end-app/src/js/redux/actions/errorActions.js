import { ERRORS } from '../actionTypes';

export function addError(error) {
    return {
        type: ERRORS.ADD,
        error: error
    };
}

export function removeError(id) {
    return {
        type: ERRORS.REMOVE,
        id: id
    };
}