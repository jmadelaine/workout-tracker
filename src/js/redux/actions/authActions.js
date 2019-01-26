import { AUTH } from '../actionTypes'

export function signIn() {
    return {
        type: AUTH.SIGN_IN,
    }
}

export function signOut() {
    return {
        type: AUTH.SIGN_OUT,
    }
}
