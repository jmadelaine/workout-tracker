import {combineReducers} from 'redux';
import breadcrumbs from './breadcrumbsReducer';
import notifications from './notificationsReducer';
import exercises from './exercisesReducer';
import workoutTemplates from './workoutTemplatesReducer';

const rootReducer = combineReducers({
    notifications: notifications,
    breadcrumbs: breadcrumbs,
    exercises: exercises,
    workoutTemplates: workoutTemplates
});

export default rootReducer;