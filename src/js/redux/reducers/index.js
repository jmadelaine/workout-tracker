import { combineReducers } from 'redux'
import breadcrumbs from './breadcrumbsReducer'
import notifications from './notificationsReducer'
import exercises from './exercisesReducer'
import workoutTemplates from './workoutTemplatesReducer'
import diaryEntries from './diaryEntriesReducer'
import dateTime from './dateTimeReducer'
import auth from './authReducer'

const rootReducer = combineReducers({
    notifications,
    breadcrumbs,
    exercises,
    workoutTemplates,
    diaryEntries,
    dateTime,
    auth,
})

export default rootReducer
