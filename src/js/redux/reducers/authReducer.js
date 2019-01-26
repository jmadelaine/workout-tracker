import { AUTH } from '../actionTypes'

const initialState = {
    userAuthenticated: false,
}

function authReducer(state = initialState, action) {
    switch (action.type) {
        case AUTH.SIGN_IN:
            return {
                ...state,
                userAuthenticated: true,
            }

        case AUTH.SIGN_OUT:
            return {
                ...state,
                userAuthenticated: false,
            }

        default:
            return state
    }
}

export default authReducer
