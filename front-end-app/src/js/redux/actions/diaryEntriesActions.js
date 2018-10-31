import { DIARY_ENTRIES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export function loadDiaryEntry(date) {
    return function (dispatch) {
        return api.getDiaryEntry(date).then((response) => {
            dispatch({
                type: DIARY_ENTRIES.LOAD_ENTRY,
                diaryEntry: response.data
            });
        }).catch((error) => {
            dispatch(addNotification(notificationTypes.error, 'Failed to load diary entry'));
        });
    };
}