import { NOTIFICATIONS } from '../actionTypes';
import { generateId } from '../../utils/util';

export function addNotification(notificationType, message) {
    return {
        type: NOTIFICATIONS.ADD,
        notification: {
            id: generateId(),
            message: message,
            notificationType: notificationType
        }
    };
}

export function removeNotification(id) {

    return {
        type: NOTIFICATIONS.REMOVE,
        id: id
    };
}