import { DATE_TIME } from '../actionTypes';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export const setCurrentDate = () => {
    return (dispatch) => {
        const date = new Date();
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        const dateString = `${year}-${month}-${day}`;

        dispatch(addNotification(notificationTypes.info, `Current date set as ${dateString}`));
        dispatch({
            type: DATE_TIME.SET_CURRENT_DATE,
            currentDate: dateString
        });
    }
}