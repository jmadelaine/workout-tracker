import {combineReducers} from 'redux';
import breadcrumbs from './breadcrumbsReducer';
import errors from './errorsReducer';

const rootReducer = combineReducers({
    breadcrumbs: breadcrumbs,
    errors: errors
});

export default rootReducer;