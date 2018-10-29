import {combineReducers} from 'redux';
import breadcrumbs from './breadcrumbsReducer';
import errors from './errorsReducer';
import exercises from './exercisesReducer';
import workoutTemplates from './workoutTemplatesReducer';

const rootReducer = combineReducers({
    exercises: exercises,
    workoutTemplates: workoutTemplates,
    breadcrumbs: breadcrumbs,
    errors: errors
});

export default rootReducer;