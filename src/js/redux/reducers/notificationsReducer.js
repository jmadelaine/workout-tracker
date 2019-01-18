import { NOTIFICATIONS } from '../actionTypes'

const initialState = {
    notifications: [],
}

function notificationsReducer(state = initialState, action) {
    switch (action.type) {
        case NOTIFICATIONS.ADD:
            return {
                ...state,
                notifications: [...state.notifications, action.notification],
            }

        case NOTIFICATIONS.REMOVE:
            return {
                ...state,
                notifications: state.notifications.filter(
                    n => n.id !== action.id
                ),
            }

        default:
            return state
    }
}

export default notificationsReducer
