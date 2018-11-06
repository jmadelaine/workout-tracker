import { DIARY_ENTRIES } from '../actionTypes';
import api from '../../dataAccess/api';
import { addNotification } from './notificationsActions';
import notificationTypes from '../../enums/notificationTypes';

export const loadDiaryEntries = (dateFrom, dateTo) => {
    return async (dispatch) => {
        try {
            dispatch({
                type: DIARY_ENTRIES.LOAD_ENTRIES_REQUEST
            });
            const response = await api.getDiaryEntries(dateFrom, dateTo);
            dispatch({
                type: DIARY_ENTRIES.LOAD_ENTRIES_SUCCESS,
                diaryEntries: response.data
            });
        }
        catch (error) {
            dispatch({
                type: DIARY_ENTRIES.LOAD_ENTRIES_FAILURE
            });
            dispatch(addNotification(notificationTypes.error, 'Failed to load diary entries'));
        }
    };
}